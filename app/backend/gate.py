# -*- coding: utf-8 -*-
"""
Deterministic Insufficient-Evidence Gate (Brief §3 & §7).
Runs in code BEFORE calling the LLM for grounded answering.
Handles BOTH:
  1. Out-of-scope entities (entities not present in the SPECTRE KG, e.g., SpaceX, Bitcoin, Netflix)
  2. In-scope entities with missing/unsupported relations or attributes (e.g., Apple dividend yield,
     Walmart CEO, TSMC USD stock price, 2027 price forecast)
  3. Empty retrieval results (0 confirmed KG facts and 0 SPARQL aggregation rows)
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from rdflib import Namespace

from app.backend.graph_store import GraphStore
from app.backend.linking import EntityLinker, LinkResult

SPECTRE = Namespace("http://spectre.kg/ontology#")


@dataclass
class GateDecision:
    blocked: bool
    reason_code: str = "OK"
    message: str = ""
    missing_items: list[str] = field(default_factory=list)
    nearest_known_entities: list[dict[str, str]] = field(default_factory=list)


def evaluate_gate(
    question: str,
    link_res: LinkResult,
    confirmed_facts: list[dict[str, Any]],
    table_rows: list[dict[str, Any]],
    store: GraphStore,
    linker: EntityLinker,
) -> GateDecision:
    # 1. Explicit unsupported schema slots (e.g., dividend yield, P/E ratio, CFO, headcount, credit rating, forecast)
    if link_res.unsupported_slots:
        terms = link_res.suspected_out_of_scope + [e["label"] for e in link_res.linked_entities]
        return GateDecision(
            blocked=True,
            reason_code="UNSUPPORTED_RELATION_OR_ATTRIBUTE",
            message=(
                "NO EVIDENCE ON FILE: The SPECTRE knowledge graph does not store "
                f"{', '.join(link_res.unsupported_slots)}. "
                "To avoid fabricating data, no answer was generated."
            ),
            missing_items=link_res.unsupported_slots,
            nearest_known_entities=linker.nearest_known_entities(terms, top_n=6),
        )

    # 2. Out-of-scope entity check: user named specific external entity/ticker not in KG
    # Trigger if there are suspected OOS entities AND either:
    #   - zero KG entities were linked, OR
    #   - the question is an entity-specific lookup (not a broad CQ aggregation) naming an external company
    if link_res.suspected_out_of_scope:
        broad_intents = {
            "cq1_indirect_chain", "cq2_shared_supplier", "cq3_exec_risk_event", "cq4_tech_risk",
            "cq5_hop_count", "cq6_indirect_risk", "cq7_competitor_risk", "cq8_sector_risk",
            "cq9_risk_ranking", "cq10_avg_mcap", "cq11_high_severity", "cq12_unstated_candidates",
            "cq13_causal_chain", "cq14_portfolio", "cq15_sum_revenue",
        }
        has_company_or_exec = any(
            e["uri"].startswith(("co:", "exec:", "portfolio:")) for e in link_res.linked_entities
        )
        if not link_res.linked_entities or (link_res.intent not in broad_intents and not has_company_or_exec):
            return GateDecision(
                blocked=True,
                reason_code="OUT_OF_SCOPE_ENTITY",
                message=(
                    "NO EVIDENCE ON FILE: The entity or subject referenced "
                    f"({', '.join(link_res.suspected_out_of_scope)}) is not present in the SPECTRE knowledge graph. "
                    "Only the 20 tracked public companies, 6 verified subsidiaries, and linked financial risks/events are on file."
                ),
                missing_items=link_res.suspected_out_of_scope,
                nearest_known_entities=linker.nearest_known_entities(link_res.suspected_out_of_scope, top_n=6),
            )
        # Even when a risk/sector IS linked (e.g. "How is Netflix indirectly exposed to Semiconductor Supply Shortage?"),
        # if an external proper noun is named with NO linked KG company, block deterministically!
        if not has_company_or_exec:
            return GateDecision(
                blocked=True,
                reason_code="OUT_OF_SCOPE_ENTITY",
                message=(
                    "NO EVIDENCE ON FILE: The company or entity referenced "
                    f"({', '.join(link_res.suspected_out_of_scope)}) is not present in the SPECTRE knowledge graph. "
                    "Only the 20 tracked public companies, 6 verified subsidiaries, and linked entities are on file."
                ),
                missing_items=link_res.suspected_out_of_scope,
                nearest_known_entities=linker.nearest_known_entities(link_res.suspected_out_of_scope, top_n=6),
            )
        if link_res.intent in ("entity_suppliers", "entity_competitors", "entity_neighborhood"):
            return GateDecision(
                blocked=True,
                reason_code="OUT_OF_SCOPE_ENTITY",
                message=(
                    "NO EVIDENCE ON FILE: One or more entities referenced in the question "
                    f"({', '.join(link_res.suspected_out_of_scope)}) are outside the SPECTRE knowledge graph, "
                    "so the requested relationship cannot be verified from the graph."
                ),
                missing_items=link_res.suspected_out_of_scope,
                nearest_known_entities=linker.nearest_known_entities(link_res.suspected_out_of_scope, top_n=6),
            )

    # 3. In-scope entity with missing specific relation (e.g., "Who is the CEO of Walmart?" or "What is TSMC's stock price?")
    linked_companies = [e for e in link_res.linked_entities if e["uri"].startswith("co:")]
    if linked_companies and link_res.asks_for_ceo:
        has_exec_fact = any(f.get("predicate") == "spectre:hasExecutive" for f in confirmed_facts)
        if not has_exec_fact:
            names = [c["label"] for c in linked_companies]
            return GateDecision(
                blocked=True,
                reason_code="MISSING_RELATION_FOR_ENTITY",
                message=(
                    f"NO EVIDENCE ON FILE: {', '.join(names)} exists in the SPECTRE knowledge graph, "
                    "but no spectre:hasExecutive / CEO record is stored for this company in KG v1.1."
                ),
                missing_items=[f"{c['uri']} -> spectre:hasExecutive" for c in linked_companies],
                nearest_known_entities=linked_companies + linker.nearest_known_entities(["CEO"], top_n=4),
            )

    if linked_companies and link_res.asks_for_price_or_mcap and link_res.intent != "cq10_avg_mcap":
        has_price_or_cap = any(
            f.get("predicate") in ("spectre:stockPrice", "spectre:marketCap") for f in confirmed_facts
        )
        if not has_price_or_cap:
            names = [c["label"] for c in linked_companies]
            return GateDecision(
                blocked=True,
                reason_code="MISSING_ATTRIBUTE_FOR_ENTITY",
                message=(
                    f"NO EVIDENCE ON FILE: {', '.join(names)} exists in the SPECTRE knowledge graph, "
                    "but no USD stock price or market capitalization triple is stored for this company in KG v1.1."
                ),
                missing_items=[f"{c['uri']} -> spectre:stockPrice / spectre:marketCap" for c in linked_companies],
                nearest_known_entities=linked_companies,
            )

    # 4. Empty retrieval fallback
    if not confirmed_facts and not table_rows:
        terms = link_res.suspected_out_of_scope + [e["label"] for e in link_res.linked_entities]
        return GateDecision(
            blocked=True,
            reason_code="EMPTY_RETRIEVAL",
            message=(
                "NO EVIDENCE ON FILE: Graph retrieval returned zero matching triples or paths "
                "in the SPECTRE knowledge graph for this question."
            ),
            missing_items=terms or [question[:80]],
            nearest_known_entities=linker.nearest_known_entities(terms, top_n=6),
        )

    return GateDecision(blocked=False, reason_code="OK")
