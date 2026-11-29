# -*- coding: utf-8 -*-
"""
CLI interface for SPECTRE QA Pipeline (for quick terminal verification & viva).
Usage:
  python -m app.backend.cli "Which companies are indirectly exposed to China-US Geopolitical Tensions?"
  python -m app.backend.cli --compare "What is the average market cap of companies exposed to Semiconductor Supply Shortage vs unexposed peers?"
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from app.backend.qa_pipeline import SpectreQA


def main() -> None:
    parser = argparse.ArgumentParser(description="SPECTRE KG-Grounded QA CLI")
    parser.add_argument("question", help="Natural-language financial risk question")
    parser.add_argument("--compare", action="store_true", help="Run LLM-only vs KG-grounded side by side")
    parser.add_argument("--no-llm-sparql", action="store_true", help="Disable LLM SPARQL generation")
    parser.add_argument("--json", dest="as_json", action="store_true", help="Print full JSON output")
    args = parser.parse_args()

    qa = SpectreQA()
    if args.compare:
        res = qa.compare(args.question)
        if args.as_json:
            print(json.dumps(res, indent=2))
            return
        print("=== CONDITION A: LLM-ONLY ===")
        print(res["llm_only"]["answer"])
        print("\n=== CONDITION B: KG-GROUNDED ===")
        kg = res["kg_grounded"]
        print(f"[Gate: {kg['gate_reason']} | Strategy: {kg['retrieval_strategy']} | Facts: {len(kg['facts'])}]")
        print(kg["answer"])
    else:
        kg = qa.ask_grounded(args.question, allow_llm_sparql=not args.no_llm_sparql)
        if args.as_json:
            print(json.dumps(kg, indent=2))
            return
        print(f"Intent: {kg['intent']} | Strategy: {kg['retrieval_strategy']} | Insufficient Evidence: {kg['insufficient_evidence']}")
        print("\n--- ANSWER ---")
        print(kg["answer"])
        if kg["facts"]:
            print(f"\n--- EVIDENCE LEDGER ({len(kg['facts'])} facts) ---")
            for f in kg["facts"][:12]:
                print(f"  [{f['id']}] [{f['status']}] {f['text']}")
        if kg["paths"]:
            print(f"\n--- REASONING PATHS ({len(kg['paths'])}) ---")
            for p in kg["paths"][:6]:
                print(f"  ({p['hops']} hops) {p['summary']}")
        if kg["nearest_known_entities"]:
            print("\n--- NEAREST KNOWN ENTITIES ---")
            for e in kg["nearest_known_entities"]:
                print(f"  - {e['label']} ({e['uri']}, {e['type']})")


if __name__ == "__main__":
    main()
