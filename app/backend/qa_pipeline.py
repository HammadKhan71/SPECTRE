# -*- coding: utf-8 -*-
"""
SPECTRE End-to-End QA Pipeline (Brief §3 & §5).
Orchestrates:
  Question -> Entity/Intent Linking -> Hybrid KG Retrieval + Multi-Hop Paths
           -> Deterministic Insufficient-Evidence Gate
           -> Prompt Formatting (EXPLICIT / INFERRED / PREDICTED separated)
           -> Provider-Agnostic LLM Generation -> Grounded Answer + Provenance Ledger
Also exposes `ask_llm_only` using the EXACT same LLM model & temperature for fair §4 comparison.
"""

from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any, Optional

from app.backend.config import REPO_ROOT, Settings, get_settings
from app.backend.gate import evaluate_gate
from app.backend.graph_store import GraphStore
from app.backend.linking import EntityLinker
from app.backend.llm_client import LLMClient
from app.backend.retrieval import HybridRetriever

PROMPTS_DIR = REPO_ROOT / "prompts"


class SpectreQA:
    def __init__(
        self,
        store: Optional[GraphStore] = None,
        llm_client: Optional[LLMClient] = None,
        settings: Optional[Settings] = None,
    ) -> None:
        self.settings = settings or get_settings()
        self.store = store or GraphStore(self.settings)
        self.llm = llm_client or LLMClient(self.settings)
        self.linker = EntityLinker(self.store)
        self.retriever = HybridRetriever(self.store, self.llm)

        self.system_grounding = (PROMPTS_DIR / "system_grounding.txt").read_text(encoding="utf-8")
        self.grounded_template = (PROMPTS_DIR / "grounded_qa.txt").read_text(encoding="utf-8")
        self.llm_only_template = (PROMPTS_DIR / "llm_only.txt").read_text(encoding="utf-8")

    def ask_grounded(
        self,
        question: str,
        allow_llm_sparql: bool = True,
        include_predictions: bool = True,
    ) -> dict[str, Any]:
        t0 = time.perf_counter()
        link_res = self.linker.link(question)
        bundle = self.retriever.retrieve(
            question,
            link_res,
            allow_llm_sparql=allow_llm_sparql,
        )

        # Deterministic Insufficient-Evidence Gate (runs in code BEFORE LLM)
        gate = evaluate_gate(
            question=question,
            link_res=link_res,
            confirmed_facts=bundle.facts,
            table_rows=bundle.table_rows,
            store=self.store,
            linker=self.linker,
        )

        if gate.blocked:
            total_ms = int((time.perf_counter() - t0) * 1000)
            return {
                "question": question,
                "mode": "kg_grounded",
                "insufficient_evidence": True,
                "gate_reason": gate.reason_code,
                "answer": gate.message,
                "missing_items": gate.missing_items,
                "nearest_known_entities": gate.nearest_known_entities,
                "linked_entities": link_res.linked_entities,
                "intent": link_res.intent,
                "retrieval_strategy": bundle.strategy,
                "facts": [],
                "paths": [],
                "table_rows": [],
                "predictions": [],
                "highlighted_nodes": [e["uri"] for e in gate.nearest_known_entities[:6]],
                "highlighted_edges": [],
                "glass_box": {
                    "graph_backend": self.store.active_backend,
                    "sparql_executed": bundle.sparql_executed,
                    "llm_sparql_attempted": bundle.llm_sparql_attempted,
                    "llm_sparql_validation_notes": bundle.llm_sparql_validation_notes,
                    "prompt_sent": "[SHORT-CIRCUITED BY INSUFFICIENT-EVIDENCE GATE — LLM NOT INVOKED]",
                    "system_prompt": self.system_grounding,
                    "model": self.settings.llm_model,
                    "provider": self.settings.llm_provider,
                    "temperature": self.settings.llm_temperature,
                    "llm_latency_ms": 0,
                    "total_latency_ms": total_ms,
                    "cache_hit": False,
                },
            }

        # Format strict grounded context
        evidence_lines = [
            f"[{f['id']}] [{f['status']}] {f['text']}  (Provenance: {f['provenance']})"
            for f in bundle.facts
        ]
        evidence_block = "\n".join(evidence_lines) if evidence_lines else "(None)"

        paths_lines = [f"- ({p['hops']} hops) {p['summary']}" for p in bundle.paths]
        paths_block = "\n".join(paths_lines) if paths_lines else "(No multi-hop path required)"

        if bundle.table_rows:
            table_block = json.dumps(bundle.table_rows[:20], indent=2)
        else:
            table_block = "(No aggregation table rows)"

        if include_predictions and bundle.predictions and link_res.asks_for_predictions:
            pred_lines = [
                f"- [{p['prediction_id']}] [PREDICTED — NOT A FACT] {p['subject_label']} --[{p['relation']}]--> {p['object_label']} "
                f"(model={p['model']}, calibrated_score={p['calibrated_score']:.3f}, rank={p['rank_in_relation']})"
                for p in bundle.predictions
            ]
            predictions_block = "\n".join(pred_lines)
        else:
            predictions_block = "(Withheld from factual prompt — predictions are displayed separately as unverified hypotheses in the UI.)"

        user_prompt = self.grounded_template.format(
            question=question,
            evidence_block=evidence_block,
            paths_block=paths_block,
            table_block=table_block,
            predictions_block=predictions_block,
        )

        llm_resp = self.llm.generate(
            user_prompt=user_prompt,
            system_prompt=self.system_grounding,
        )
        total_ms = int((time.perf_counter() - t0) * 1000)

        answer_text = llm_resp.text
        if llm_resp.error:
            answer_text = (
                f"LLM synthesis temporarily unavailable ({llm_resp.provider}/{llm_resp.model}; see Glass-Box [Ctrl+Shift+G] for full diagnostic). "
                f"KG retrieval succeeded cleanly with {len(bundle.facts)} verified facts "
                f"({sum(1 for f in bundle.facts if f['status'] == 'EXPLICIT')} explicit, "
                f"{sum(1 for f in bundle.facts if f['status'] == 'INFERRED')} inferred) "
                "displayed in the Evidence Ledger below."
            )

        return {
            "question": question,
            "mode": "kg_grounded",
            "insufficient_evidence": False,
            "gate_reason": "OK",
            "answer": answer_text,
            "llm_error": llm_resp.error,
            "missing_items": [],
            "nearest_known_entities": [],
            "linked_entities": link_res.linked_entities,
            "intent": link_res.intent,
            "retrieval_strategy": bundle.strategy,
            "facts": bundle.facts,
            "paths": bundle.paths,
            "table_rows": bundle.table_rows,
            "predictions": bundle.predictions if include_predictions else [],
            "highlighted_nodes": bundle.highlighted_nodes,
            "highlighted_edges": bundle.highlighted_edges,
            "glass_box": {
                "graph_backend": self.store.active_backend,
                "sparql_executed": bundle.sparql_executed,
                "llm_sparql_attempted": bundle.llm_sparql_attempted,
                "llm_sparql_validation_notes": bundle.llm_sparql_validation_notes,
                "prompt_sent": user_prompt,
                "system_prompt": self.system_grounding,
                "model": llm_resp.model,
                "provider": llm_resp.provider,
                "temperature": llm_resp.temperature,
                "llm_latency_ms": llm_resp.latency_ms,
                "total_latency_ms": total_ms,
                "cache_hit": llm_resp.cache_hit,
            },
        }

    def ask_llm_only(self, question: str) -> dict[str, Any]:
        """Condition A: Same LLM + identical temperature=0.0, with NO KG context."""
        t0 = time.perf_counter()
        user_prompt = self.llm_only_template.format(question=question)
        llm_resp = self.llm.generate(user_prompt=user_prompt, system_prompt="")
        total_ms = int((time.perf_counter() - t0) * 1000)

        return {
            "question": question,
            "mode": "llm_only",
            "answer": llm_resp.text if not llm_resp.error else f"[LLM error: {llm_resp.error}]",
            "llm_error": llm_resp.error,
            "evidence_available": False,
            "glass_box": {
                "prompt_sent": user_prompt,
                "model": llm_resp.model,
                "provider": llm_resp.provider,
                "temperature": llm_resp.temperature,
                "llm_latency_ms": llm_resp.latency_ms,
                "total_latency_ms": total_ms,
                "cache_hit": llm_resp.cache_hit,
            },
        }

    def compare(self, question: str) -> dict[str, Any]:
        """Run Condition A (LLM-only) and Condition B (KG-grounded) side by side."""
        llm_only = self.ask_llm_only(question)
        kg_grounded = self.ask_grounded(question)
        return {
            "question": question,
            "llm_only": llm_only,
            "kg_grounded": kg_grounded,
        }
