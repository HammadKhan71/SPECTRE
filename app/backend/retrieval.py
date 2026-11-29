# -*- coding: utf-8 -*-
"""
Hybrid KG Retrieval & Multi-Hop Path Finder for SPECTRE.
========================================================
Combines:
  (i)  Template / intent-based SPARQL queries covering all 15 CQs + entity neighborhood retrieval
  (ii) Multi-hop BFS reasoning path discovery returning intermediate entities, hop counts,
       and explicit vs inferred edge status
  (iii) Optional LLM-generated SPARQL validated via sparql_validator (read-only, prefix check,
        syntax check, row limit) with automatic fallback to (i) on validation or empty-result failure.

Every retrieved confirmed fact receives:
  - Stable ID: F1, F2, ...
  - status: "EXPLICIT" | "INFERRED"
  - provenance: dcterms:source citation OR symbolic rule_id + premises
  - subject, predicate, object, text

Embedding predictions are NEVER mixed into confirmed facts; they are returned
separately under `predictions` with status="PREDICTED", not_a_fact=True.
"""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Optional

from rdflib import Literal, Namespace, RDFS, URIRef

from app.backend.config import REPO_ROOT
from app.backend.graph_store import GraphStore, STANDARD_PREFIX_BLOCK
from app.backend.linking import LinkResult
from app.backend.llm_client import LLMClient
from app.backend.sparql_validator import validate_sparql
from reasoning.symbolic import short_uri
from sparql.run_sparql_suite import load_named_queries

SPECTRE = Namespace("http://spectre.kg/ontology#")
PROMPTS_DIR = REPO_ROOT / "prompts"


@dataclass
class RetrievalBundle:
    intent: str
    strategy: str  # "template_sparql" | "llm_sparql_validated" | "template_fallback"
    sparql_executed: str
    llm_sparql_attempted: Optional[str] = None
    llm_sparql_validation_notes: list[str] = field(default_factory=list)
    facts: list[dict[str, Any]] = field(default_factory=list)
    paths: list[dict[str, Any]] = field(default_factory=list)
    table_rows: list[dict[str, Any]] = field(default_factory=list)
    predictions: list[dict[str, Any]] = field(default_factory=list)
    highlighted_nodes: list[str] = field(default_factory=list)
    highlighted_edges: list[dict[str, Any]] = field(default_factory=list)


class HybridRetriever:
    def __init__(self, store: GraphStore, llm_client: Optional[LLMClient] = None) -> None:
        self.store = store
        self.llm = llm_client
        _, self.named_queries = load_named_queries()
        self.sparql_gen_prompt = (PROMPTS_DIR / "sparql_gen.txt").read_text(encoding="utf-8")

    def retrieve(
        self,
        question: str,
        link_res: LinkResult,
        allow_llm_sparql: bool = True,
    ) -> RetrievalBundle:
        # 1. Execute template SPARQL for known intents
        template_sparql, table_rows, facts, paths = self._run_template_retrieval(question, link_res)
        strategy = "template_sparql"
        sparql_executed = template_sparql
        llm_attempted: Optional[str] = None
        val_notes: list[str] = []

        # 2. For open-ended entity_neighborhood / non-CQ questions (or if requested),
        # try LLM-generated validated SPARQL as hybrid augmentation with fallback to template!
        if (
            allow_llm_sparql
            and self.llm is not None
            and link_res.intent in ("entity_neighborhood", "entity_suppliers", "entity_competitors")
            and not link_res.unsupported_slots
            and not link_res.suspected_out_of_scope
            and link_res.linked_entities
        ):
            linked_desc = "\n".join(
                f"- {e['uri']} ({e['type']}: {e['label']})" for e in link_res.linked_entities
            )
            prompt = self.sparql_gen_prompt.format(
                linked_entities=linked_desc,
                question=question,
            )
            llm_resp = self.llm.generate(user_prompt=prompt, max_tokens=450)
            if not llm_resp.error and llm_resp.text:
                llm_attempted = llm_resp.text
                vres = validate_sparql(llm_resp.text)
                val_notes = vres.errors + vres.warnings
                if vres.valid:
                    try:
                        llm_rows = self.store.query(vres.query, include_inferred=True)
                        if llm_rows:
                            strategy = "llm_sparql_validated"
                            sparql_executed = vres.query
                            if not table_rows:
                                table_rows = llm_rows[:30]
                        else:
                            val_notes.append("LLM SPARQL returned 0 rows; fell back to template retrieval.")
                            strategy = "template_fallback"
                    except Exception as exc:
                        val_notes.append(f"LLM SPARQL execution failed ({exc}); fell back to template.")
                        strategy = "template_fallback"
                else:
                    strategy = "template_fallback"

        # 3. Assign stable F# IDs and deduplicate facts
        deduped_facts: list[dict[str, Any]] = []
        seen_fact = set()
        for f in facts:
            key = (f.get("subject"), f.get("predicate"), f.get("object"))
            if key in seen_fact:
                continue
            seen_fact.add(key)
            f["id"] = f"F{len(deduped_facts) + 1}"
            deduped_facts.append(f)
            if len(deduped_facts) >= 45:
                break

        # 4. Collect relevant PREDICTED hypotheses (strictly separated, NOT A FACT)
        linked_uris = {e["uri"] for e in link_res.linked_entities}
        predictions: list[dict[str, Any]] = []
        for pred in self.store.hybrid_data.get("top_predictions_overall", []):
            if not linked_uris or pred["subject"] in linked_uris or pred["object"] in linked_uris:
                predictions.append(pred)
            if len(predictions) >= 6:
                break

        # 5. Collect highlighted 3D graph nodes & edges for visual contagion pulse
        h_nodes: list[str] = []
        h_edges: list[dict[str, Any]] = []
        seen_n = set()
        for f in deduped_facts:
            s, o = f.get("subject", ""), f.get("object", "")
            for node in (s, o):
                if node and ":" in node and not node.startswith(("metric:", "stock:", "literal:")) and node not in seen_n:
                    seen_n.add(node)
                    h_nodes.append(node)
            if s and o and ":" in s and ":" in o and not o.startswith("literal:"):
                h_edges.append({
                    "fact_id": f["id"],
                    "source": s,
                    "target": o,
                    "predicate": f.get("predicate", ""),
                    "status": f.get("status", "EXPLICIT"),
                })

        return RetrievalBundle(
            intent=link_res.intent,
            strategy=strategy,
            sparql_executed=sparql_executed,
            llm_sparql_attempted=llm_attempted,
            llm_sparql_validation_notes=val_notes,
            facts=deduped_facts,
            paths=paths[:12],
            table_rows=table_rows[:30],
            predictions=predictions,
            highlighted_nodes=h_nodes[:30],
            highlighted_edges=h_edges[:40],
        )

    def _make_fact(
        self, s_short: str, p_short: str, o_short: str, text: str, status: Optional[str] = None, prov: Optional[str] = None
    ) -> dict[str, Any]:
        if status is None or prov is None:
            st, pr = self.store.triple_status_and_provenance(s_short, p_short, o_short)
            status = status or st
            prov = prov or pr
        return {
            "subject": s_short,
            "subject_label": self.store.labels.get(s_short, s_short),
            "predicate": p_short,
            "object": o_short,
            "object_label": self.store.labels.get(o_short, o_short),
            "status": status,
            "provenance": prov,
            "text": text,
        }

    def _company_filter_clause(self, var: str, companies: list[str]) -> str:
        if not companies:
            return ""
        vals = " ".join(companies)
        return f"VALUES {var} {{ {vals} }}\n"

    def _run_template_retrieval(
        self, question: str, link_res: LinkResult
    ) -> tuple[str, list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
        intent = link_res.intent
        companies = [e["uri"] for e in link_res.linked_entities if e["uri"].startswith("co:")]
        risks = [e["uri"] for e in link_res.linked_entities if e["uri"].startswith("risk:")]
        execs = [e["uri"] for e in link_res.linked_entities if e["uri"].startswith("exec:")]
        sectors = [e["uri"] for e in link_res.linked_entities if e["uri"].startswith("sector:")]

        facts: list[dict[str, Any]] = []
        paths: list[dict[str, Any]] = []
        rows: list[dict[str, Any]] = []
        sparql = ""

        # --- CQ1: Indirect risk propagation via supplier/subsidiary chain ---
        if intent == "cq1_indirect_chain":
            c_filter = self._company_filter_clause("?company", companies)
            r_filter = f"VALUES ?risk {{ {' '.join(risks)} }}\n" if risks else ""
            # Also support "affecting a given company X" (where X is the supplier/parent)
            if companies and any(w in question.lower() for w in ("affecting", "from", "through", "tsmc", "nvidia")):
                sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?linkType ?via ?viaName ?risk ?riskLabel
WHERE {{
    {{
        ?company spectre:dependsOnSupplier ?via .
        BIND("dependsOnSupplier" AS ?linkType)
    }} UNION {{
        ?company spectre:isSubsidiaryOf ?via .
        BIND("isSubsidiaryOf" AS ?linkType)
    }}
    FILTER (?company IN ({', '.join(companies)}) || ?via IN ({', '.join(companies)}))
    {r_filter}
    ?company rdfs:label ?companyName .
    ?via     rdfs:label ?viaName ;
             spectre:isExposedToRisk ?risk .
    ?risk    rdfs:label ?riskLabel .
}}
ORDER BY ?companyName ?viaName ?riskLabel
LIMIT 40
"""
            else:
                sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?linkType ?via ?viaName ?risk ?riskLabel
WHERE {{
    {c_filter}
    {r_filter}
    {{
        ?company spectre:dependsOnSupplier ?via .
        BIND("dependsOnSupplier" AS ?linkType)
    }} UNION {{
        ?company spectre:isSubsidiaryOf ?via .
        BIND("isSubsidiaryOf" AS ?linkType)
    }}
    ?company rdfs:label ?companyName .
    ?via     rdfs:label ?viaName ;
             spectre:isExposedToRisk ?risk .
    ?risk    rdfs:label ?riskLabel .
}}
ORDER BY ?companyName ?viaName ?riskLabel
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:20]:
                co_s, via_s, rk_s = short_uri(r["company"]), short_uri(r["via"]), short_uri(r["risk"])
                pred = f"spectre:{r['linkType']}"
                facts.append(self._make_fact(co_s, pred, via_s, f"{r['companyName']} {r['linkType']} {r['viaName']}"))
                facts.append(self._make_fact(via_s, "spectre:isExposedToRisk", rk_s, f"{r['viaName']} is directly exposed to {r['riskLabel']}"))
                facts.append(self._make_fact(co_s, "spectre:isIndirectlyExposedToRisk", rk_s, f"{r['companyName']} is indirectly exposed to {r['riskLabel']} (via {r['viaName']})"))
                paths.append({
                    "hops": 2,
                    "nodes": [co_s, via_s, rk_s],
                    "labels": [r["companyName"], r["viaName"], r["riskLabel"]],
                    "edges": [pred, "spectre:isExposedToRisk"],
                    "summary": f"{r['companyName']} --[{r['linkType']}]--> {r['viaName']} --[isExposedToRisk]--> {r['riskLabel']} ==> INFERRED isIndirectlyExposedToRisk",
                })
            return sparql, rows, facts, paths

        # --- CQ2: Shared indirect exposure via same supplier ---
        if intent == "cq2_shared_supplier":
            sup_filter = self._company_filter_clause("?supplier", companies) if companies else ""
            r_filter = f"VALUES ?risk {{ {' '.join(risks)} }}\n" if risks else ""
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company1 ?company1Name ?company2 ?company2Name ?supplier ?supplierName ?risk ?riskLabel
WHERE {{
    {sup_filter}
    {r_filter}
    ?company1 spectre:dependsOnSupplier ?supplier ; rdfs:label ?company1Name .
    ?company2 spectre:dependsOnSupplier ?supplier ; rdfs:label ?company2Name .
    ?supplier spectre:isExposedToRisk ?risk ; rdfs:label ?supplierName .
    ?risk rdfs:label ?riskLabel .
    FILTER (?company1 != ?company2 && STR(?company1Name) < STR(?company2Name))
}}
ORDER BY ?supplierName ?company1Name ?company2Name
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:18]:
                c1, c2, sup, rk = short_uri(r["company1"]), short_uri(r["company2"]), short_uri(r["supplier"]), short_uri(r["risk"])
                facts.append(self._make_fact(c1, "spectre:dependsOnSupplier", sup, f"{r['company1Name']} depends on supplier {r['supplierName']}"))
                facts.append(self._make_fact(c2, "spectre:dependsOnSupplier", sup, f"{r['company2Name']} depends on supplier {r['supplierName']}"))
                facts.append(self._make_fact(sup, "spectre:isExposedToRisk", rk, f"{r['supplierName']} is directly exposed to {r['riskLabel']}"))
                facts.append(self._make_fact(c1, "spectre:isIndirectlyExposedToRisk", rk, f"{r['company1Name']} is indirectly exposed to {r['riskLabel']}"))
                paths.append({
                    "hops": 2,
                    "nodes": [c1, sup, rk],
                    "labels": [r["company1Name"], r["supplierName"], r["riskLabel"]],
                    "edges": ["spectre:dependsOnSupplier", "spectre:isExposedToRisk"],
                    "summary": f"{r['company1Name']} & {r['company2Name']} both depend on {r['supplierName']} -> {r['riskLabel']}",
                })
            return sparql, rows, facts, paths

        # --- CQ3: Executive -> Company -> Risk -> MarketEvent ---
        if intent == "cq3_exec_risk_event":
            ex_filter = f"VALUES ?executive {{ {' '.join(execs)} }}\n" if execs else ""
            co_filter = self._company_filter_clause("?company", companies)
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?executive ?executiveName ?executiveRole ?company ?companyName ?risk ?riskLabel ?marketEvent ?marketEventLabel ?eventDate
WHERE {{
    {ex_filter}
    {co_filter}
    ?executive rdf:type spectre:Executive ;
               spectre:executiveName ?executiveName ;
               spectre:executiveRole ?executiveRole .
    ?company   spectre:hasExecutive ?executive ;
               rdfs:label ?companyName ;
               spectre:isExposedToRisk ?risk .
    ?risk      rdfs:label ?riskLabel ;
               spectre:triggeredBy ?marketEvent .
    ?marketEvent rdfs:label ?marketEventLabel ;
                 spectre:eventDate ?eventDate .
}}
ORDER BY ?executiveName ?riskLabel ?eventDate
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:18]:
                ex, co, rk, ev = short_uri(r["executive"]), short_uri(r["company"]), short_uri(r["risk"]), short_uri(r["marketEvent"])
                facts.append(self._make_fact(co, "spectre:hasExecutive", ex, f"{r['companyName']} is led by {r['executiveRole']} {r['executiveName']}"))
                facts.append(self._make_fact(co, "spectre:isExposedToRisk", rk, f"{r['companyName']} is directly exposed to {r['riskLabel']}"))
                facts.append(self._make_fact(rk, "spectre:triggeredBy", ev, f"{r['riskLabel']} was triggered by {r['marketEventLabel']} ({r['eventDate']})"))
                paths.append({
                    "hops": 3,
                    "nodes": [ex, co, rk, ev],
                    "labels": [r["executiveName"], r["companyName"], r["riskLabel"], r["marketEventLabel"]],
                    "edges": ["spectre:hasExecutive", "spectre:isExposedToRisk", "spectre:triggeredBy"],
                    "summary": f"{r['executiveName']} -> {r['companyName']} -> {r['riskLabel']} -> {r['marketEventLabel']} ({r['eventDate']})",
                })
            return sparql, rows, facts, paths

        # --- CQ4: Technologies used by companies exposed to a risk ---
        if intent == "cq4_tech_risk":
            target_risk = risks[0] if risks else "risk:RISK_REGULATORY_AI"
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?tech ?techLabel
WHERE {{
    ?company rdf:type spectre:Company ; rdfs:label ?companyName .
    {{
        ?company spectre:isExposedToRisk {target_risk} .
    }} UNION {{
        ?company spectre:isIndirectlyExposedToRisk {target_risk} .
    }}
    ?company spectre:usesTechnology ?tech .
    ?tech rdfs:label ?techLabel .
}}
ORDER BY ?companyName ?techLabel
LIMIT 50
"""
            rows = self.store.query(sparql, include_inferred=True)
            rk_lbl = self.store.labels.get(target_risk, target_risk)
            for r in rows[:25]:
                co, tk = short_uri(r["company"]), short_uri(r["tech"])
                # Determine whether direct or indirect
                if (co, "spectre:isExposedToRisk", target_risk) in self.store.explicit_triples_short:
                    facts.append(self._make_fact(co, "spectre:isExposedToRisk", target_risk, f"{r['companyName']} is directly exposed to {rk_lbl}"))
                else:
                    facts.append(self._make_fact(co, "spectre:isIndirectlyExposedToRisk", target_risk, f"{r['companyName']} is indirectly exposed to {rk_lbl}"))
                facts.append(self._make_fact(co, "spectre:usesTechnology", tk, f"{r['companyName']} uses technology {r['techLabel']}"))
            return sparql, rows, facts, paths

        # --- CQ5: Hop counts downstream from TSMC (or specified origin company) ---
        if intent == "cq5_hop_count":
            # Prefer company explicitly after "from <company>", else co:TSMC if mentioned, else first company
            origin = "co:TSMC"
            if companies:
                if "co:TSMC" in companies:
                    origin = "co:TSMC"
                else:
                    origin = companies[0]
                m_from = None
                import re as _re
                m_from = _re.search(r"\bfrom\s+([a-z0-9\.\-& ]+?)(?:\s+to\b|\?|$)", question.lower())
                if m_from:
                    frag = m_from.group(1).strip()
                    for ent in link_res.linked_entities:
                        if ent["uri"].startswith("co:") and (ent["matched_text"] in frag or frag in ent["label"].lower()):
                            origin = ent["uri"]
                            break
            sparql = self.named_queries["CQ5"].replace("co:TSMC", origin)
            rows = self.store.query(sparql, include_inferred=True)
            # Also compute exact BFS paths from origin via reverse dependsOnSupplier
            bfs_paths = self._bfs_downstream_suppliers(origin, max_hops=3)
            for p in bfs_paths[:20]:
                paths.append(p)
                for i in range(len(p["nodes"]) - 1):
                    a, b = p["nodes"][i], p["nodes"][i + 1]
                    facts.append(self._make_fact(a, "spectre:dependsOnSupplier", b, f"{self.store.labels.get(a, a)} depends on supplier {self.store.labels.get(b, b)}"))
            for r in rows[:15]:
                facts.append(self._make_fact(
                    f"co:{r['companyName'][:12].replace(' ', '_')}", "spectre:shortestHopsToOrigin", f"literal:{r['shortestHops']}",
                    f"{r['companyName']} is {r['shortestHops']} supply-chain hop(s) downstream from {self.store.labels.get(origin, origin)} (example path: {r['examplePath']})",
                    status="EXPLICIT",
                    prov=f"SPARQL multi-hop shortest path count (CQ5) from {origin}",
                ))
            return sparql, rows, facts, paths

        # --- CQ6: Indirect risk exposure via owl:propertyChainAxiom ---
        if intent == "cq6_indirect_risk":
            target_risk = risks[0] if risks else "risk:RISK_CHINA_GEOPOLITICAL"
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?riskLabel
WHERE {{
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:isIndirectlyExposedToRisk {target_risk} .
    {target_risk} rdfs:label ?riskLabel .
}}
ORDER BY ?companyName
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows:
                co = short_uri(r["company"])
                facts.append(self._make_fact(co, "spectre:isIndirectlyExposedToRisk", target_risk, f"{r['companyName']} is indirectly exposed to {r['riskLabel']}"))
                # Add underlying explicit premise chain for explainability
                inf = self.store.inferred_index.get((co, "spectre:isIndirectlyExposedToRisk", target_risk))
                if inf and inf.get("premises"):
                    for prem in inf["premises"]:
                        facts.append(self._make_fact(prem["s"], prem["p"], prem["o"], prem["text"]))
                    if len(inf["premises"]) == 2:
                        p1, p2 = inf["premises"]
                        paths.append({
                            "hops": 2,
                            "nodes": [p1["s"], p1["o"], p2["o"]],
                            "labels": [self.store.labels.get(p1["s"], p1["s"]), self.store.labels.get(p1["o"], p1["o"]), self.store.labels.get(p2["o"], p2["o"])],
                            "edges": [p1["p"], p2["p"]],
                            "summary": f"{p1['text']} -> {p2['text']} ==> INFERRED ({inf['rule_id']})",
                        })
            return sparql, rows, facts, paths

        # --- CQ7: Symmetric competitor indirect risk pressure ---
        if intent == "cq7_competitor_risk":
            co_filter = self._company_filter_clause("?company", companies)
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?competitor ?competitorName ?risk ?riskLabel ?severity
WHERE {{
    {co_filter}
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:isCompetitorOf ?competitor .
    ?competitor rdfs:label ?competitorName ;
                spectre:isExposedToRisk ?risk .
    ?risk rdfs:label ?riskLabel ;
          spectre:riskSeverity ?severity .
    FILTER (?severity = "high")
}}
ORDER BY ?companyName ?competitorName ?riskLabel
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:20]:
                c1, c2, rk = short_uri(r["company"]), short_uri(r["competitor"]), short_uri(r["risk"])
                facts.append(self._make_fact(c1, "spectre:isCompetitorOf", c2, f"{r['companyName']} is a competitor of {r['competitorName']}"))
                facts.append(self._make_fact(c2, "spectre:isExposedToRisk", rk, f"{r['competitorName']} is directly exposed to {r['riskLabel']} (severity: {r['severity']})"))
                paths.append({
                    "hops": 2,
                    "nodes": [c1, c2, rk],
                    "labels": [r["companyName"], r["competitorName"], r["riskLabel"]],
                    "edges": ["spectre:isCompetitorOf", "spectre:isExposedToRisk"],
                    "summary": f"{r['companyName']} --[isCompetitorOf]--> {r['competitorName']} --[isExposedToRisk]--> {r['riskLabel']}",
                })
            return sparql, rows, facts, paths

        # --- CQ8: Sector-wide risk exposure (riskAffectsSector) ---
        if intent == "cq8_sector_risk":
            sec_filter = f"VALUES ?sector {{ {' '.join(sectors)} }}\n" if sectors else ""
            rk_filter = f"VALUES ?risk {{ {' '.join(risks)} }}\n" if risks else ""
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?sector ?sectorName ?risk ?riskLabel ?hasDirectExposure
WHERE {{
    {sec_filter}
    {rk_filter}
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:belongsToSector ?sector .
    ?sector  spectre:sectorName ?sectorName .
    ?risk    spectre:riskAffectsSector ?sector ;
             rdfs:label ?riskLabel .
    BIND(EXISTS {{ ?company spectre:isExposedToRisk ?risk }} AS ?hasDirectExposure)
}}
ORDER BY ?sectorName ?riskLabel ?companyName
LIMIT 45
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:20]:
                co, sec, rk = short_uri(r["company"]), short_uri(r["sector"]), short_uri(r["risk"])
                facts.append(self._make_fact(co, "spectre:belongsToSector", sec, f"{r['companyName']} belongs to sector {r['sectorName']}"))
                facts.append(self._make_fact(rk, "spectre:riskAffectsSector", sec, f"{r['riskLabel']} broadly affects sector {r['sectorName']}"))
            return sparql, rows, facts, paths

        # --- CQ9: Ranking companies by total risk exposures ---
        if intent == "cq9_risk_ranking":
            sparql = STANDARD_PREFIX_BLOCK + """
SELECT ?company ?companyName (COUNT(DISTINCT ?risk) AS ?totalExposures)
WHERE {
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName .
    { ?company spectre:isExposedToRisk ?risk . }
    UNION
    { ?company spectre:isIndirectlyExposedToRisk ?risk . }
}
GROUP BY ?company ?companyName
ORDER BY DESC(?totalExposures) ?companyName
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:15]:
                co_s = short_uri(r["company"])
                facts.append(self._make_fact(
                    co_s, "spectre:totalRiskExposures", f"literal:{r['totalExposures']}",
                    f"{r['companyName']} has {r['totalExposures']} distinct risk exposures (direct + OWL2-RL inferred indirect)",
                    status="INFERRED",
                    prov="SPARQL COUNT(DISTINCT ?risk) over direct isExposedToRisk UNION inferred isIndirectlyExposedToRisk",
                ))
            return sparql, rows, facts, paths

        # --- CQ10: Average market cap exposed vs unexposed to Semiconductor Supply Shortage ---
        if intent == "cq10_avg_mcap":
            sparql = self.named_queries["CQ10"]
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows:
                avg_b = float(r["avgMarketCapUSD"]) / 1e9
                facts.append(self._make_fact(
                    "risk:RISK_SEMICONDUCTOR_SHORTAGE", "spectre:avgMarketCapUSD", f"literal:{r['avgMarketCapUSD']}",
                    f"Group '{r['exposureGroup']}': {r['companyCount']} companies, average market cap = ${avg_b:,.2f}B (${float(r['avgMarketCapUSD']):,.0f})",
                    status="INFERRED",
                    prov="SPARQL AVG(spectre:marketCap) grouped by direct + OWL2-RL inferred exposure to RISK_SEMICONDUCTOR_SHORTAGE",
                ))
            return sparql, rows, facts, paths

        # --- CQ11: High-severity direct risk exposures and sectors ---
        if intent == "cq11_high_severity":
            sparql = self.named_queries["CQ11"]
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:25]:
                facts.append(self._make_fact(
                    "co:HIGH_RISK", "spectre:isExposedToRisk", "risk:HIGH",
                    f"{r['companyName']} (Sector: {r['sectorName']}) is directly exposed to high-severity risk '{r['riskLabel']}'",
                    status="EXPLICIT",
                    prov="SPECTRE KG v1.1 explicit direct risk exposure with spectre:riskSeverity='high'",
                ))
            return sparql, rows, facts, paths

        # --- CQ12: Structural unstated-relationship candidates ---
        if intent == "cq12_unstated_candidates":
            sparql = self.named_queries["CQ12"]
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:15]:
                facts.append(self._make_fact(
                    "co:PAIR", "spectre:sharedStructure", "co:CANDIDATE",
                    f"{r['company1Name']} and {r['company2Name']} share {r['sharedSuppliers']} suppliers and {r['sharedTechs']} technologies with no explicit isCompetitorOf edge",
                    status="EXPLICIT",
                    prov="SPARQL structural graph traversal over explicit dependsOnSupplier & usesTechnology",
                ))
            return sparql, rows, facts, paths

        # --- CQ13: Temporal causal chain of corporate/market events and risks ---
        if intent == "cq13_causal_chain":
            co_filter = self._company_filter_clause("?company", companies)
            sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?company ?companyName ?ticker ?eventKind ?eventDate ?eventDesc ?relatedRisk
WHERE {{
    {co_filter}
    ?company rdf:type spectre:Company ; rdfs:label ?companyName ; spectre:isListedAs ?stock .
    ?stock spectre:tickerSymbol ?ticker .
    {{
        ?company spectre:experiencedEvent ?ev .
        ?ev spectre:eventDate ?eventDate ; spectre:eventDescription ?eventDesc .
        BIND("CorporateEvent" AS ?eventKind)
        OPTIONAL {{ ?company spectre:isExposedToRisk ?r . ?r rdfs:label ?relatedRisk . }}
    }} UNION {{
        ?company spectre:isExposedToRisk ?r .
        ?r rdfs:label ?relatedRisk ; spectre:triggeredBy ?ev .
        ?ev spectre:eventDate ?eventDate ; spectre:eventDescription ?eventDesc .
        BIND("MarketEvent" AS ?eventKind)
    }}
}}
ORDER BY ?companyName ?eventDate ?eventKind
LIMIT 40
"""
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:22]:
                co = short_uri(r["company"])
                facts.append(self._make_fact(
                    co, f"spectre:{r['eventKind']}", f"literal:{r['eventDate']}",
                    f"[{r['eventDate']}] {r['companyName']} ({r['ticker']}) — {r['eventKind']}: {r['eventDesc']} (Related risk: {r.get('relatedRisk') or 'N/A'})",
                    status="EXPLICIT",
                    prov="SPECTRE KG v1.1 temporal event-risk chain",
                ))
            return sparql, rows, facts, paths

        # --- CQ14: Portfolio correlated risk cluster & choke-point suppliers ---
        if intent == "cq14_portfolio":
            sparql = self.named_queries["CQ14"]
            rows = self.store.query(sparql, include_inferred=True)
            for r in rows[:15]:
                facts.append(self._make_fact(
                    "portfolio:PORTFOLIO_AI_INFRA", "spectre:chokePointSupplier", f"literal:{r['supplierName']}",
                    f"In {r['portfolioLabel']}, supplier {r['supplierName']} is a shared dependency for {r['exposedHoldings']} holdings ({r['tickers']}), propagating: {r['propagatedRisks']}",
                    status="EXPLICIT",
                    prov="SPARQL portfolio supply-chain choke-point aggregation over PORTFOLIO_AI_INFRA",
                ))
            return sparql, rows, facts, paths

        # --- CQ15: SUM reported USD revenue of Technology companies exposed to Semiconductor Shortage ---
        if intent == "cq15_sum_revenue":
            sparql_sum = self.named_queries["CQ15"]
            rows_sum = self.store.query(sparql_sum, include_inferred=True)
            sparql_detail = STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?company ?companyName ?metricValue ?fiscalYear
WHERE {
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:belongsToSector sector:Technology .
    { ?company spectre:isExposedToRisk risk:RISK_SEMICONDUCTOR_SHORTAGE . }
    UNION
    { ?company spectre:isIndirectlyExposedToRisk risk:RISK_SEMICONDUCTOR_SHORTAGE . }
    ?company spectre:hasFinancialMetric ?metric .
    ?metric  spectre:metricName ?metricName ;
             spectre:metricValue ?metricValue ;
             spectre:metricUnit "USD"^^xsd:string ;
             spectre:fiscalYear ?fiscalYear .
    FILTER (LCASE(?metricName) = "revenue")
}
ORDER BY DESC(?metricValue)
"""
            rows_detail = self.store.query(sparql_detail, include_inferred=True)
            for r in rows_detail:
                co = short_uri(r["company"])
                rev_b = float(r["metricValue"]) / 1e9
                st = "EXPLICIT" if (co, "spectre:isExposedToRisk", "risk:RISK_SEMICONDUCTOR_SHORTAGE") in self.store.explicit_triples_short else "INFERRED"
                facts.append(self._make_fact(
                    co, "spectre:Revenue", f"literal:{r['metricValue']}",
                    f"{r['companyName']} (Technology, {st} Semiconductor Shortage exposure): FY{r['fiscalYear']} Revenue = ${rev_b:,.3f}B (${float(r['metricValue']):,.0f} USD)",
                    status=st,
                    prov="SEC EDGAR / Form 10-K FY2024-FY2026 USD revenue + OWL2-RL exposure classification",
                ))
            for srow in rows_sum:
                tot_b = float(srow["totalRevenueUSD"]) / 1e9
                facts.append(self._make_fact(
                    "sector:Technology", "spectre:totalRevenueUSD", f"literal:{srow['totalRevenueUSD']}",
                    f"SUM across {srow['companyCount']} Technology companies with USD revenue exposed to Semiconductor Supply Shortage = ${tot_b:,.3f}B (${float(srow['totalRevenueUSD']):,.0f} USD). Note: TSMC reports in TWD (NT$2.894T) and is excluded from the USD SUM.",
                    status="INFERRED",
                    prov="SPARQL SUM(?metricValue) with metricUnit='USD' guard over direct + OWL2-RL inferred exposures",
                ))
            return sparql_sum, rows_sum + rows_detail, facts, paths

        # --- Entity-centric fallback (suppliers, competitors, neighborhood) ---
        return self._retrieve_entity_neighborhood(link_res)

    def _retrieve_entity_neighborhood(
        self, link_res: LinkResult
    ) -> tuple[str, list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
        facts: list[dict[str, Any]] = []
        paths: list[dict[str, Any]] = []
        rows: list[dict[str, Any]] = []

        if not link_res.linked_entities:
            return "", rows, facts, paths

        uris = [e["uri"] for e in link_res.linked_entities[:4]]
        vals = " ".join(uris)
        sparql = STANDARD_PREFIX_BLOCK + f"""
SELECT DISTINCT ?s ?p ?o ?sLabel ?oLabel
WHERE {{
    VALUES ?focus {{ {vals} }}
    {{
        ?focus ?p ?o .
        BIND(?focus AS ?s)
    }} UNION {{
        ?s ?p ?focus .
        BIND(?focus AS ?o)
    }}
    FILTER (?p != rdf:type && ?p != rdfs:label && ?p != spectre:companyName && ?p != owl:annotatedSource && ?p != owl:annotatedTarget)
    OPTIONAL {{ ?s rdfs:label ?sLabel . }}
    OPTIONAL {{ ?o rdfs:label ?oLabel . }}
}}
LIMIT 50
"""
        rows = self.store.query(sparql, include_inferred=True)

        # Also pull stock price & key metrics if linked entity is a company
        for u in uris:
            if u.startswith("co:"):
                stk_q = STANDARD_PREFIX_BLOCK + f"""
SELECT ?ticker ?price ?priceDate ?mcap
WHERE {{
    {u} spectre:isListedAs ?stk .
    ?stk spectre:tickerSymbol ?ticker .
    OPTIONAL {{ ?stk spectre:stockPrice ?price . }}
    OPTIONAL {{ ?stk spectre:priceDate ?priceDate . }}
    OPTIONAL {{ {u} spectre:marketCap ?mcap . }}
}}
LIMIT 5
"""
                for sr in self.store.query(stk_q, include_inferred=True):
                    lbl = self.store.labels.get(u, u)
                    if sr.get("price"):
                        facts.append(self._make_fact(u, "spectre:stockPrice", f"literal:{sr['price']}", f"{lbl} ({sr['ticker']}) stock price = ${float(sr['price']):,.2f} (as of {sr.get('priceDate', 'N/A')})", status="EXPLICIT"))
                    if sr.get("mcap"):
                        facts.append(self._make_fact(u, "spectre:marketCap", f"literal:{sr['mcap']}", f"{lbl} market capitalization = ${float(sr['mcap'])/1e9:,.2f}B", status="EXPLICIT"))

                met_q = STANDARD_PREFIX_BLOCK + f"""
SELECT ?name ?val ?unit ?fy
WHERE {{
    {u} spectre:hasFinancialMetric ?m .
    ?m spectre:metricName ?name ; spectre:metricValue ?val ; spectre:metricUnit ?unit .
    OPTIONAL {{ ?m spectre:fiscalYear ?fy . }}
}}
LIMIT 10
"""
                for mr in self.store.query(met_q, include_inferred=True):
                    lbl = self.store.labels.get(u, u)
                    val_num = float(mr["val"])
                    val_fmt = f"{val_num/1e9:,.2f}B" if abs(val_num) >= 1e9 else f"{val_num:,.0f}"
                    facts.append(self._make_fact(
                        u, f"spectre:metric_{mr['name']}", f"literal:{mr['val']}",
                        f"{lbl} {mr['name']} (FY{mr.get('fy', 'N/A')}): {val_fmt} {mr['unit']}",
                        status="EXPLICIT",
                    ))

        for r in rows[:35]:
            ss = short_uri(r["s"])
            ps = short_uri(r["p"])
            os_ = short_uri(r["o"]) if str(r["o"]).startswith("http://") else f"literal:{r['o']}"
            if ps in ("spectre:hasFinancialMetric", "dcterms:source", "spectre:isListedAs"):
                continue
            slbl = r.get("sLabel") or self.store.labels.get(ss, ss)
            olbl = r.get("oLabel") or self.store.labels.get(os_, r["o"])
            rel_human = ps.split(":")[-1]
            facts.append(self._make_fact(ss, ps, os_, f"{slbl} --[{rel_human}]--> {olbl}"))

        # Multi-hop BFS paths between linked entities or from first linked company to risks
        if len(uris) >= 2:
            between = self._bfs_shortest_path(uris[0], uris[1], max_hops=3)
            if between:
                paths.append(between)
        elif uris and uris[0].startswith("co:"):
            paths.extend(self._bfs_company_risk_paths(uris[0]))

        return sparql, rows, facts, paths

    def _bfs_downstream_suppliers(self, origin: str, max_hops: int = 3) -> list[dict[str, Any]]:
        # Build buyer <- supplier adjacency
        buyers_of: dict[str, list[str]] = {}
        for buyer, _, sup in self.store.g_explicit.triples((None, SPECTRE.dependsOnSupplier, None)):
            if isinstance(buyer, URIRef) and isinstance(sup, URIRef):
                buyers_of.setdefault(short_uri(sup), []).append(short_uri(buyer))

        q = deque([(origin, [origin])])
        visited_depth = {origin: 0}
        found_paths: list[dict[str, Any]] = []

        while q:
            curr, rev_path = q.popleft()
            depth = len(rev_path) - 1
            if depth >= max_hops:
                continue
            for nxt in sorted(buyers_of.get(curr, [])):
                if nxt in rev_path:
                    continue
                new_depth = depth + 1
                if nxt not in visited_depth or new_depth <= visited_depth[nxt]:
                    visited_depth[nxt] = new_depth
                    new_rev = rev_path + [nxt]
                    fwd = list(reversed(new_rev))  # downstream -> ... -> origin
                    lbls = [self.store.labels.get(n, n) for n in fwd]
                    found_paths.append({
                        "hops": new_depth,
                        "nodes": fwd,
                        "labels": lbls,
                        "edges": ["spectre:dependsOnSupplier"] * new_depth,
                        "summary": " --[dependsOnSupplier]--> ".join(lbls) + f" ({new_depth} hop{'s' if new_depth > 1 else ''})",
                    })
                    q.append((nxt, new_rev))
        found_paths.sort(key=lambda p: (p["hops"], p["labels"][0]))
        return found_paths

    def _bfs_company_risk_paths(self, company_uri: str) -> list[dict[str, Any]]:
        out: list[dict[str, Any]] = []
        for rec in self.store.symbolic_data.get("inferred_facts", []):
            if rec["subject_short"] == company_uri and rec["predicate_short"] == "spectre:isIndirectlyExposedToRisk":
                prems = rec.get("premises", [])
                if len(prems) == 2:
                    p1, p2 = prems
                    nodes = [p1["s"], p1["o"], p2["o"]]
                    lbls = [self.store.labels.get(n, n) for n in nodes]
                    out.append({
                        "hops": 2,
                        "nodes": nodes,
                        "labels": lbls,
                        "edges": [p1["p"], p2["p"]],
                        "summary": f"{lbls[0]} --[{p1['p'].split(':')[-1]}]--> {lbls[1]} --[isExposedToRisk]--> {lbls[2]} (INFERRED {rec['rule_id']})",
                    })
        return out[:8]

    def _bfs_shortest_path(self, start: str, goal: str, max_hops: int = 3) -> Optional[dict[str, Any]]:
        allowed = {"dependsOnSupplier", "isCompetitorOf", "isSubsidiaryOf", "isExposedToRisk", "usesTechnology", "belongsToSector"}
        adj: dict[str, list[tuple[str, str]]] = {}
        for s, p, o in self.store.g_inferred:
            if not (isinstance(s, URIRef) and isinstance(p, URIRef) and isinstance(o, URIRef)):
                continue
            ss, ps, os_ = short_uri(s), short_uri(p), short_uri(o)
            rel = ps.split(":")[-1]
            if rel in allowed:
                adj.setdefault(ss, []).append((ps, os_))
                adj.setdefault(os_, []).append((ps, ss))

        q = deque([(start, [start], [])])
        seen = {start}
        while q:
            curr, nodes, edges = q.popleft()
            if len(edges) >= max_hops:
                continue
            for pred, nxt in adj.get(curr, []):
                if nxt == goal:
                    full_nodes = nodes + [nxt]
                    full_edges = edges + [pred]
                    lbls = [self.store.labels.get(n, n) for n in full_nodes]
                    return {
                        "hops": len(full_edges),
                        "nodes": full_nodes,
                        "labels": lbls,
                        "edges": full_edges,
                        "summary": " -> ".join(f"{lbls[i]} [{full_edges[i].split(':')[-1]}]" for i in range(len(full_edges))) + f" -> {lbls[-1]}",
                    }
                if nxt not in seen:
                    seen.add(nxt)
                    q.append((nxt, nodes + [nxt], edges + [pred]))
        return None
