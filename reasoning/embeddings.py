# -*- coding: utf-8 -*-
"""
SPECTRE Embedding Reasoning & Evaluation Layer (Option D — Component 2)
=======================================================================
Trains and evaluates Knowledge Graph Embedding models (TransE, ComplEx, RotatE)
using PyKEEN on the entity-entity subgraph ONLY (excluding literals, blank-node
owl:Axiom provenance, and FinancialMetric nodes).

Protocol:
  - Target evaluation relations: dependsOnSupplier, isCompetitorOf,
    isExposedToRisk, usesTechnology (edges held out from these 4 relations
    while preserving graph connectivity in training).
  - 5-fold stratified cross-validation across 3 random seeds (15 runs per model)
    so small-graph variance is transparently quantified as mean +/- std.
  - Filtered ranking metrics: MRR, Hits@1, Hits@3, Hits@10 (both head & tail
    prediction, filtering all known true triples across train+val+test).
  - Compared against 3 explicit baselines on the exact same folds:
      1. Random ranking baseline
      2. Degree / Popularity baseline (target entity frequency per relation)
      3. Common-Neighbours (CN) topological baseline
  - Honest reporting: no cherry-picking; small-graph statistical limitations
    are documented directly alongside metrics.
"""

from __future__ import annotations

import csv
import json
import math
import random
import warnings
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

import numpy as np
import torch
from pykeen.pipeline import pipeline
from pykeen.triples import TriplesFactory
from rdflib import Graph, Namespace, RDF, URIRef

warnings.filterwarnings("ignore")

REPO_ROOT = Path(__file__).resolve().parent.parent
KG_EXPLICIT_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
RESULTS_DIR = REPO_ROOT / "reasoning" / "results"
METRICS_JSON = RESULTS_DIR / "metrics_comparison.json"
METRICS_CSV = RESULTS_DIR / "metrics_comparison.csv"

SPECTRE = Namespace("http://spectre.kg/ontology#")

# Entity-entity object properties included in the embedding subgraph
# (explicitly excludes hasFinancialMetric, rdf:type, owl:Axiom, literals)
EMBEDDING_RELATIONS = {
    "dependsOnSupplier",
    "isCompetitorOf",
    "isExposedToRisk",
    "usesTechnology",
    "belongsToSector",
    "belongsToIndustry",
    "isSubsidiaryOf",
    "operatesIn",
    "regulatedBy",
    "riskAffectsSector",
    "riskAffectsRegion",
    "triggeredBy",
    "affectedByMarketEvent",
    "experiencedEvent",
    "hasExecutive",
    "industryBelongsToSector",
}

TARGET_RELATIONS = {
    "dependsOnSupplier",
    "isCompetitorOf",
    "isExposedToRisk",
    "usesTechnology",
}


def short_local(uri: URIRef) -> str:
    s = str(uri)
    if "#" in s:
        return s.split("#")[-1]
    return s.rstrip("/").split("/")[-1]


def short_entity(uri: URIRef) -> str:
    s = str(uri)
    for prefix, tag in [
        ("http://spectre.kg/company/", "co:"),
        ("http://spectre.kg/risk/", "risk:"),
        ("http://spectre.kg/sector/", "sector:"),
        ("http://spectre.kg/industry/", "industry:"),
        ("http://spectre.kg/technology/", "tech:"),
        ("http://spectre.kg/region/", "region:"),
        ("http://spectre.kg/event/", "event:"),
        ("http://spectre.kg/executive/", "exec:"),
        ("http://spectre.kg/regulator/", "reg:"),
        ("http://spectre.kg/stock/", "stock:"),
        ("http://spectre.kg/portfolio/", "portfolio:"),
    ]:
        if s.startswith(prefix):
            return tag + s[len(prefix):]
    return s


def extract_entity_subgraph(kg_path: Path = KG_EXPLICIT_PATH) -> tuple[list[tuple[str, str, str]], dict[str, str]]:
    """
    Extract pure entity-entity triples from explicit KG v1.1.
    Excludes literals, FinancialMetric nodes, Stock/Portfolio nodes (kept clean),
    and blank nodes. Returns (triples, entity_types).
    """
    g = Graph()
    g.parse(str(kg_path), format="turtle")

    # Identify FinancialMetric instances to explicitly exclude
    metric_nodes = set(g.subjects(RDF.type, SPECTRE.FinancialMetric))

    entity_types: dict[str, str] = {}
    type_priority = [
        "Company", "SupplyChainRisk", "GeopoliticalRisk", "LiquidityRisk", "CreditRisk",
        "FinancialRisk", "Sector", "Industry", "Technology", "GeographicRegion",
        "MarketEvent", "CorporateEvent", "CEO", "Executive", "RegulatoryBody",
    ]
    for cls_name in type_priority:
        cls_uri = SPECTRE[cls_name]
        for s in g.subjects(RDF.type, cls_uri):
            if isinstance(s, URIRef) and s not in metric_nodes:
                se = short_entity(s)
                if se not in entity_types:
                    entity_types[se] = cls_name

    triples: list[tuple[str, str, str]] = []
    seen = set()
    for s, p, o in g:
        if not (isinstance(s, URIRef) and isinstance(p, URIRef) and isinstance(o, URIRef)):
            continue
        if s in metric_nodes or o in metric_nodes:
            continue
        rel = short_local(p)
        if rel not in EMBEDDING_RELATIONS:
            continue
        h, t = short_entity(s), short_entity(o)
        if (h, rel, t) not in seen:
            seen.add((h, rel, t))
            triples.append((h, rel, t))

    triples.sort()
    return triples, entity_types


def build_stratified_folds(
    triples: list[tuple[str, str, str]],
    n_folds: int = 5,
    seed: int = 42,
) -> list[tuple[list[tuple[str, str, str]], list[tuple[str, str, str]]]]:
    """
    Build k folds holding out edges ONLY from TARGET_RELATIONS while ensuring
    every entity appearing in a test triple still appears in the training fold
    (preventing inductive OOV entities during transductive KGE evaluation).
    """
    rng = random.Random(seed)
    ent_counts = Counter()
    for h, _, t in triples:
        ent_counts[h] += 1
        ent_counts[t] += 1

    # Eligible target edges: removing them won't leave either endpoint with degree 0
    by_rel: dict[str, list[tuple[str, str, str]]] = defaultdict(list)
    non_target: list[tuple[str, str, str]] = []
    for tr in triples:
        h, r, t = tr
        if r in TARGET_RELATIONS:
            by_rel[r].append(tr)
        else:
            non_target.append(tr)

    fold_buckets: list[list[tuple[str, str, str]]] = [[] for _ in range(n_folds)]
    for rel, edges in sorted(by_rel.items()):
        shuffled = list(edges)
        rng.shuffle(shuffled)
        for idx, edge in enumerate(shuffled):
            fold_buckets[idx % n_folds].append(edge)

    folds: list[tuple[list[tuple[str, str, str]], list[tuple[str, str, str]]]] = []
    all_target = [e for edges in by_rel.values() for e in edges]
    for k in range(n_folds):
        cand_test = set(fold_buckets[k])
        train = list(non_target) + [e for e in all_target if e not in cand_test]
        train_ents = {e[0] for e in train} | {e[2] for e in train}
        train_rels = {e[1] for e in train}
        # Move any edge whose entity or relation isn't covered in train back to train
        final_test = []
        for e in sorted(cand_test):
            if e[0] in train_ents and e[2] in train_ents and e[1] in train_rels:
                final_test.append(e)
            else:
                train.append(e)
                train_ents.add(e[0])
                train_ents.add(e[2])
                train_rels.add(e[1])
        folds.append((train, final_test))
    return folds


def _filtered_ranks_from_scores(
    score_fn,
    test_triples: list[tuple[str, str, str]],
    all_true_set: set[tuple[str, str, str]],
    entities: list[str],
    seed: int = 42,
) -> dict[str, float]:
    """Compute realistic (average tie-breaking) filtered MRR and Hits@1/3/10 across head & tail."""
    ranks: list[float] = []
    for h, r, t in test_triples:
        # Tail prediction: score (h, r, c) for all c in entities
        tail_scores = score_fn(h, r, entities, mode="tail")
        true_score = tail_scores[t]
        better = 0
        equal = 0
        for c, sc in tail_scores.items():
            if c == t:
                continue
            if (h, r, c) in all_true_set:
                continue
            if sc > true_score:
                better += 1
            elif sc == true_score:
                equal += 1
        ranks.append(1.0 + better + 0.5 * equal)

        # Head prediction: score (c, r, t) for all c in entities
        head_scores = score_fn(t, r, entities, mode="head")
        true_score_h = head_scores[h]
        better_h = 0
        equal_h = 0
        for c, sc in head_scores.items():
            if c == h:
                continue
            if (c, r, t) in all_true_set:
                continue
            if sc > true_score_h:
                better_h += 1
            elif sc == true_score_h:
                equal_h += 1
        ranks.append(1.0 + better_h + 0.5 * equal_h)

    arr = np.array(ranks, dtype=float)
    return {
        "mrr": float(np.mean(1.0 / arr)),
        "hits_at_1": float(np.mean(arr <= 1.0)),
        "hits_at_3": float(np.mean(arr <= 3.0)),
        "hits_at_10": float(np.mean(arr <= 10.0)),
    }


def eval_baselines(
    train: list[tuple[str, str, str]],
    test: list[tuple[str, str, str]],
    all_true_set: set[tuple[str, str, str]],
    entities: list[str],
    seed: int,
) -> dict[str, dict[str, float]]:
    # 1. Random baseline
    rng = random.Random(seed)
    rand_cache: dict[tuple[str, str, str], dict[str, float]] = {}

    def random_score(anchor: str, rel: str, cands: list[str], mode: str) -> dict[str, float]:
        key = (anchor, rel, mode)
        if key not in rand_cache:
            rand_cache[key] = {c: rng.random() for c in cands}
        return rand_cache[key]

    # 2. Degree / Popularity baseline (relation-specific + global degree backoff)
    rel_tail_pop: dict[str, Counter] = defaultdict(Counter)
    rel_head_pop: dict[str, Counter] = defaultdict(Counter)
    global_deg = Counter()
    adj: dict[str, set[str]] = defaultdict(set)
    for h, r, t in train:
        rel_tail_pop[r][t] += 1
        rel_head_pop[r][h] += 1
        global_deg[h] += 1
        global_deg[t] += 1
        adj[h].add(t)
        adj[t].add(h)

    def popularity_score(anchor: str, rel: str, cands: list[str], mode: str) -> dict[str, float]:
        pop = rel_tail_pop[rel] if mode == "tail" else rel_head_pop[rel]
        return {c: pop[c] * 100.0 + global_deg[c] * 0.01 for c in cands}

    # 3. Common-Neighbours baseline (number of shared undirected 1-hop neighbors + Adamic-Adar tie-break)
    def cn_score(anchor: str, rel: str, cands: list[str], mode: str) -> dict[str, float]:
        nbrs_a = adj[anchor]
        scores = {}
        for c in cands:
            if c == anchor:
                scores[c] = -1.0
                continue
            shared = nbrs_a & adj[c]
            aa = sum(1.0 / math.log(max(len(adj[w]), 2)) for w in shared)
            scores[c] = float(len(shared)) + 0.01 * aa
        return scores

    return {
        "Baseline_Random": _filtered_ranks_from_scores(random_score, test, all_true_set, entities, seed),
        "Baseline_Popularity": _filtered_ranks_from_scores(popularity_score, test, all_true_set, entities, seed),
        "Baseline_CommonNeighbours": _filtered_ranks_from_scores(cn_score, test, all_true_set, entities, seed),
    }


def eval_pykeen_model(
    model_name: str,
    train: list[tuple[str, str, str]],
    test: list[tuple[str, str, str]],
    all_triples: list[tuple[str, str, str]],
    seed: int,
    embedding_dim: int = 32,
    num_epochs: int = 120,
) -> dict[str, float]:
    tf_all = TriplesFactory.from_labeled_triples(np.array(all_triples, dtype=str))
    tf_train = TriplesFactory.from_labeled_triples(
        np.array(train, dtype=str),
        entity_to_id=tf_all.entity_to_id,
        relation_to_id=tf_all.relation_to_id,
    )
    tf_test = TriplesFactory.from_labeled_triples(
        np.array(test, dtype=str),
        entity_to_id=tf_all.entity_to_id,
        relation_to_id=tf_all.relation_to_id,
    )

    # Set deterministic seed
    torch.manual_seed(seed)
    np.random.seed(seed)
    random.seed(seed)

    model_kwargs: dict[str, Any] = {"embedding_dim": embedding_dim}
    if model_name == "TransE":
        model_kwargs["scoring_fct_norm"] = 1

    res = pipeline(
        training=tf_train,
        testing=tf_test,
        model=model_name,
        model_kwargs=model_kwargs,
        optimizer="Adam",
        optimizer_kwargs={"lr": 0.01},
        loss="MarginRankingLoss" if model_name == "TransE" else "NSSALoss",
        training_kwargs={"num_epochs": num_epochs, "batch_size": 32, "use_tqdm": False},
        evaluator_kwargs={"filtered": True},
        evaluation_kwargs={"use_tqdm": False, "additional_filter_triples": [tf_train.mapped_triples]},
        random_seed=seed,
        device="cpu",
    )
    metrics = res.metric_results.to_dict()["both"]["realistic"]
    return {
        "mrr": float(metrics["inverse_harmonic_mean_rank"]),
        "hits_at_1": float(metrics["hits_at_1"]),
        "hits_at_3": float(metrics["hits_at_3"]),
        "hits_at_10": float(metrics["hits_at_10"]),
    }


def aggregate_runs(runs: list[dict[str, float]]) -> dict[str, dict[str, float]]:
    out = {}
    for metric in ("mrr", "hits_at_1", "hits_at_3", "hits_at_10"):
        vals = [r[metric] for r in runs]
        out[metric] = {
            "mean": round(float(np.mean(vals)), 4),
            "std": round(float(np.std(vals, ddof=1)) if len(vals) > 1 else 0.0, 4),
        }
    return out


def run_embedding_benchmark(
    n_folds: int = 5,
    seeds: tuple[int, ...] = (42, 101, 2026),
    embedding_dim: int = 32,
    num_epochs: int = 120,
    save_outputs: bool = True,
) -> dict[str, Any]:
    triples, entity_types = extract_entity_subgraph()
    entities = sorted({h for h, _, _ in triples} | {t for _, _, t in triples})
    all_true_set = set(triples)
    rel_counts = Counter(r for _, r, _ in triples)
    target_edge_count = sum(rel_counts[r] for r in TARGET_RELATIONS)

    models = ["TransE", "ComplEx", "RotatE"]
    per_method_runs: dict[str, list[dict[str, float]]] = defaultdict(list)

    print(
        f"[Embeddings] Entity-entity subgraph: {len(entities)} entities, "
        f"{len(rel_counts)} relations, {len(triples)} triples "
        f"({target_edge_count} target edges across {sorted(TARGET_RELATIONS)})."
    )

    for seed in seeds:
        folds = build_stratified_folds(triples, n_folds=n_folds, seed=seed)
        for fold_idx, (train_fold, test_fold) in enumerate(folds):
            if not test_fold:
                continue
            b_res = eval_baselines(train_fold, test_fold, all_true_set, entities, seed + fold_idx)
            for b_name, b_metrics in b_res.items():
                per_method_runs[b_name].append(b_metrics)

            for m_name in models:
                m_metrics = eval_pykeen_model(
                    m_name,
                    train_fold,
                    test_fold,
                    triples,
                    seed=seed * 10 + fold_idx,
                    embedding_dim=embedding_dim,
                    num_epochs=num_epochs,
                )
                per_method_runs[m_name].append(m_metrics)
        print(f"  Completed seed={seed} ({n_folds} folds x {len(models)} KGE models + 3 baselines)")

    summary_table: dict[str, Any] = {}
    for method in [
        "Baseline_Random",
        "Baseline_Popularity",
        "Baseline_CommonNeighbours",
        "TransE",
        "ComplEx",
        "RotatE",
    ]:
        summary_table[method] = {
            "num_eval_folds": len(per_method_runs[method]),
            "metrics": aggregate_runs(per_method_runs[method]),
        }

    # Select best KGE model by mean filtered MRR
    best_kge = max(models, key=lambda m: summary_table[m]["metrics"]["mrr"]["mean"])

    payload = {
        "subgraph_stats": {
            "num_entities": len(entities),
            "num_relations": len(rel_counts),
            "num_triples": len(triples),
            "target_relations": sorted(TARGET_RELATIONS),
            "target_edge_count": target_edge_count,
            "excluded": ["rdfs:Literal values", "spectre:FinancialMetric nodes", "owl:Axiom blank nodes"],
            "counts_by_relation": dict(sorted(rel_counts.items())),
        },
        "protocol": {
            "cv_folds": n_folds,
            "seeds": list(seeds),
            "total_evaluations_per_method": n_folds * len(seeds),
            "ranking_mode": "filtered (head + tail, realistic tie-breaking)",
            "embedding_dim": embedding_dim,
            "num_epochs": num_epochs,
            "device": "cpu",
        },
        "best_kge_model": best_kge,
        "results": summary_table,
        "small_data_caveat": (
            f"The entity-entity subgraph has only {len(entities)} entities and {len(triples)} triples "
            f"({target_edge_count} edges across the 4 target relations). In this small-data regime, "
            "embedding rankings exhibit high fold-to-fold variance and can be rivaled by simple "
            "structural baselines (Popularity / Common Neighbours). Therefore, SPECTRE never treats "
            "embedding outputs as confirmed facts; they are ontology-type-filtered, deduplicated "
            "against symbolic OWL2-RL inferences, and surfaced strictly as scored PREDICTED hypotheses."
        ),
    }

    if save_outputs:
        RESULTS_DIR.mkdir(parents=True, exist_ok=True)
        METRICS_JSON.write_text(json.dumps(payload, indent=2), encoding="utf-8")
        with METRICS_CSV.open("w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow([
                "method", "n_evals",
                "mrr_mean", "mrr_std",
                "hits1_mean", "hits1_std",
                "hits3_mean", "hits3_std",
                "hits10_mean", "hits10_std",
            ])
            for method, info in summary_table.items():
                m = info["metrics"]
                writer.writerow([
                    method, info["num_eval_folds"],
                    m["mrr"]["mean"], m["mrr"]["std"],
                    m["hits_at_1"]["mean"], m["hits_at_1"]["std"],
                    m["hits_at_3"]["mean"], m["hits_at_3"]["std"],
                    m["hits_at_10"]["mean"], m["hits_at_10"]["std"],
                ])

    return payload


if __name__ == "__main__":
    res = run_embedding_benchmark()
    print("\n=== Benchmark Summary (Filtered MRR & Hits@K, Mean +/- Std) ===")
    for method, info in res["results"].items():
        m = info["metrics"]
        print(
            f"  {method:26s}  MRR={m['mrr']['mean']:.4f}+/-{m['mrr']['std']:.4f}  "
            f"H@1={m['hits_at_1']['mean']:.4f}  H@3={m['hits_at_3']['mean']:.4f}  H@10={m['hits_at_10']['mean']:.4f}"
        )
    print(f"Best KGE model by MRR: {res['best_kge_model']}")
