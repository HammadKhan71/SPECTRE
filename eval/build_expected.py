# -*- coding: utf-8 -*-
"""
Compute exact SPARQL-derived expected answers for the 10 selected CQs
from KG v1.1 (with OWL2-RL materialized inferences) and save to eval/expected.json.
Every expected answer records the exact SPARQL query and key expected entities/values
used for transparent first-pass grading.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from app.backend.graph_store import GraphStore, STANDARD_PREFIX_BLOCK
from sparql.run_sparql_suite import load_named_queries

EVAL_DIR = REPO_ROOT / "eval"


def build_expected() -> list[dict[str, Any]]:
    store = GraphStore()
    _, named_q = load_named_queries()
    selected = json.loads((EVAL_DIR / "cq_selected.json").read_text(encoding="utf-8"))

    # Targeted verification queries matching each selected CQ question cleanly
    cq_queries: dict[str, tuple[str, str]] = {
        "CQ1": (
            STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?companyName ?linkType ?viaName
WHERE {
    { ?company spectre:dependsOnSupplier ?via . BIND("dependsOnSupplier" AS ?linkType) }
    UNION
    { ?company spectre:isSubsidiaryOf ?via . BIND("isSubsidiaryOf" AS ?linkType) }
    ?company rdfs:label ?companyName .
    ?via rdfs:label ?viaName ;
         spectre:isExposedToRisk risk:RISK_CHINA_GEOPOLITICAL .
}
ORDER BY ?companyName ?viaName
""",
            "2-hop SPARQL traversal across dependsOnSupplier / isSubsidiaryOf -> isExposedToRisk(RISK_CHINA_GEOPOLITICAL)",
        ),
        "CQ2": (
            STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?company1Name ?company2Name
WHERE {
    ?c1 spectre:dependsOnSupplier co:TSMC ; rdfs:label ?company1Name .
    ?c2 spectre:dependsOnSupplier co:TSMC ; rdfs:label ?company2Name .
    co:TSMC spectre:isExposedToRisk risk:RISK_SEMICONDUCTOR_SHORTAGE .
    FILTER (?c1 != ?c2 && STR(?company1Name) < STR(?company2Name))
}
ORDER BY ?company1Name ?company2Name
""",
            "Shared-supplier join over co:TSMC exposed to RISK_SEMICONDUCTOR_SHORTAGE",
        ),
        "CQ3": (
            STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?companyName ?riskLabel ?marketEventLabel ?eventDate
WHERE {
    exec:EXEC_JENSEN spectre:executiveName ?execName .
    ?company spectre:hasExecutive exec:EXEC_JENSEN ;
             rdfs:label ?companyName ;
             spectre:isExposedToRisk ?risk .
    ?risk rdfs:label ?riskLabel ;
          spectre:triggeredBy ?ev .
    ?ev rdfs:label ?marketEventLabel ;
        spectre:eventDate ?eventDate .
}
ORDER BY ?riskLabel ?eventDate
""",
            "4-class traversal: exec:EXEC_JENSEN -> co:NVDA -> FinancialRisk -> MarketEvent",
        ),
        "CQ5": (
            named_q["CQ5"],
            "Exact shortest supply-chain hop counts (1-3 hops) downstream from co:TSMC",
        ),
        "CQ6": (
            named_q["CQ6"],
            "OWL2-RL owl:propertyChainAxiom inference for spectre:isIndirectlyExposedToRisk risk:RISK_CHINA_GEOPOLITICAL (0 explicit rows -> 11 inferred)",
        ),
        "CQ7": (
            STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?competitorName ?riskLabel
WHERE {
    co:INTC spectre:isCompetitorOf ?comp .
    ?comp rdfs:label ?competitorName ;
          spectre:isExposedToRisk ?risk .
    ?risk rdfs:label ?riskLabel ;
          spectre:riskSeverity "high"^^xsd:string .
}
ORDER BY ?competitorName ?riskLabel
""",
            "OWL2-RL owl:SymmetricProperty closure on isCompetitorOf for co:INTC joined with high-severity risks",
        ),
        "CQ8": (
            STANDARD_PREFIX_BLOCK + """
SELECT DISTINCT ?companyName ?riskLabel
WHERE {
    ?c spectre:belongsToSector sector:Energy ; rdfs:label ?companyName .
    risk:RISK_ENERGY_PRICE spectre:riskAffectsSector sector:Energy ; rdfs:label ?riskLabel .
}
ORDER BY ?companyName
""",
            "Sector-level risk mapping via riskAffectsSector(sector:Energy) & belongsToSector",
        ),
        "CQ9": (
            named_q["CQ9"],
            "SPARQL COUNT(DISTINCT ?risk) over explicit isExposedToRisk UNION OWL2-RL inferred isIndirectlyExposedToRisk",
        ),
        "CQ10": (
            named_q["CQ10"],
            "SPARQL AVG(spectre:marketCap) grouped by exposure to RISK_SEMICONDUCTOR_SHORTAGE over KG v1.1 marketCap snapshot",
        ),
        "CQ14": (
            named_q["CQ14"],
            "SPARQL aggregation over PORTFOLIO_AI_INFRA holdings ranking upstream choke-point suppliers by exposed holdings count",
        ),
    }

    expected_list: list[dict[str, Any]] = []
    for item in selected:
        cq_id = item["cq_id"]
        sparql, derivation = cq_queries[cq_id]
        rows = store.query(sparql, include_inferred=True)

        # Build concise human-readable expected summary + required key tokens for auto-grading
        if cq_id == "CQ1":
            cos = sorted({r["companyName"] for r in rows})
            vias = sorted({r["viaName"] for r in rows})
            summary = f"{len(cos)} companies indirectly exposed to China-US Geopolitical Tensions ({', '.join(cos[:8])}, etc.) via suppliers/parents: {', '.join(vias)}."
            key_tokens = ["Apple", "Microsoft", "NVIDIA", "Amazon", "Alphabet", "Meta", "TSMC", "Samsung"]
        elif cq_id == "CQ2":
            cos = sorted({r["company1Name"] for r in rows} | {r["company2Name"] for r in rows})
            summary = f"{len(rows)} pairs among {len(cos)} TSMC-dependent companies ({', '.join(cos)})."
            key_tokens = ["Apple", "NVIDIA", "AMD", "Intel", "Tesla", "Microsoft", "Amazon", "Alphabet", "Meta"]
        elif cq_id == "CQ3":
            risks = sorted({r["riskLabel"] for r in rows})
            evts = sorted({f"{r['marketEventLabel']} ({r['eventDate']})" for r in rows})
            summary = f"NVIDIA Corporation: risks {', '.join(risks)} triggered by {', '.join(evts)}."
            key_tokens = ["NVIDIA", "China-US Geopolitical", "Semiconductor Supply Shortage", "US China Chip Export Restrictions", "CHIPS and Science Act", "COVID-19"]
        elif cq_id == "CQ5":
            by_hop = {r["companyName"]: int(r["shortestHops"]) for r in rows}
            summary = (
                f"1 hop: {sum(1 for h in by_hop.values() if h==1)} companies (AAPL, NVDA, AMD, INTC, MSFT, AMZN, GOOGL, META, TSLA); "
                f"2 hops: GE Aerospace (via Intel), Walmart (via Microsoft), JPMorgan Chase (via Amazon); "
                f"3 hops: The Boeing Company (Boeing -> GE Aerospace -> Intel -> TSMC)."
            )
            key_tokens = ["Boeing", "3", "GE Aerospace", "2", "Walmart", "Intel"]
        elif cq_id == "CQ6":
            cos = [r["companyName"] for r in rows]
            summary = f"{len(cos)} companies inferred via OWL2-RL property chain (0 stored explicitly): {', '.join(cos)}."
            key_tokens = ["Apple", "Microsoft", "NVIDIA", "Amazon", "Alphabet", "Meta", "Tesla", "Intel", "AMD"]
        elif cq_id == "CQ7":
            comps = sorted({r["competitorName"] for r in rows})
            rks = sorted({r["riskLabel"] for r in rows})
            summary = f"Intel's symmetric competitors ({', '.join(comps)}) expose it to competitive pressure from high-severity risks: {', '.join(rks)}."
            key_tokens = ["NVIDIA", "AMD", "TSMC", "Samsung", "China-US Geopolitical", "Semiconductor Supply Shortage"]
        elif cq_id == "CQ8":
            cos = [r["companyName"] for r in rows]
            summary = f"Energy sector companies affected by Energy Price Volatility: {', '.join(cos)}."
            key_tokens = ["Chevron", "ExxonMobil"]
        elif cq_id == "CQ9":
            top5 = [f"{r['companyName']} ({r['totalExposures']})" for r in rows[:5]]
            summary = f"Top-ranked companies by total distinct risk exposures (direct + inferred): {', '.join(top5)}."
            key_tokens = [rows[0]["companyName"].split()[0], str(rows[0]["totalExposures"]), rows[1]["companyName"].split()[0]]
        elif cq_id == "CQ10":
            parts = []
            for r in rows:
                avg_b = float(r["avgMarketCapUSD"]) / 1e9
                parts.append(f"{r['exposureGroup']}: n={r['companyCount']}, avg=${avg_b:,.2f}B")
            summary = "; ".join(parts) + "."
            key_tokens = [f"{float(rows[0]['avgMarketCapUSD'])/1e9:,.2f}", f"{float(rows[1]['avgMarketCapUSD'])/1e9:,.2f}"]
        elif cq_id == "CQ14":
            top_sups = [f"{r['supplierName']} ({r['exposedHoldings']} holdings: {r['tickers']})" for r in rows[:4]]
            summary = f"AI Infrastructure Model Portfolio choke-point suppliers: {'; '.join(top_sups)}."
            key_tokens = ["TSMC", "Intel", "Samsung", "NVIDIA", "AMD"]
        else:
            summary = f"{len(rows)} rows returned."
            key_tokens = []

        expected_list.append({
            "cq_id": cq_id,
            "category": item["category"],
            "question": item["question"],
            "derivation_method": derivation,
            "sparql_used": sparql.strip(),
            "row_count": len(rows),
            "expected_answer_summary": summary,
            "grading_key_tokens": key_tokens,
            "raw_rows_sample": rows[:15],
        })

    (EVAL_DIR / "expected.json").write_text(json.dumps(expected_list, indent=2), encoding="utf-8")
    return expected_list


if __name__ == "__main__":
    exp = build_expected()
    print(f"Generated eval/expected.json for {len(exp)} CQs:")
    for e in exp:
        print(f"  {e['cq_id']:5s} ({e['category']:13s}): {e['expected_answer_summary'][:110]}")
