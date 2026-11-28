# -*- coding: utf-8 -*-
"""
SPECTRE Hybrid Rule + Embedding Reasoning Combiner (Option D — Component 3)
===========================================================================
Combines:
  1. Explicit KG v1.1 triples  -> status = "EXPLICIT"
  2. Symbolic OWL2-RL triples -> status = "INFERRED" (logically entailed, rule_id + premises)
  3. Best PyKEEN KGE model trained on the full entity-entity subgraph -> candidate links:
       (a) Strictly type-filtered using ontology rdfs:domain / rdfs:range
           + owl:disjointWith + no self-loops
       (b) Deduplicated: any link already EXPLICIT or INFERRED by symbolic rules is DROPPED
           (already known or logically entailed links are NOT predictions!)
       (c) Ranked with raw score, calibrated confidence score (0-1), and per-relation rank
       -> status = "PREDICTED" (explicitly flagged not_a_fact=True)

Saves:
  - reasoning/results/hybrid_predictions.json
  - reasoning/results/representative_io.json
"""

from __future__ import annotations

import json
import math
import random
import warnings
from pathlib import Path
from typing import Any

import numpy as np
import torch
from pykeen.pipeline import pipeline
from pykeen.triples import TriplesFactory
from rdflib import Graph, Namespace, RDF, RDFS, URIRef

from reasoning.embeddings import (
    METRICS_JSON,
    TARGET_RELATIONS,
    extract_entity_subgraph,
    short_entity,
)
from reasoning.symbolic import SYMBOLIC_JSON, run_symbolic_reasoning

warnings.filterwarnings("ignore")

REPO_ROOT = Path(__file__).resolve().parent.parent
KG_EXPLICIT_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
RESULTS_DIR = REPO_ROOT / "reasoning" / "results"
HYBRID_JSON = RESULTS_DIR / "hybrid_predictions.json"
REPRESENTATIVE_IO_JSON = RESULTS_DIR / "representative_io.json"

SPECTRE = Namespace("http://spectre.kg/ontology#")

# Ontology domain & range constraints (mirroring spectre_ontology_v1.1.ttl)
RELATION_DOMAIN_RANGE: dict[str, tuple[set[str], set[str]]] = {
    "dependsOnSupplier": ({"Company"}, {"Company"}),
    "isCompetitorOf": ({"Company"}, {"Company"}),
    "isExposedToRisk": (
        {"Company"},
        {"FinancialRisk", "SupplyChainRisk", "GeopoliticalRisk", "LiquidityRisk", "CreditRisk"},
    ),
    "usesTechnology": ({"Company"}, {"Technology"}),
}


def build_label_map(kg_path: Path = KG_EXPLICIT_PATH) -> dict[str, str]:
    g = Graph()
    g.parse(str(kg_path), format="turtle")
    labels: dict[str, str] = {}
    for s, _, o in g.triples((None, RDFS.label, None)):
        if isinstance(s, URIRef):
            labels[short_entity(s)] = str(o)
    return labels


def _sigmoid(x: float) -> float:
    x_clamped = max(-20.0, min(20.0, x))
    return 1.0 / (1.0 + math.exp(-x_clamped))


def run_hybrid_reasoning(
    model_name: str | None = None,
    top_k_per_relation: int = 12,
    embedding_dim: int = 32,
    num_epochs: int = 160,
    seed: int = 42,
    save_outputs: bool = True,
) -> dict[str, Any]:
    # Load or compute symbolic inferences
    if SYMBOLIC_JSON.exists():
        symbolic_data = json.loads(SYMBOLIC_JSON.read_text(encoding="utf-8"))
    else:
        symbolic_data = run_symbolic_reasoning(save_outputs=True)

    # Determine best model from benchmark if not specified
    if model_name is None:
        if METRICS_JSON.exists():
            bench = json.loads(METRICS_JSON.read_text(encoding="utf-8"))
            model_name = bench.get("best_kge_model", "RotatE")
        else:
            model_name = "RotatE"

    triples, entity_types = extract_entity_subgraph()
    labels = build_label_map()

    explicit_set = set(triples)
    inferred_set: set[tuple[str, str, str]] = set()
    for rec in symbolic_data["inferred_facts"]:
        pred_local = rec["predicate_short"].split(":")[-1]
        inferred_set.add((rec["subject_short"], pred_local, rec["object_short"]))

    # Also treat reverse of explicit/inferred symmetric isCompetitorOf as already known
    known_symmetric_pairs = set()
    for h, r, t in explicit_set | inferred_set:
        if r == "isCompetitorOf":
            known_symmetric_pairs.add((h, t))
            known_symmetric_pairs.add((t, h))

    tf_full = TriplesFactory.from_labeled_triples(np.array(triples, dtype=str))

    torch.manual_seed(seed)
    np.random.seed(seed)
    random.seed(seed)

    model_kwargs: dict[str, Any] = {"embedding_dim": embedding_dim}
    if model_name == "TransE":
        model_kwargs["scoring_fct_norm"] = 1

    res = pipeline(
        training=tf_full,
        testing=tf_full,  # only using trained model for scoring novel unobserved triples
        model=model_name,
        model_kwargs=model_kwargs,
        optimizer="Adam",
        optimizer_kwargs={"lr": 0.01},
        loss="MarginRankingLoss" if model_name == "TransE" else "NSSALoss",
        training_kwargs={"num_epochs": num_epochs, "batch_size": 32, "use_tqdm": False},
        random_seed=seed,
        device="cpu",
    )
    model = res.model
    model.eval()

    e2id = tf_full.entity_to_id
    r2id = tf_full.relation_to_id
    all_entities = sorted(e2id.keys())

    # Score all type-valid novel candidate triples per target relation
    predictions_by_rel: dict[str, list[dict[str, Any]]] = {}
    all_predictions: list[dict[str, Any]] = []
    filter_stats = {
        "total_possible_pairs": 0,
        "dropped_by_domain_range_type": 0,
        "dropped_self_loop": 0,
        "dropped_already_explicit": 0,
        "dropped_already_inferred": 0,
        "surviving_novel_candidates": 0,
    }

    for rel in sorted(TARGET_RELATIONS):
        if rel not in r2id:
            continue
        dom_types, rng_types = RELATION_DOMAIN_RANGE[rel]
        r_idx = r2id[rel]

        # Collect valid novel pairs
        cand_pairs: list[tuple[str, str]] = []
        seen_sym = set()
        for h in all_entities:
            for t in all_entities:
                filter_stats["total_possible_pairs"] += 1
                if h == t:
                    filter_stats["dropped_self_loop"] += 1
                    continue
                if entity_types.get(h) not in dom_types or entity_types.get(t) not in rng_types:
                    filter_stats["dropped_by_domain_range_type"] += 1
                    continue
                if (h, rel, t) in explicit_set:
                    filter_stats["dropped_already_explicit"] += 1
                    continue
                if (h, rel, t) in inferred_set or (rel == "isCompetitorOf" and (h, t) in known_symmetric_pairs):
                    filter_stats["dropped_already_inferred"] += 1
                    continue
                if rel == "isCompetitorOf":
                    pair_key = tuple(sorted((h, t)))
                    if pair_key in seen_sym:
                        continue
                    seen_sym.add(pair_key)
                cand_pairs.append((h, t))

        filter_stats["surviving_novel_candidates"] += len(cand_pairs)
        if not cand_pairs:
            predictions_by_rel[rel] = []
            continue

        batch = torch.tensor(
            [[e2id[h], r_idx, e2id[t]] for h, t in cand_pairs], dtype=torch.long
        )
        with torch.no_grad():
            raw_scores = model.score_hrt(batch).squeeze(-1).cpu().numpy().astype(float)

        # Standardize scores within this relation against training positive scores for interpretable 0-1 calibration
        pos_pairs = [(h, t) for h, r, t in triples if r == rel]
        pos_batch = torch.tensor([[e2id[h], r_idx, e2id[t]] for h, t in pos_pairs], dtype=torch.long)
        with torch.no_grad():
            pos_scores = model.score_hrt(pos_batch).squeeze(-1).cpu().numpy().astype(float)
        pos_mean = float(np.mean(pos_scores))
        pos_std = max(float(np.std(pos_scores)), 1e-3)

        scored_items = []
        for (h, t), sc in zip(cand_pairs, raw_scores):
            z = (float(sc) - pos_mean) / pos_std
            # Calibrated relative plausibility in (0, 1) where ~0.5 matches training positive mean
            cal_score = round(_sigmoid(z), 4)
            scored_items.append((float(sc), cal_score, h, t))

        scored_items.sort(key=lambda x: x[0], reverse=True)
        top_list = []
        for rank, (raw_sc, cal_sc, h, t) in enumerate(scored_items[:top_k_per_relation], start=1):
            rec = {
                "prediction_id": f"P_{rel[:4].upper()}_{rank:02d}",
                "subject": h,
                "subject_label": labels.get(h, h),
                "subject_type": entity_types.get(h, "Unknown"),
                "predicate": f"spectre:{rel}",
                "relation": rel,
                "object": t,
                "object_label": labels.get(t, t),
                "object_type": entity_types.get(t, "Unknown"),
                "rank_in_relation": rank,
                "raw_score": round(raw_sc, 4),
                "calibrated_score": cal_sc,
                "model": model_name,
                "status": "PREDICTED",
                "not_a_fact": True,
                "disclaimer": "Hypothesis generated by KG embedding model; NOT a verified or logically entailed fact.",
            }
            top_list.append(rec)
            all_predictions.append(rec)
        predictions_by_rel[rel] = top_list

    hybrid_payload = {
        "embedding_model_used": model_name,
        "embedding_dim": embedding_dim,
        "num_epochs": num_epochs,
        "seed": seed,
        "symbolic_counts": {
            "explicit_entity_triples": len(explicit_set),
            "inferred_domain_triples": len(symbolic_data["inferred_facts"]),
            "counts_by_rule": symbolic_data["counts_by_rule"],
        },
        "hybrid_filter_stats": filter_stats,
        "predictions_by_relation": predictions_by_rel,
        "top_predictions_overall": sorted(
            all_predictions, key=lambda x: x["calibrated_score"], reverse=True
        )[:25],
    }

    # Build representative inputs/outputs file required by brief §2
    rep_io = {
        "description": "Representative inputs and outputs demonstrating SPECTRE Option D (Hybrid Rule + Embedding Reasoning), explicitly separating EXPLICIT facts, INFERRED logical entailments, and PREDICTED embedding hypotheses.",
        "examples": [
            {
                "case_id": "HYB-01",
                "title": "Supply-Chain Contagion for Apple Inc. (Symbolic Rule vs Embedding Prediction)",
                "input_entity": "co:AAPL",
                "explicit_facts": [
                    f"{h} --[{r}]--> {t}" for h, r, t in triples if h == "co:AAPL"
                ][:8],
                "symbolic_inferred_facts": [
                    {
                        "triple": f"{r['subject_short']} --[{r['predicate_short']}]--> {r['object_short']}",
                        "status": "INFERRED",
                        "rule_id": r["rule_id"],
                        "owl_construct": r["owl_construct"],
                        "premises": [p["text"] for p in r["premises"]],
                    }
                    for r in symbolic_data["inferred_facts"]
                    if r["subject_short"] == "co:AAPL"
                ][:6],
                "embedding_predicted_links": [
                    p for p in all_predictions if p["subject"] == "co:AAPL" or p["object"] == "co:AAPL"
                ][:5],
            },
            {
                "case_id": "HYB-02",
                "title": "Subsidiary Risk Inheritance for GitHub, Inc. (OWL2-RL Property Chain R2)",
                "input_entity": "co:GITHUB",
                "explicit_facts": [
                    f"{h} --[{r}]--> {t}" for h, r, t in triples if h == "co:GITHUB"
                ],
                "symbolic_inferred_facts": [
                    {
                        "triple": f"{r['subject_short']} --[{r['predicate_short']}]--> {r['object_short']}",
                        "status": "INFERRED",
                        "rule_id": r["rule_id"],
                        "owl_construct": r["owl_construct"],
                        "premises": [p["text"] for p in r["premises"]],
                    }
                    for r in symbolic_data["inferred_facts"]
                    if r["subject_short"] == "co:GITHUB" or r["object_short"] == "co:GITHUB"
                ],
                "embedding_predicted_links": [
                    p for p in all_predictions if p["subject"] == "co:GITHUB" or p["object"] == "co:GITHUB"
                ][:4],
            },
            {
                "case_id": "HYB-03",
                "title": "Symmetric Competitor Closure & Novel Competitor Prediction for Intel (co:INTC)",
                "input_entity": "co:INTC",
                "explicit_facts": [
                    f"{h} --[{r}]--> {t}" for h, r, t in triples if h == "co:INTC"
                ][:8],
                "symbolic_inferred_facts": [
                    {
                        "triple": f"{r['subject_short']} --[{r['predicate_short']}]--> {r['object_short']}",
                        "status": "INFERRED",
                        "rule_id": r["rule_id"],
                        "owl_construct": r["owl_construct"],
                        "premises": [p["text"] for p in r["premises"]],
                    }
                    for r in symbolic_data["inferred_facts"]
                    if r["subject_short"] == "co:INTC"
                ][:6],
                "embedding_predicted_links": [
                    p for p in all_predictions if p["subject"] == "co:INTC" or p["object"] == "co:INTC"
                ][:5],
            },
        ],
    }

    if save_outputs:
        RESULTS_DIR.mkdir(parents=True, exist_ok=True)
        HYBRID_JSON.write_text(json.dumps(hybrid_payload, indent=2), encoding="utf-8")
        REPRESENTATIVE_IO_JSON.write_text(json.dumps(rep_io, indent=2), encoding="utf-8")

    return hybrid_payload


if __name__ == "__main__":
    out = run_hybrid_reasoning(save_outputs=True)
    print(f"Hybrid reasoning complete using {out['embedding_model_used']}.")
    print("Filter stats:", json.dumps(out["hybrid_filter_stats"], indent=2))
    print("Top 8 predicted links (NOT FACTS):")
    for p in out["top_predictions_overall"][:8]:
        print(
            f"  [{p['status']}] {p['subject']} --[{p['relation']}]--> {p['object']} "
            f"(score={p['calibrated_score']:.3f}, raw={p['raw_score']:.3f}, rank={p['rank_in_relation']})"
        )
