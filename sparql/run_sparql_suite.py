# -*- coding: utf-8 -*-
"""
Execute and verify all 15 CQ SPARQL queries (v1.1) on both Explicit-only
and Materialized OWL2-RL graphs, confirming inference lift and zero syntax bugs.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

from rdflib import Graph

REPO_ROOT = Path(__file__).resolve().parent.parent
SPARQL_FILE = REPO_ROOT / "sparql" / "queries_v1.1.sparql"
KG_EXPLICIT = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
KG_INFERRED = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1_inferred.ttl"
OUT_JSON = REPO_ROOT / "sparql" / "v1.1_query_verification.json"


def load_named_queries(path: Path = SPARQL_FILE) -> tuple[str, dict[str, str]]:
    text = path.read_text(encoding="utf-8")
    prefix_lines = [line for line in text.splitlines() if line.strip().upper().startswith("PREFIX ")]
    prefixes = "\n".join(prefix_lines) + "\n\n"

    chunks = re.split(r"(?m)^#\s*===\s*QUERY:\s*([A-Za-z0-9_]+)\s*===\s*$", text)
    queries: dict[str, str] = {}
    for i in range(1, len(chunks), 2):
        qname = chunks[i].strip()
        qbody = chunks[i + 1].strip()
        # Strip leading comment lines from body for clean execution
        body_lines = [ln for ln in qbody.splitlines() if not ln.strip().startswith("#")]
        queries[qname] = prefixes + "\n".join(body_lines).strip()
    return prefixes, queries


def run_suite() -> dict[str, Any]:
    _, queries = load_named_queries()

    g_exp = Graph()
    g_exp.parse(str(KG_EXPLICIT), format="turtle")
    g_inf = Graph()
    g_inf.parse(str(KG_INFERRED), format="turtle")

    report: dict[str, Any] = {
        "explicit_triples": len(g_exp),
        "inferred_triples": len(g_inf),
        "query_count": len(queries),
        "results": {},
    }

    for qname, sparql in queries.items():
        res_exp = list(g_exp.query(sparql))
        res_inf = list(g_inf.query(sparql))
        vars_inf = [str(v) for v in g_inf.query(sparql).vars] if res_inf else []
        sample_rows = [
            {vars_inf[i]: str(row[i]) if row[i] is not None else None for i in range(len(vars_inf))}
            for row in res_inf[:8]
        ]
        report["results"][qname] = {
            "explicit_rows": len(res_exp),
            "inferred_rows": len(res_inf),
            "inference_delta": len(res_inf) - len(res_exp),
            "sample_rows": sample_rows,
        }

    OUT_JSON.write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


if __name__ == "__main__":
    rep = run_suite()
    print(f"Verified {rep['query_count']} queries (explicit={rep['explicit_triples']}, materialized={rep['inferred_triples']}):")
    for qname, info in rep["results"].items():
        delta = info["inference_delta"]
        sign = f"+{delta}" if delta > 0 else str(delta)
        print(f"  {qname:30s}  explicit={info['explicit_rows']:3d}  inferred={info['inferred_rows']:3d}  (delta {sign})")
