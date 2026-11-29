# -*- coding: utf-8 -*-
"""
Generate 4 fully worked Explainability & Provenance examples (Brief §5)
from live SPECTRE KG-grounded pipeline runs and export them to
explain/examples/*.json and explain/examples/*.md.

Explicitly separates:
  1. EXPLICIT knowledge (stored in KG v1.1 with dcterms:source)
  2. INFERRED knowledge (derived by OWL 2 RL symbolic rules with premises)
  3. PREDICTED hypotheses (PyKEEN embedding scores — explicitly NOT A FACT)
  4. GENERATED text (LLM natural-language response with inline [F#] citations)
"""

from __future__ import annotations

import json
import sys
import time
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from app.backend.qa_pipeline import SpectreQA

OUT_DIR = REPO_ROOT / "explain" / "examples"

WORKED_CASES = [
    {
        "id": "example_01_supply_chain_inference",
        "title": "Example 1 — Multi-Hop Supply-Chain Contagion & OWL2-RL Property Chain Inference",
        "question": "Which companies are indirectly exposed to China-US Geopolitical Tensions in the SPECTRE graph via symbolic reasoning even though no indirect exposure triple is stored explicitly?",
        "focus_layers": ["EXPLICIT", "INFERRED", "GENERATED"],
    },
    {
        "id": "example_02_exec_event_causal_chain",
        "title": "Example 2 — 4-Class Multi-Hop Executive-to-Market-Event Causal Chain",
        "question": "For CEO Jensen Huang, which financial risks directly affect the company he leads, and what market events triggered those risks?",
        "focus_layers": ["EXPLICIT", "GENERATED"],
    },
    {
        "id": "example_03_hybrid_competitor_and_predictions",
        "title": "Example 3 — Symmetric Competitor Inference vs. Embedding Link Predictions (NOT A FACT)",
        "question": "Which high-severity financial risks create indirect competitive risk pressure on Intel Corporation through symmetric competitor relationships, and what potential unstated links does the embedding model predict?",
        "focus_layers": ["EXPLICIT", "INFERRED", "PREDICTED", "GENERATED"],
    },
    {
        "id": "example_04_insufficient_evidence_redaction",
        "title": "Example 4 — Insufficient-Evidence Gate & Redaction Behavior (Out-of-Scope Entity)",
        "question": "Which suppliers does SpaceX depend on, and what financial risks affect it?",
        "focus_layers": ["INSUFFICIENT_EVIDENCE_GATE"],
    },
]


def format_markdown(case: dict[str, Any], result: dict[str, Any]) -> str:
    explicit_facts = [f for f in result.get("facts", []) if f.get("status") == "EXPLICIT"]
    inferred_facts = [f for f in result.get("facts", []) if f.get("status") == "INFERRED"]
    preds = result.get("predictions", [])
    paths = result.get("paths", [])
    gb = result.get("glass_box", {})

    lines = [
        f"# {case['title']}",
        "",
        f"**Question:** {case['question']}",
        "",
        f"**Intent:** `{result.get('intent')}` | **Retrieval Strategy:** `{result.get('retrieval_strategy')}` | **Graph Backend:** `{gb.get('graph_backend')}` | **Model:** `{gb.get('model')}` (`temp={gb.get('temperature')}`)",
        "",
    ]

    if result.get("insufficient_evidence"):
        lines += [
            "## Insufficient-Evidence Gate Triggered (NO EVIDENCE ON FILE)",
            f"- **Gate Reason:** `{result.get('gate_reason')}`",
            f"- **Missing Items:** {', '.join(result.get('missing_items', []))}",
            "",
            "### System Response (Deterministic Gate — LLM Short-Circuited)",
            f"> {result.get('answer')}",
            "",
            "### Nearest Known Entities in SPECTRE KG",
        ]
        for ent in result.get("nearest_known_entities", []):
            lines.append(f"- `{ent['uri']}` — **{ent['label']}** ({ent['type']})")
        return "\n".join(lines) + "\n"

    lines += ["## 1. EXPLICIT Knowledge (Directly Stored in KG v1.1)"]
    if explicit_facts:
        for f in explicit_facts[:15]:
            lines.append(f"- **`[{f['id']}]` `[EXPLICIT]`** {f['text']}  \n  *Provenance:* {f['provenance']}")
    else:
        lines.append("- *(None directly retrieved for this view)*")

    lines += ["", "## 2. INFERRED Knowledge (Logically Entailed by OWL 2 RL Symbolic Rules)"]
    if inferred_facts:
        for f in inferred_facts[:15]:
            lines.append(f"- **`[{f['id']}]` `[INFERRED]`** {f['text']}  \n  *Derivation:* {f['provenance']}")
    else:
        lines.append("- *(No inferred triples needed for this query)*")

    lines += ["", "## 3. Multi-Hop Reasoning Paths"]
    if paths:
        for p in paths[:8]:
            lines.append(f"- **({p['hops']} hops)** `{p['summary']}`")
    else:
        lines.append("- *(Single-hop or direct pattern)*")

    lines += ["", "## 4. PREDICTED Hypotheses (KG Embedding Model — NOT CONFIRMED FACTS)"]
    if preds:
        for p in preds[:5]:
            lines.append(
                f"- **`[{p['prediction_id']}]` `[PREDICTED — NOT A FACT]`** "
                f"{p['subject_label']} `--[{p['relation']}]-->` {p['object_label']} "
                f"(model=`{p['model']}`, calibrated_score=`{p['calibrated_score']:.3f}`, rank=`{p['rank_in_relation']}`)"
            )
    else:
        lines.append("- *(No embedding hypotheses attached)*")

    lines += [
        "",
        "## 5. GENERATED Text (LLM Natural-Language Answer with Inline Citations)",
        "",
        result.get("answer", ""),
        "",
        "## 6. Executed SPARQL Query",
        "```sparql",
        gb.get("sparql_executed", "").strip(),
        "```",
    ]
    return "\n".join(lines) + "\n"


def generate_all() -> list[dict[str, Any]]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    qa = SpectreQA()
    outputs = []
    for case in WORKED_CASES:
        res = qa.ask_grounded(case["question"], allow_llm_sparql=False, include_predictions=True)
        payload = {
            "id": case["id"],
            "title": case["title"],
            "focus_layers": case["focus_layers"],
            "result": res,
        }
        (OUT_DIR / f"{case['id']}.json").write_text(json.dumps(payload, indent=2), encoding="utf-8")
        (OUT_DIR / f"{case['id']}.md").write_text(format_markdown(case, res), encoding="utf-8")
        outputs.append(payload)
        print(f"Exported {case['id']} (facts={len(res.get('facts', []))}, insufficient={res.get('insufficient_evidence')})")
        time.sleep(1.0)
    return outputs


if __name__ == "__main__":
    generate_all()
