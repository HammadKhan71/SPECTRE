# -*- coding: utf-8 -*-
"""
SPECTRE FastAPI Server — Single-Process Backend + Built Frontend
================================================================
Serves:
  - /api/health       -> backend status, GraphDB vs rdflib mode, safe config
  - /api/ask          -> KG-grounded QA with evidence ledger, paths, predictions, redaction gate
  - /api/compare      -> Side-by-side Condition A (LLM-only) vs Condition B (KG-grounded)
  - /api/graph        -> 3D WebGL graph payload (nodes, sector clusters, EXPLICIT/INFERRED/PREDICTED edges)
  - /api/reasoning    -> Option D Hybrid Reasoning results (symbolic + PyKEEN metrics + predictions + rep I/O)
  - /api/evaluation   -> 10-CQ comparative table + unanswerable set results
  - /api/schema       -> Ontology v1.1 classes, properties, axioms, and KG counts
  - /api/explain      -> Worked explainability dossiers from explain/examples/
  - /                 -> Built Vite frontend (app/frontend/dist) for 1-command offline viva demo
"""

from __future__ import annotations

import json
import re
import time
from pathlib import Path
from typing import Any, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.backend.config import REPO_ROOT, get_settings
from app.backend.graph_store import GraphStore, STANDARD_PREFIX_BLOCK
from app.backend.llm_client import LLMClient
from app.backend.qa_pipeline import SpectreQA
from sparql.run_sparql_suite import load_named_queries

FRONTEND_DIST = REPO_ROOT / "app" / "frontend" / "dist"
EVAL_RESULTS_DIR = REPO_ROOT / "eval" / "results"
EXPLAIN_DIR = REPO_ROOT / "explain" / "examples"
REP_IO_PATH = REPO_ROOT / "reasoning" / "results" / "representative_io.json"


class AskRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=600)
    allow_llm_sparql: bool = True
    include_predictions: bool = True


class CompareRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=600)


class SparqlExecuteRequest(BaseModel):
    query: str = Field(..., min_length=5, max_length=12000)
    include_inferred: bool = True
    max_rows: int = Field(default=200, ge=1, le=1000)


def create_app() -> FastAPI:
    app = FastAPI(
        title="SPECTRE — Knowledge-Grounded Financial Risk Reasoning Engine",
        version="2.0.0",
        description="AI-3001 KRR Iteration 2 | Team krr-36-spectre",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:8000", "http://127.0.0.1:8000"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    settings = get_settings()
    store = GraphStore(settings)
    llm_client = LLMClient(settings)
    qa = SpectreQA(store=store, llm_client=llm_client, settings=settings)

    app.state.settings = settings
    app.state.store = store
    app.state.qa = qa

    @app.get("/api/health")
    def health() -> dict[str, Any]:
        return {
            "status": "ok",
            "active_graph_backend": store.active_backend,
            "graphdb_available": store.graphdb_available,
            "explicit_triples": len(store.g_explicit),
            "materialized_triples": len(store.g_inferred),
            "inferred_domain_triples": len(store.symbolic_data.get("inferred_facts", [])),
            "predicted_hypotheses": len(store.hybrid_data.get("top_predictions_overall", [])),
            "config": settings.safe_dict(),
        }

    @app.post("/api/ask")
    def ask(req: AskRequest) -> dict[str, Any]:
        return qa.ask_grounded(
            question=req.question.strip(),
            allow_llm_sparql=req.allow_llm_sparql,
            include_predictions=req.include_predictions,
        )

    @app.post("/api/compare")
    def compare(req: CompareRequest) -> dict[str, Any]:
        return qa.compare(question=req.question.strip())

    @app.get("/api/graph")
    def graph_data() -> dict[str, Any]:
        return store.get_3d_graph_payload()

    @app.get("/api/reasoning")
    def reasoning_data() -> dict[str, Any]:
        rep_io = (
            json.loads(REP_IO_PATH.read_text(encoding="utf-8"))
            if REP_IO_PATH.exists()
            else {"examples": []}
        )
        return {
            "symbolic": {
                "explicit_triples": store.symbolic_data.get("explicit_triples", 0),
                "domain_inferred_object_triples": store.symbolic_data.get("domain_inferred_object_triples", 0),
                "owlrl_vs_construct_parity": store.symbolic_data.get("owlrl_vs_construct_parity", {}),
                "counts_by_rule": store.symbolic_data.get("counts_by_rule", {}),
                "counts_by_predicate": store.symbolic_data.get("counts_by_predicate", {}),
                "sample_inferred": store.symbolic_data.get("inferred_facts", [])[:35],
            },
            "embeddings": store.metrics_data,
            "hybrid": store.hybrid_data,
            "representative_io": rep_io,
        }

    @app.get("/api/evaluation")
    def evaluation_data() -> dict[str, Any]:
        summary_path = EVAL_RESULTS_DIR / "summary.json"
        unans_path = EVAL_RESULTS_DIR / "unanswerable_results.json"
        cq_path = REPO_ROOT / "eval" / "cq_selected.json"
        return {
            "available": summary_path.exists(),
            "summary": json.loads(summary_path.read_text(encoding="utf-8")) if summary_path.exists() else None,
            "unanswerable": json.loads(unans_path.read_text(encoding="utf-8")) if unans_path.exists() else None,
            "cq_selected": json.loads(cq_path.read_text(encoding="utf-8")) if cq_path.exists() else [],
        }

    @app.get("/api/schema")
    def schema_data() -> dict[str, Any]:
        cq_map_path = REPO_ROOT / "sparql" / "cq_mapping.json"
        cq_verify_path = REPO_ROOT / "sparql" / "v1.1_query_verification.json"
        schema = store.get_schema_summary()
        schema["cq_mapping"] = json.loads(cq_map_path.read_text(encoding="utf-8")) if cq_map_path.exists() else []
        schema["sparql_verification"] = json.loads(cq_verify_path.read_text(encoding="utf-8")) if cq_verify_path.exists() else None
        return schema

    @app.get("/api/explain")
    def explain_examples() -> dict[str, Any]:
        examples = []
        if EXPLAIN_DIR.exists():
            for p in sorted(EXPLAIN_DIR.glob("*.json")):
                try:
                    examples.append(json.loads(p.read_text(encoding="utf-8")))
                except Exception:
                    pass
        return {"count": len(examples), "examples": examples}

    @app.get("/api/sparql/queries")
    def list_sparql_queries() -> dict[str, Any]:
        prefixes, named = load_named_queries()
        cq_map_path = REPO_ROOT / "sparql" / "cq_mapping.json"
        meta_by_id: dict[str, dict[str, Any]] = {}
        if cq_map_path.exists():
            for row in json.loads(cq_map_path.read_text(encoding="utf-8")):
                meta_by_id[row.get("cq_id", "")] = row
        items = []
        for qid, sparql_text in named.items():
            meta = meta_by_id.get(qid, {})
            items.append(
                {
                    "id": qid,
                    "category": meta.get("category", "Query"),
                    "question": meta.get("question", qid),
                    "sparql": sparql_text,
                }
            )
        return {"count": len(items), "prefixes": prefixes, "queries": items}

    @app.post("/api/sparql/execute")
    def execute_sparql(req: SparqlExecuteRequest) -> dict[str, Any]:
        raw = req.query.strip()
        stripped = re.sub(r"#[^\n]*", "", raw)
        forbidden = re.search(
            r"\b(INSERT|DELETE|DROP|CLEAR|LOAD|CREATE|COPY|MOVE|ADD|WITH)\b",
            stripped,
            re.IGNORECASE,
        )
        if forbidden:
            raise HTTPException(
                status_code=400,
                detail=f"Read-only guard: '{forbidden.group(1).upper()}' updates are not permitted.",
            )

        is_select = bool(re.search(r"\bSELECT\b", stripped, re.IGNORECASE))
        is_ask = bool(re.search(r"\bASK\b", stripped, re.IGNORECASE))
        if not is_select and not is_ask:
            raise HTTPException(
                status_code=400,
                detail="Only read-only SPARQL SELECT or ASK queries are supported.",
            )

        has_prefix = bool(re.search(r"\bPREFIX\b", stripped, re.IGNORECASE))
        final_query = raw if has_prefix else f"{STANDARD_PREFIX_BLOCK}\n{raw}"

        t0 = time.perf_counter()
        try:
            if is_ask and not is_select:
                target_graph = store.g_inferred if req.include_inferred else store.g_explicit
                res = target_graph.query(final_query)
                ask_val = bool(getattr(res, "askAnswer", False))
                elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
                return {
                    "ok": True,
                    "query_type": "ASK",
                    "backend": store.active_backend,
                    "include_inferred": req.include_inferred,
                    "row_count": 0,
                    "truncated": False,
                    "latency_ms": elapsed_ms,
                    "columns": [],
                    "rows": [],
                    "ask_result": ask_val,
                }

            rows = store.query(final_query, include_inferred=req.include_inferred)
            cols = list(rows[0].keys()) if rows else []
            if not cols and store.active_backend != "graphdb":
                target_graph = store.g_inferred if req.include_inferred else store.g_explicit
                cols = [str(v) for v in target_graph.query(final_query).vars]
            total = len(rows)
            elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
            return {
                "ok": True,
                "query_type": "SELECT",
                "backend": store.active_backend,
                "include_inferred": req.include_inferred,
                "row_count": total,
                "truncated": total > req.max_rows,
                "latency_ms": elapsed_ms,
                "columns": cols,
                "rows": rows[: req.max_rows],
                "ask_result": None,
            }
        except HTTPException:
            raise
        except Exception as exc:
            raise HTTPException(status_code=400, detail=f"SPARQL error: {exc}") from exc

    # Serve built Vite frontend statically if present
    if FRONTEND_DIST.exists() and (FRONTEND_DIST / "index.html").exists():
        assets_dir = FRONTEND_DIST / "assets"
        if assets_dir.exists():
            app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

        @app.get("/{full_path:path}")
        def serve_spa(full_path: str):
            if full_path.startswith("api/"):
                raise HTTPException(status_code=404, detail="API route not found")
            candidate = FRONTEND_DIST / full_path
            if full_path and candidate.exists() and candidate.is_file():
                return FileResponse(str(candidate))
            return FileResponse(str(FRONTEND_DIST / "index.html"))

    return app


app = create_app()

if __name__ == "__main__":
    import uvicorn

    s = get_settings()
    uvicorn.run("app.backend.main:app", host=s.host, port=s.port, reload=False)
