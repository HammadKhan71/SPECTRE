# -*- coding: utf-8 -*-
"""Run the complete Option D Hybrid Reasoning pipeline: Symbolic -> Embeddings Benchmark -> Hybrid Predictions."""

from __future__ import annotations

import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from reasoning.symbolic import run_symbolic_reasoning
from reasoning.embeddings import run_embedding_benchmark
from reasoning.hybrid import run_hybrid_reasoning


def main() -> None:
    print("=" * 68)
    print("SPECTRE Option D — Hybrid Rule + Embedding Reasoning Pipeline")
    print("=" * 68)

    print("\n[1/3] Running Symbolic OWL2-RL Materialization & Parity Check...")
    sym = run_symbolic_reasoning(save_outputs=True)
    assert sym["owlrl_vs_construct_parity"]["exact_match"], "Symbolic parity check failed!"
    print(
        f"  OK: {sym['explicit_triples']} explicit -> +{sym['domain_inferred_object_triples']} domain inferred "
        f"(exact owlrl == SPARQL CONSTRUCT parity)."
    )

    print("\n[2/3] Running PyKEEN 5-Fold x 3-Seed Embedding Benchmark vs 3 Baselines...")
    emb = run_embedding_benchmark(n_folds=5, seeds=(42, 101, 2026), save_outputs=True)
    print(f"  OK: Best KGE model = {emb['best_kge_model']}")
    for method, info in emb["results"].items():
        m = info["metrics"]
        print(
            f"    {method:26s} MRR={m['mrr']['mean']:.4f}+/-{m['mrr']['std']:.4f}  "
            f"H@1={m['hits_at_1']['mean']:.4f}  H@3={m['hits_at_3']['mean']:.4f}  H@10={m['hits_at_10']['mean']:.4f}"
        )

    print("\n[3/3] Running Hybrid Ontology-Filtered + Deduped Link Prediction...")
    hyb = run_hybrid_reasoning(model_name=emb["best_kge_model"], save_outputs=True)
    print(f"  OK: {len(hyb['top_predictions_overall'])} top novel PREDICTED links saved.")
    print("=" * 68)


if __name__ == "__main__":
    main()
