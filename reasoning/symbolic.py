# -*- coding: utf-8 -*-
"""
SPECTRE Symbolic Reasoning Layer (Option D — Component 1)
=========================================================
Materializes OWL 2 RL inferences from Ontology v1.1 + KG v1.1,
tags every derived triple with status='INFERRED' plus exact rule
provenance (rule_id, owl_construct, premises), and verifies parity
between owlrl OWL2-RL closure and explicit SPARQL CONSTRUCT rules
(matching GraphDB's OWL2-RL ruleset and FROM <http://www.ontotext.com/explicit>).
"""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path
from typing import Any

import owlrl
from rdflib import BNode, Graph, Namespace, OWL, RDF, RDFS, URIRef

REPO_ROOT = Path(__file__).resolve().parent.parent
KG_EXPLICIT_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
KG_INFERRED_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1_inferred.ttl"
RESULTS_DIR = REPO_ROOT / "reasoning" / "results"
SYMBOLIC_JSON = RESULTS_DIR / "symbolic_inferred.json"

SPECTRE = Namespace("http://spectre.kg/ontology#")

# Domain object properties whose inferences we track with rule provenance
TRACKED_PREDICATES = {
    SPECTRE.isIndirectlyExposedToRisk,
    SPECTRE.isCompetitorOf,
    SPECTRE.isSupplierOf,
    SPECTRE.hasParentCompany,
}


def short_uri(term: Any) -> str:
    s = str(term)
    replacements = [
        ("http://spectre.kg/ontology#", "spectre:"),
        ("http://spectre.kg/company/", "co:"),
        ("http://spectre.kg/stock/", "stock:"),
        ("http://spectre.kg/sector/", "sector:"),
        ("http://spectre.kg/industry/", "industry:"),
        ("http://spectre.kg/risk/", "risk:"),
        ("http://spectre.kg/metric/", "metric:"),
        ("http://spectre.kg/event/", "event:"),
        ("http://spectre.kg/executive/", "exec:"),
        ("http://spectre.kg/region/", "region:"),
        ("http://spectre.kg/technology/", "tech:"),
        ("http://spectre.kg/portfolio/", "portfolio:"),
        ("http://spectre.kg/regulator/", "reg:"),
        ("http://www.w3.org/1999/02/22-rdf-syntax-ns#", "rdf:"),
        ("http://www.w3.org/2000/01/rdf-schema#", "rdfs:"),
        ("http://www.w3.org/2002/07/owl#", "owl:"),
    ]
    for full, pref in replacements:
        if s.startswith(full):
            return pref + s[len(full):]
    return s


def label_of(g: Graph, uri: URIRef) -> str:
    for lbl in g.objects(uri, RDFS.label):
        return str(lbl)
    return short_uri(uri)


def run_symbolic_reasoning(
    kg_path: Path = KG_EXPLICIT_PATH,
    save_outputs: bool = True,
) -> dict[str, Any]:
    g_explicit = Graph()
    g_explicit.parse(str(kg_path), format="turtle")
    explicit_set = set(g_explicit)

    # 1. Run owlrl OWL2-RL closure on a copy
    g_closure = Graph()
    for prefix, ns in g_explicit.namespaces():
        g_closure.bind(prefix, ns)
    for triple in explicit_set:
        g_closure.add(triple)

    owlrl.DeductiveClosure(owlrl.OWLRL_Semantics).expand(g_closure)
    owlrl_inferred_all = set(g_closure) - explicit_set

    # Filter owlrl tracked object-property inferences
    owlrl_tracked = {
        (s, p, o)
        for (s, p, o) in owlrl_inferred_all
        if p in TRACKED_PREDICATES and isinstance(s, URIRef) and isinstance(o, URIRef)
    }

    # 2. Explicit SPARQL CONSTRUCT / provenance-tracing rule derivations
    inferred_records: list[dict[str, Any]] = []
    construct_triples: set[tuple[URIRef, URIRef, URIRef]] = set()
    seen_key: dict[tuple[URIRef, URIRef, URIRef], dict[str, Any]] = {}

    def record_inference(
        s: URIRef,
        p: URIRef,
        o: URIRef,
        rule_id: str,
        rule_name: str,
        owl_construct: str,
        premises: list[dict[str, str]],
    ) -> None:
        triple = (s, p, o)
        if triple in explicit_set:
            return
        construct_triples.add(triple)
        if triple not in seen_key:
            rec = {
                "subject": str(s),
                "subject_short": short_uri(s),
                "subject_label": label_of(g_explicit, s),
                "predicate": str(p),
                "predicate_short": short_uri(p),
                "object": str(o),
                "object_short": short_uri(o),
                "object_label": label_of(g_explicit, o),
                "status": "INFERRED",
                "rule_id": rule_id,
                "rule_name": rule_name,
                "owl_construct": owl_construct,
                "premises": premises,
                "all_derivations": [{"rule_id": rule_id, "premises": premises}],
            }
            seen_key[triple] = rec
            inferred_records.append(rec)
        else:
            seen_key[triple]["all_derivations"].append({"rule_id": rule_id, "premises": premises})

    # Rule R1: Supply Chain Risk Propagation — owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)
    for buyer, _, supplier in g_explicit.triples((None, SPECTRE.dependsOnSupplier, None)):
        for _, _, risk in g_explicit.triples((supplier, SPECTRE.isExposedToRisk, None)):
            record_inference(
                buyer,
                SPECTRE.isIndirectlyExposedToRisk,
                risk,
                rule_id="R1_SUPPLY_CHAIN_PROPAGATION",
                rule_name="Supply Chain Risk Propagation",
                owl_construct="owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)",
                premises=[
                    {"s": short_uri(buyer), "p": "spectre:dependsOnSupplier", "o": short_uri(supplier),
                     "text": f"{label_of(g_explicit, buyer)} depends on supplier {label_of(g_explicit, supplier)}"},
                    {"s": short_uri(supplier), "p": "spectre:isExposedToRisk", "o": short_uri(risk),
                     "text": f"{label_of(g_explicit, supplier)} is directly exposed to {label_of(g_explicit, risk)}"},
                ],
            )

    # Rule R2: Subsidiary Risk Inheritance — owl:propertyChainAxiom (isSubsidiaryOf o isExposedToRisk)
    for sub, _, parent in g_explicit.triples((None, SPECTRE.isSubsidiaryOf, None)):
        for _, _, risk in g_explicit.triples((parent, SPECTRE.isExposedToRisk, None)):
            record_inference(
                sub,
                SPECTRE.isIndirectlyExposedToRisk,
                risk,
                rule_id="R2_SUBSIDIARY_INHERITANCE",
                rule_name="Subsidiary Risk Inheritance",
                owl_construct="owl:propertyChainAxiom (isSubsidiaryOf o isExposedToRisk)",
                premises=[
                    {"s": short_uri(sub), "p": "spectre:isSubsidiaryOf", "o": short_uri(parent),
                     "text": f"{label_of(g_explicit, sub)} is a subsidiary of {label_of(g_explicit, parent)}"},
                    {"s": short_uri(parent), "p": "spectre:isExposedToRisk", "o": short_uri(risk),
                     "text": f"{label_of(g_explicit, parent)} is directly exposed to {label_of(g_explicit, risk)}"},
                ],
            )

    # Rule R3: Symmetric Competitor — owl:SymmetricProperty (isCompetitorOf)
    for a, _, b in g_explicit.triples((None, SPECTRE.isCompetitorOf, None)):
        record_inference(
            b,
            SPECTRE.isCompetitorOf,
            a,
            rule_id="R3_SYMMETRIC_COMPETITOR",
            rule_name="Symmetric Competitor Closure",
            owl_construct="owl:SymmetricProperty (spectre:isCompetitorOf)",
            premises=[
                {"s": short_uri(a), "p": "spectre:isCompetitorOf", "o": short_uri(b),
                 "text": f"{label_of(g_explicit, a)} is competitor of {label_of(g_explicit, b)}"},
            ],
        )

    # Rule R4: Inverse Supplier — owl:inverseOf (dependsOnSupplier <-> isSupplierOf)
    for buyer, _, supplier in g_explicit.triples((None, SPECTRE.dependsOnSupplier, None)):
        record_inference(
            supplier,
            SPECTRE.isSupplierOf,
            buyer,
            rule_id="R4_INVERSE_SUPPLIER",
            rule_name="Inverse Supplier Relation",
            owl_construct="owl:inverseOf (dependsOnSupplier <-> isSupplierOf)",
            premises=[
                {"s": short_uri(buyer), "p": "spectre:dependsOnSupplier", "o": short_uri(supplier),
                 "text": f"{label_of(g_explicit, buyer)} depends on supplier {label_of(g_explicit, supplier)}"},
            ],
        )

    # Rule R5: Inverse Parent — owl:inverseOf (isSubsidiaryOf <-> hasParentCompany)
    for sub, _, parent in g_explicit.triples((None, SPECTRE.isSubsidiaryOf, None)):
        record_inference(
            parent,
            SPECTRE.hasParentCompany,
            sub,
            rule_id="R5_INVERSE_PARENT",
            rule_name="Inverse Subsidiary/Parent Relation",
            owl_construct="owl:inverseOf (isSubsidiaryOf <-> hasParentCompany)",
            premises=[
                {"s": short_uri(sub), "p": "spectre:isSubsidiaryOf", "o": short_uri(parent),
                 "text": f"{label_of(g_explicit, sub)} is a subsidiary of {label_of(g_explicit, parent)}"},
            ],
        )

    # Verify exact parity between owlrl OWL2-RL closure and explicit CONSTRUCT rules
    only_in_owlrl = owlrl_tracked - construct_triples
    only_in_construct = construct_triples - owlrl_tracked
    parity_exact = (len(only_in_owlrl) == 0) and (len(only_in_construct) == 0)

    # Build clean materialized graph (explicit + clean domain inferred triples, excluding owl:sameAs self-loops)
    g_materialized = Graph()
    for prefix, ns in g_explicit.namespaces():
        g_materialized.bind(prefix, ns)
    for t in explicit_set:
        g_materialized.add(t)
    for t in construct_triples:
        g_materialized.add(t)
    # Also include clean rdfs:subClassOf rdf:type entailments (excluding owl:Thing/rdfs:Resource/bnode noise)
    subclass_inferred_count = 0
    for s, p, o in owlrl_inferred_all:
        if (
            p == RDF.type
            and isinstance(s, URIRef)
            and isinstance(o, URIRef)
            and str(o).startswith("http://spectre.kg/ontology#")
            and (s, p, o) not in g_materialized
        ):
            g_materialized.add((s, p, o))
            subclass_inferred_count += 1

    rule_counts = Counter(r["rule_id"] for r in inferred_records)
    pred_counts = Counter(r["predicate_short"] for r in inferred_records)

    summary = {
        "explicit_triples": len(explicit_set),
        "owlrl_total_raw_inferred": len(owlrl_inferred_all),
        "domain_inferred_object_triples": len(inferred_records),
        "subclass_type_inferred_triples": subclass_inferred_count,
        "materialized_clean_triples": len(g_materialized),
        "owlrl_vs_construct_parity": {
            "exact_match": parity_exact,
            "owlrl_tracked_count": len(owlrl_tracked),
            "construct_count": len(construct_triples),
            "only_in_owlrl": [tuple(short_uri(x) for x in t) for t in sorted(only_in_owlrl)],
            "only_in_construct": [tuple(short_uri(x) for x in t) for t in sorted(only_in_construct)],
        },
        "counts_by_rule": dict(rule_counts),
        "counts_by_predicate": dict(pred_counts),
        "inferred_facts": sorted(
            inferred_records, key=lambda r: (r["rule_id"], r["subject_short"], r["object_short"])
        ),
    }

    if save_outputs:
        RESULTS_DIR.mkdir(parents=True, exist_ok=True)
        g_materialized.serialize(destination=str(KG_INFERRED_PATH), format="turtle")
        SYMBOLIC_JSON.write_text(json.dumps(summary, indent=2), encoding="utf-8")

    return summary


if __name__ == "__main__":
    out = run_symbolic_reasoning(save_outputs=True)
    brief = {k: v for k, v in out.items() if k != "inferred_facts"}
    print(json.dumps(brief, indent=2))
    assert out["owlrl_vs_construct_parity"]["exact_match"], "OWL2-RL vs CONSTRUCT parity mismatch!"
    print(f"\nSymbolic reasoning complete: {len(out['inferred_facts'])} domain inferred triples saved.")
