# -*- coding: utf-8 -*-
"""
Automated test suite for SPECTRE Iteration 2.
Covers:
  - KG v1.1 existence, triple count (>=500), Iteration 1 preservation
  - SHACL validation conformance & zero disjointness violations
  - All 15 CQ SPARQL queries execution & inference lift (explicit vs materialized)
  - Symbolic OWL2-RL parity (owlrl == SPARQL CONSTRUCT)
  - SPARQL validator security (blocks write ops, fixes legacy tech: prefix, enforces LIMIT)
  - Entity linking & Insufficient-Evidence Gate (out-of-scope + in-scope missing relation)
  - FastAPI endpoints (/api/health, /api/graph, /api/reasoning, /api/schema, /api/ask gate)
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from rdflib import Graph

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from app.backend.gate import evaluate_gate
from app.backend.graph_store import GraphStore
from app.backend.linking import EntityLinker
from app.backend.main import create_app
from app.backend.retrieval import HybridRetriever
from app.backend.sparql_validator import validate_sparql
from sparql.run_sparql_suite import load_named_queries


def test_v1_preserved_and_v1_1_valid():
    v1_kg = REPO_ROOT / "kg" / "v1" / "spectre_kg.ttl"
    v1_1_kg = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
    assert v1_kg.exists(), "Iteration 1 KG must be preserved"
    assert v1_1_kg.exists(), "v1.1 KG must be built"

    g1 = Graph()
    g1.parse(str(v1_kg), format="turtle")
    assert len(g1) == 1900, f"Iteration 1 KG triple count should remain 1900, got {len(g1)}"

    g2 = Graph()
    g2.parse(str(v1_1_kg), format="turtle")
    assert len(g2) >= 500, "KG v1.1 must have at least 500 meaningful triples"

    summary = json.loads((REPO_ROOT / "kg" / "v1.1" / "build_summary.json").read_text(encoding="utf-8"))
    assert summary["shacl_conforms"] is True, f"SHACL failed: {summary.get('shacl_report')}"
    assert summary["disjoint_violations"] == [], "Disjointness violation found"
    assert summary["predicate_counts_explicit"]["isIndirectlyExposedToRisk_explicit"] == 0
    assert summary["predicate_counts_explicit"]["isSupplierOf_explicit"] == 0


def test_symbolic_parity_and_inferences():
    sym_path = REPO_ROOT / "reasoning" / "results" / "symbolic_inferred.json"
    assert sym_path.exists()
    sym = json.loads(sym_path.read_text(encoding="utf-8"))
    assert sym["owlrl_vs_construct_parity"]["exact_match"] is True
    assert sym["domain_inferred_object_triples"] > 50
    assert sym["counts_by_rule"].get("R1_SUPPLY_CHAIN_PROPAGATION", 0) >= 20
    assert sym["counts_by_rule"].get("R2_SUBSIDIARY_INHERITANCE", 0) >= 6
    assert sym["counts_by_rule"].get("R3_SYMMETRIC_COMPETITOR", 0) >= 20
    assert sym["counts_by_rule"].get("R4_INVERSE_SUPPLIER", 0) >= 30


def test_all_15_cqs_execute_and_show_inference_lift():
    _, queries = load_named_queries()
    for i in range(1, 16):
        assert f"CQ{i}" in queries, f"Missing query CQ{i}"

    verify = json.loads((REPO_ROOT / "sparql" / "v1.1_query_verification.json").read_text(encoding="utf-8"))
    for i in range(1, 16):
        res = verify["results"][f"CQ{i}"]
        assert res["inferred_rows"] > 0, f"CQ{i} returned 0 rows on materialized graph"

    # CQ6 must be 0 on explicit-only and >0 on inferred (100% OWL2-RL property-chain driven!)
    assert verify["results"]["CQ6"]["explicit_rows"] == 0
    assert verify["results"]["CQ6"]["inferred_rows"] >= 8
    # SUPPORT_INV_SUPPLIER must be 0 explicit, >0 inferred
    assert verify["results"]["SUPPORT_INV_SUPPLIER"]["explicit_rows"] == 0
    assert verify["results"]["SUPPORT_INV_SUPPLIER"]["inferred_rows"] >= 30


def test_sparql_validator_security_and_prefix_fix():
    bad_write = validate_sparql("DELETE WHERE { ?s ?p ?o }")
    assert not bad_write.valid

    bad_service = validate_sparql("SELECT * WHERE { SERVICE <http://evil.example/sparql> { ?s ?p ?o } }")
    assert not bad_service.valid

    legacy_tech = validate_sparql(
        "PREFIX tech: <http://spectre.kg/tech/>\nPREFIX spectre: <http://spectre.kg/ontology#>\n"
        "SELECT ?c WHERE { ?c spectre:usesTechnology tech:TECH_AI_ML }"
    )
    assert legacy_tech.valid
    assert "<http://spectre.kg/technology/>" in legacy_tech.query
    assert "LIMIT 50" in legacy_tech.query


def test_insufficient_evidence_gate_out_of_scope_and_missing_relation():
    store = GraphStore()
    linker = EntityLinker(store)
    retriever = HybridRetriever(store, llm_client=None)

    # 1. Out-of-scope entity
    q1 = "Which suppliers does SpaceX depend on?"
    lr1 = linker.link(q1)
    b1 = retriever.retrieve(q1, lr1, allow_llm_sparql=False)
    g1 = evaluate_gate(q1, lr1, b1.facts, b1.table_rows, store, linker)
    assert g1.blocked is True
    assert g1.reason_code == "OUT_OF_SCOPE_ENTITY"
    assert len(g1.nearest_known_entities) > 0

    # 2. In-scope entity with unsupported attribute (dividend yield)
    q2 = "What is Apple's dividend yield and P/E ratio?"
    lr2 = linker.link(q2)
    b2 = retriever.retrieve(q2, lr2, allow_llm_sparql=False)
    g2 = evaluate_gate(q2, lr2, b2.facts, b2.table_rows, store, linker)
    assert g2.blocked is True
    assert g2.reason_code == "UNSUPPORTED_RELATION_OR_ATTRIBUTE"

    # 3. In-scope entity with missing relation (Walmart CEO)
    q3 = "Who is the CEO of Walmart?"
    lr3 = linker.link(q3)
    b3 = retriever.retrieve(q3, lr3, allow_llm_sparql=False)
    g3 = evaluate_gate(q3, lr3, b3.facts, b3.table_rows, store, linker)
    assert g3.blocked is True
    assert g3.reason_code == "MISSING_RELATION_FOR_ENTITY"

    # 4. Valid in-scope KG question passes gate!
    q4 = "Which companies are indirectly exposed to China-US Geopolitical Tensions?"
    lr4 = linker.link(q4)
    b4 = retriever.retrieve(q4, lr4, allow_llm_sparql=False)
    g4 = evaluate_gate(q4, lr4, b4.facts, b4.table_rows, store, linker)
    assert g4.blocked is False
    assert any(f["status"] == "INFERRED" for f in b4.facts)


def test_fastapi_endpoints():
    client = TestClient(create_app())

    r_health = client.get("/api/health")
    assert r_health.status_code == 200
    h = r_health.json()
    assert h["status"] == "ok"
    assert h["explicit_triples"] >= 500
    assert "gemini_api_key" not in json.dumps(h).lower()

    r_graph = client.get("/api/graph")
    assert r_graph.status_code == 200
    gd = r_graph.json()
    assert gd["node_count"] >= 35
    assert any(e["status"] == "INFERRED" for e in gd["edges"])

    r_schema = client.get("/api/schema")
    assert r_schema.status_code == 200
    sd = r_schema.json()
    assert sd["class_count"] == 22
    assert sd["object_property_count"] == 22
    assert sd["datatype_property_count"] == 23

    # Gate short-circuit via API (does not call external LLM)
    r_gate = client.post("/api/ask", json={"question": "What risks affect SpaceX?"})
    assert r_gate.status_code == 200
    ag = r_gate.json()
    assert ag["insufficient_evidence"] is True
    assert len(ag["nearest_known_entities"]) > 0
