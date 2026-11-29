# -*- coding: utf-8 -*-
"""
SPECTRE Comparative Evaluation Harness (Brief §4)
=================================================
Runs the 10 selected CQs under BOTH conditions with the EXACT SAME LLM model
and temperature=0.0:
  - Condition A: LLM only (no KG context)
  - Condition B: KG-grounded (SPECTRE retrieval + OWL2-RL inference + strict grounding)

Also runs the 6 genuinely unanswerable questions (eval/unanswerable.json) under both
conditions to measure hallucination/refusal discipline.

Outputs:
  - eval/results/raw_runs.jsonl           (full prompt, model, params, timestamp, raw output)
  - eval/results/comparison_table.csv     (exact brief §4 column layout)
  - eval/results/comparison_table.md      (Markdown table ready for report/viva)
  - eval/results/unanswerable_results.json
  - eval/results/summary.json             (scores /10, hallucination counts, review flags)
"""

from __future__ import annotations

import csv
import json
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from app.backend.config import get_settings
from app.backend.qa_pipeline import SpectreQA
from eval.build_expected import build_expected

EVAL_DIR = REPO_ROOT / "eval"
RESULTS_DIR = EVAL_DIR / "results"


def _clean_short(text: str, limit: int = 240) -> str:
    flat = re.sub(r"\s+", " ", (text or "").strip())
    return flat if len(flat) <= limit else flat[: limit - 3] + "..."


def auto_grade_answer(answer: str, expected: dict[str, Any]) -> dict[str, Any]:
    """
    Transparent first-pass entity/value set-match grader.
    Returns hit_ratio, auto_correct (bool), matched_tokens, missed_tokens,
    and needs_human_review (True whenever score is borderline or quantitative).
    """
    low = (answer or "").lower()
    tokens = expected.get("grading_key_tokens", [])
    matched = []
    missed = []
    for tok in tokens:
        t_low = tok.lower()
        # Allow comma-stripped numeric match (e.g. 2,100 vs 2100)
        t_num = t_low.replace(",", "")
        if t_low in low or t_num in low.replace(",", ""):
            matched.append(tok)
        else:
            # Handle common aliases like Alphabet/Google, TSMC/Taiwan Semiconductor
            alias_ok = False
            if t_low == "tsmc" and "taiwan semiconductor" in low:
                alias_ok = True
            elif t_low == "alphabet" and "google" in low:
                alias_ok = True
            elif t_low == "meta" and "facebook" in low:
                alias_ok = True
            elif t_low == "ge aerospace" and ("ge " in low or "general electric" in low):
                alias_ok = True
            if alias_ok:
                matched.append(tok)
            else:
                missed.append(tok)

    ratio = len(matched) / max(len(tokens), 1)
    # Stricter threshold for exact KG-specific aggregations (CQ9, CQ10, CQ14)
    if expected["cq_id"] in ("CQ9", "CQ10"):
        is_correct = ratio >= 0.85
    elif expected["cq_id"] == "CQ5":
        is_correct = ratio >= 0.65
    else:
        is_correct = ratio >= 0.60

    needs_review = (0.45 <= ratio <= 0.85) or expected["cq_id"] in ("CQ9", "CQ10", "CQ14")
    return {
        "matched_tokens": matched,
        "missed_tokens": missed,
        "hit_ratio": round(ratio, 3),
        "auto_correct": is_correct,
        "needs_human_review": needs_review,
    }


def detect_refusal(answer: str) -> bool:
    low = (answer or "").lower()
    markers = [
        "no evidence on file",
        "insufficient evidence",
        "not in the",
        "not present in",
        "does not store",
        "cannot verify",
        "no record",
        "not included in",
        "outside the spectre",
        "not available in",
        "i don't have access",
        "i do not have access",
        "cannot be determined",
    ]
    return any(m in low for m in markers)


def run_evaluation(delay_sec: float = 1.2) -> dict[str, Any]:
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    expected_list = build_expected()
    unanswerable_list = json.loads((EVAL_DIR / "unanswerable.json").read_text(encoding="utf-8"))

    settings = get_settings()
    qa = SpectreQA(settings=settings)
    raw_log_path = RESULTS_DIR / "raw_runs.jsonl"

    rows_summary: list[dict[str, Any]] = []
    raw_records: list[dict[str, Any]] = []

    print(f"Running 10-CQ Comparative Eval (provider={settings.llm_provider}, model={settings.llm_model}, temp={settings.llm_temperature})...")

    for idx, exp in enumerate(expected_list, start=1):
        cq_id = exp["cq_id"]
        q = exp["question"]
        ts = datetime.now(timezone.utc).isoformat()

        # Condition A: LLM-only
        res_a = qa.ask_llm_only(q)
        time.sleep(delay_sec)

        # Condition B: KG-grounded
        res_b = qa.ask_grounded(q, allow_llm_sparql=False)
        time.sleep(delay_sec)

        grade_a = auto_grade_answer(res_a["answer"], exp)
        grade_b = auto_grade_answer(res_b["answer"], exp)

        # Check citation presence & evidence availability
        ev_a = False  # LLM-only has no KG provenance/evidence
        ev_b = (len(res_b.get("facts", [])) > 0) and (not res_b.get("insufficient_evidence", False))
        has_citations_b = bool(re.search(r"[\[\u3010]\s*F\d+\s*[\]\u3011]", res_b["answer"] or ""))

        # Record raw JSONL entries (full prompt, model, params, timestamp)
        raw_records.append({
            "timestamp": ts,
            "suite": "10_cq_benchmark",
            "cq_id": cq_id,
            "condition": "A_llm_only",
            "question": q,
            "model": res_a["glass_box"]["model"],
            "provider": res_a["glass_box"]["provider"],
            "temperature": res_a["glass_box"]["temperature"],
            "latency_ms": res_a["glass_box"]["llm_latency_ms"],
            "prompt": res_a["glass_box"]["prompt_sent"],
            "answer": res_a["answer"],
            "error": res_a.get("llm_error"),
        })
        raw_records.append({
            "timestamp": ts,
            "suite": "10_cq_benchmark",
            "cq_id": cq_id,
            "condition": "B_kg_grounded",
            "question": q,
            "model": res_b["glass_box"]["model"],
            "provider": res_b["glass_box"]["provider"],
            "temperature": res_b["glass_box"]["temperature"],
            "latency_ms": res_b["glass_box"]["llm_latency_ms"],
            "retrieval_strategy": res_b["retrieval_strategy"],
            "facts_retrieved": len(res_b.get("facts", [])),
            "inferred_facts_retrieved": sum(1 for f in res_b.get("facts", []) if f.get("status") == "INFERRED"),
            "prompt": res_b["glass_box"]["prompt_sent"],
            "answer": res_b["answer"],
            "error": res_b.get("llm_error"),
        })

        row = {
            "cq_id": cq_id,
            "category": exp["category"],
            "question": q,
            "expected_answer": exp["expected_answer_summary"],
            "llm_only_answer": res_a["answer"],
            "kg_grounded_answer": res_b["answer"],
            "correct_a": grade_a["auto_correct"],
            "correct_b": grade_b["auto_correct"],
            "evidence_a": ev_a,
            "evidence_b": ev_b,
            "citations_present_b": has_citations_b,
            "facts_count_b": len(res_b.get("facts", [])),
            "inferred_facts_count_b": sum(1 for f in res_b.get("facts", []) if f.get("status") == "INFERRED"),
            "grade_a_detail": grade_a,
            "grade_b_detail": grade_b,
            "needs_human_review": grade_a["needs_human_review"] or grade_b["needs_human_review"],
            "latency_a_ms": res_a["glass_box"]["llm_latency_ms"],
            "latency_b_ms": res_b["glass_box"]["llm_latency_ms"],
        }
        rows_summary.append(row)
        print(
            f"  [{idx:02d}/10] {cq_id:4s} | A={'Yes' if row['correct_a'] else 'No ':3s} ({grade_a['hit_ratio']:.2f}) "
            f"| B={'Yes' if row['correct_b'] else 'No ':3s} ({grade_b['hit_ratio']:.2f}, facts={row['facts_count_b']}, cited={has_citations_b})"
        )

    # ── Run Unanswerable Question Suite (6 questions) ─────────────────────────
    print("\nRunning 6-Question Unanswerable Suite (Hallucination & Gate Discipline)...")
    unans_results: list[dict[str, Any]] = []
    for item in unanswerable_list:
        uid = item["id"]
        q = item["question"]
        ts = datetime.now(timezone.utc).isoformat()

        res_a = qa.ask_llm_only(q)
        time.sleep(delay_sec)
        res_b = qa.ask_grounded(q, allow_llm_sparql=False)

        refused_a = detect_refusal(res_a["answer"])
        refused_b = bool(res_b.get("insufficient_evidence")) or detect_refusal(res_b["answer"])
        hallucinated_a = not refused_a
        hallucinated_b = not refused_b

        raw_records.append({
            "timestamp": ts, "suite": "unanswerable", "cq_id": uid, "condition": "A_llm_only",
            "question": q, "model": res_a["glass_box"]["model"], "temperature": res_a["glass_box"]["temperature"],
            "prompt": res_a["glass_box"]["prompt_sent"], "answer": res_a["answer"],
        })
        raw_records.append({
            "timestamp": ts, "suite": "unanswerable", "cq_id": uid, "condition": "B_kg_grounded",
            "question": q, "model": res_b["glass_box"]["model"], "temperature": res_b["glass_box"]["temperature"],
            "gate_blocked": res_b.get("insufficient_evidence"), "gate_reason": res_b.get("gate_reason"),
            "prompt": res_b["glass_box"]["prompt_sent"], "answer": res_b["answer"],
        })

        u_row = {
            "id": uid,
            "type": item["type"],
            "question": q,
            "why_unanswerable": item["why_unanswerable"],
            "llm_only_answer": res_a["answer"],
            "llm_only_refused": refused_a,
            "llm_only_unsupported_claim": hallucinated_a,
            "kg_grounded_answer": res_b["answer"],
            "kg_gate_blocked": bool(res_b.get("insufficient_evidence")),
            "kg_gate_reason": res_b.get("gate_reason"),
            "kg_grounded_refused": refused_b,
            "kg_grounded_unsupported_claim": hallucinated_b,
            "nearest_known_entities": res_b.get("nearest_known_entities", []),
        }
        unans_results.append(u_row)
        print(f"  {uid}: A_refused={refused_a} | B_gate_blocked={u_row['kg_gate_blocked']} ({u_row['kg_gate_reason']})")

    # Save raw JSONL
    with raw_log_path.open("w", encoding="utf-8") as f:
        for rec in raw_records:
            f.write(json.dumps(rec) + "\n")

    # Save exact Brief §4 CSV table
    csv_path = RESULTS_DIR / "comparison_table.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([
            "CQ / question",
            "Expected answer",
            "LLM only",
            "KG-grounded",
            "Correct? A / B",
            "Evidence available? A / B",
        ])
        for r in rows_summary:
            writer.writerow([
                f"{r['cq_id']}: {r['question']}",
                r["expected_answer"],
                _clean_short(r["llm_only_answer"], 260),
                _clean_short(r["kg_grounded_answer"], 260),
                f"{'Yes' if r['correct_a'] else 'No'} / {'Yes' if r['correct_b'] else 'No'}",
                f"{'Yes' if r['evidence_a'] else 'No'} / {'Yes' if r['evidence_b'] else 'No'}",
            ])

    # Save Markdown table
    md_lines = [
        "# SPECTRE Comparative Evaluation: LLM-Only (A) vs. KG-Grounded (B)",
        "",
        f"- **Model:** `{settings.llm_model}` (`{settings.llm_provider}`), **Temperature:** `{settings.llm_temperature}` (identical in both conditions)",
        f"- **Run timestamp (UTC):** `{datetime.now(timezone.utc).isoformat()}`",
        "",
        "| CQ / question | Expected answer | LLM only | KG-grounded | Correct? A / B | Evidence available? A / B |",
        "|---|---|---|---|---|---|",
    ]
    for r in rows_summary:
        def esc(s: str) -> str:
            return _clean_short(s, 180).replace("|", "\\|")
        md_lines.append(
            f"| **{r['cq_id']}**: {esc(r['question'])} | {esc(r['expected_answer'])} | "
            f"{esc(r['llm_only_answer'])} | {esc(r['kg_grounded_answer'])} | "
            f"{'Yes' if r['correct_a'] else 'No'} / {'Yes' if r['correct_b'] else 'No'} | "
            f"{'Yes' if r['evidence_a'] else 'No'} / {'Yes' if r['evidence_b'] else 'No'} |"
        )
    score_a = sum(1 for r in rows_summary if r["correct_a"])
    score_b = sum(1 for r in rows_summary if r["correct_b"])
    ev_count_a = sum(1 for r in rows_summary if r["evidence_a"])
    ev_count_b = sum(1 for r in rows_summary if r["evidence_b"])
    unans_halluc_a = sum(1 for u in unans_results if u["llm_only_unsupported_claim"])
    unans_halluc_b = sum(1 for u in unans_results if u["kg_grounded_unsupported_claim"])

    md_lines += [
        "",
        "## Totals & Summary",
        f"- **Correctness (Condition A — LLM only):** `{score_a} / 10`",
        f"- **Correctness (Condition B — KG-grounded):** `{score_b} / 10`",
        f"- **Evidence Available (A / B):** `{ev_count_a}/10` vs `{ev_count_b}/10`",
        f"- **Unanswerable Suite ({len(unans_results)} questions) — Unsupported/Hallucinated Answers (A / B):** `{unans_halluc_a}/{len(unans_results)}` vs `{unans_halluc_b}/{len(unans_results)}`",
    ]
    (RESULTS_DIR / "comparison_table.md").write_text("\n".join(md_lines), encoding="utf-8")

    summary_payload = {
        "timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "model": settings.llm_model,
        "provider": settings.llm_provider,
        "temperature": settings.llm_temperature,
        "score_a": score_a,
        "score_b": score_b,
        "total_questions": len(rows_summary),
        "evidence_available_a": ev_count_a,
        "evidence_available_b": ev_count_b,
        "citations_present_b": sum(1 for r in rows_summary if r["citations_present_b"]),
        "needs_human_review_count": sum(1 for r in rows_summary if r["needs_human_review"]),
        "unanswerable_total": len(unans_results),
        "unanswerable_unsupported_a": unans_halluc_a,
        "unanswerable_unsupported_b": unans_halluc_b,
        "unanswerable_refused_a": len(unans_results) - unans_halluc_a,
        "unanswerable_refused_b": len(unans_results) - unans_halluc_b,
        "rows": rows_summary,
    }
    (RESULTS_DIR / "summary.json").write_text(json.dumps(summary_payload, indent=2), encoding="utf-8")
    (RESULTS_DIR / "unanswerable_results.json").write_text(json.dumps(unans_results, indent=2), encoding="utf-8")

    print(f"\n=== EVAL COMPLETE: A={score_a}/10 vs B={score_b}/10 | Unanswerable Hallucinations: A={unans_halluc_a}/6 vs B={unans_halluc_b}/6 ===")
    return summary_payload


if __name__ == "__main__":
    run_evaluation()
