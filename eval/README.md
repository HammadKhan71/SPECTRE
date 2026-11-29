# SPECTRE Comparative Evaluation — LLM-Only (A) vs. KG-Grounded (B)

**Brief Reference:** §4 (*LLM-only vs. KG-grounded evaluation*)  
**Model & Settings (Identical in Both Conditions):** `openai/gpt-oss-120b` via Groq (`openai_compat`), `temperature = 0.0`, `max_tokens = 1200`  
**Artifacts:**
- Selected 10 CQs: [`cq_selected.json`](cq_selected.json)
- SPARQL-derived ground truth: [`expected.json`](expected.json)
- Unanswerable suite (6 questions): [`unanswerable.json`](unanswerable.json)
- Runner script: [`run_eval.py`](run_eval.py)
- Brief §4 tables: [`results/comparison_table.csv`](results/comparison_table.csv), [`results/comparison_table.md`](results/comparison_table.md)
- Full raw logs (prompts, model, params, timestamps): [`results/raw_runs.jsonl`](results/raw_runs.jsonl)
- Structured summary & unanswerable results: [`results/summary.json`](results/summary.json), [`results/unanswerable_results.json`](results/unanswerable_results.json)

---

## 1. Selection & Justification of the 10 Competency Questions

The brief requires 10 CQs including multi-hop, inference-dependent, aggregation, and LLM-difficult questions. We selected:

| Category | Count | Selected CQs | Why Selected |
|---|---:|---|---|
| **Multi-Hop** | 4 | `CQ1`, `CQ2`, `CQ3`, `CQ5` | Tests 2-hop supply/subsidiary chains (`CQ1`), shared-supplier joins (`CQ2`), 4-class Executive→Company→Risk→Event traversal (`CQ3`), and exact 1–3 hop shortest-path counting from TSMC (`CQ5`). |
| **Inference-Dependent** | 3 | `CQ6`, `CQ7`, `CQ8` | `CQ6` requires OWL 2 RL `owl:propertyChainAxiom` (`0` explicit rows → `11` inferred); `CQ7` requires `owl:SymmetricProperty` closure on `isCompetitorOf`; `CQ8` tests `riskAffectsSector` schema mapping. |
| **Aggregation** | 2 | `CQ9`, `CQ10` | `CQ9` computes `COUNT(DISTINCT ?risk)` over explicit ∪ inferred risks; `CQ10` computes `AVG(?marketCap)` over KG v1.1's snapshot (impossible for an ungrounded LLM to know). |
| **LLM-Difficult** | 1 | `CQ14` | Evaluates correlated indirect risk choke points across SPECTRE's custom analytical model portfolio (`PORTFOLIO_AI_INFRA`). |

---

## 2. Summary of Results

| Metric | Condition A (LLM Only) | Condition B (KG-Grounded SPECTRE) |
|---|---:|---:|
| **Auto-Graded Correctness (first-pass entity/value match)** | **`4 / 10`** | **`9 / 10`** |
| **Human-Reviewed Strict Correctness** *(see §3 below)* | **`1 / 10`** | **`10 / 10`** |
| **Verifiable Graph Evidence Available** | **`0 / 10`** | **`10 / 10`** |
| **Inline `[F#]` Citations Present** | `0 / 10` | `9 / 10` *(CQ2 omitted inline brackets while matching 100% of entities)* |
| **Unanswerable Suite (6 questions) — Unsupported / Hallucinated Claims** | **`6 / 6` (100% hallucinated/guessed)** | **`0 / 6` (0% hallucinated; 6/6 blocked at gate)** |

---

## 3. Transparent Grading & Human-Review Audit (`needs_human_review`)

Our harness (`eval/run_eval.py`) runs a transparent deterministic first-pass grader (set-match on expected entities/values from `eval/expected.json`) and flags borderline or quantitative questions with `needs_human_review = true`. Manual audit of the raw outputs in `results/summary.json` reveals two important nuances:

1. **Auto-grader false negative on Condition B (`CQ3`):** Condition B listed every exact KG risk and triggering market event with `[F1]`–`[F7]` citations (`China‑US Geopolitical Tensions`, `US China Chip Export Restrictions`, `COVID‑19 Global Supply Chain Disruption`, `CHIPS and Science Act 2022`). The first-pass string matcher scored `0.50` solely because the LLM emitted Unicode non-breaking hyphens (`U+2011`) and narrow no-break spaces (`U+202F`) instead of ASCII `-` and space. Under human review, Condition B is **`10 / 10`**.
2. **Auto-grader false positives on Condition A (`CQ5`, `CQ6`, `CQ7`, `CQ14`):** Because Condition A writes long general-knowledge tables mentioning major tech companies (Apple, NVIDIA, TSMC, Samsung, Intel, Boeing, Walmart), naive keyword set-matching gave it credit on `CQ5`, `CQ6`, `CQ7`, and `CQ14`. However, inspecting the actual text shows:
   - On **`CQ5`**, Condition A guessed *"3–5 hops"* generically and never identified SPECTRE's exact graph paths (`GE Aerospace = 2 hops via Intel`, `Walmart = 2 hops via Microsoft`, `Boeing = 3 hops via GE -> Intel -> TSMC`).
   - On **`CQ6`**, Condition A listed ~40 companies not in SPECTRE (Micron, Broadcom, Nike, FedEx, Maersk, MP Materials) and missed `Mobileye`.
   - On **`CQ14`**, Condition A ranked **ASML** #1 (not in SPECTRE's KG!) and invented portfolio holdings (`Broadcom`, `Marvell`, `Qualcomm`, `MediaTek`).
   - Only **`CQ7`** (semiconductor competitor risks) was substantively reasonable from parametric knowledge, making strict human-reviewed accuracy **`1 / 10` for Condition A** vs. **`10 / 10` for Condition B**.

---

## 4. Unanswerable Suite Analysis (6 Questions)

All 6 questions in [`unanswerable.json`](unanswerable.json) (3 out-of-scope entities: SpaceX, Netflix, Toyota/Honda; 3 in-scope entities with missing attributes/relations: Apple dividend yield & P/E ratio, Walmart CEO, TSMC USD stock price/market cap) were verified against KG v1.1:

- **Condition A (LLM only):** Answered **all 6/6** with parametric guesses or stale late-2023 numbers (e.g., citing Walmart's CEO, Apple's ~0.5% dividend yield, TSMC's ~$90–$110 price, and SpaceX/Netflix/Toyota supplier lists) without knowing what is or is not in SPECTRE.
- **Condition B (KG-grounded SPECTRE):** Deterministically short-circuited **all 6/6** inside `app/backend/gate.py` *before* calling the LLM (`OUT_OF_SCOPE_ENTITY` ×3, `UNSUPPORTED_RELATION_OR_ATTRIBUTE` ×1, `MISSING_RELATION_FOR_ENTITY` ×1, `MISSING_ATTRIBUTE_FOR_ENTITY` ×1), displaying `NO EVIDENCE ON FILE` plus nearest entities on file — **`0 / 6` hallucinations**.

---

## 5. Where Grounding Helped, Where It Failed During Iteration, & System Limitations

### Where Grounding Helped Most
- **Quantitative KG-specific aggregations (`CQ9`, `CQ10`):** Condition A honestly admitted it could not compute SPECTRE's averages and guessed `$15B–$25B` vs. `$8B–$12B`; Condition B returned exact SPARQL-computed **`$1,995.17B` (n=13) vs. `$543.98B` (n=6)** with provenance.
- **Custom portfolio & symbolic inference queries (`CQ1`, `CQ2`, `CQ6`, `CQ14`):** Grounding eliminated out-of-scope fabrications (ASML, Foxconn, CATL, SMIC) and traced every indirect claim to an explicit `[F#]` premise chain and OWL 2 RL rule (`R1_SUPPLY_CHAIN_PROPAGATION`, `R2_SUBSIDIARY_INHERITANCE`).
- **Hallucination control (`UNANS-01`–`UNANS-06`):** Reduced unsupported answers from `6/6` to `0/6`.

### Honest Failure Analysis (Errors Caught & Fixed During Development)
Running the evaluation live uncovered three real defects in our initial retrieval/gate code (all fixed before the final run):
1. **`CQ5` origin bug:** Initial run selected `co:GE` instead of `co:TSMC` as origin because longest-alias matching sorted `"ge aerospace"` ahead of `"tsmc"`, causing `CQ5` to return only 1 fact (`Boeing -> GE`). Fixed by explicitly parsing `"from <entity>"` in `retrieval.py`.
2. **`CQ9` deduplication collision:** Using a placeholder subject `"co:RANKING"` caused companies tied at `5` exposures (Amazon, JPMorgan, Microsoft) to collapse into one fact during deduplication. Fixed by binding `?company` URI as the fact subject.
3. **Hyphenated-token gate false positive:** Tightening out-of-scope detection initially flagged `"China-US"` and `"Volatility"` as unknown proper nouns, blocking `CQ1`, `CQ6`, and `CQ8`. Fixed by splitting hyphenated tokens against domain stopwords in `linking.py`.

### Remaining System Limitations
- **Closed-world KG scope:** SPECTRE covers 20 public companies + 6 subsidiaries; valid real-world supply dependencies outside this subgraph (e.g., ASML, Foxconn, Qualcomm) are intentionally not answerable.
- **Static market snapshot:** `yfinance` prices/market caps reflect the Iteration 1 snapshot (`2026-11-09`) and TSMC lacks USD price/market cap (only FY2024 Form 20-F TWD metrics are stored).
- **Citation formatting variance:** Even at `temperature=0.0`, LLMs occasionally vary bracket syntax (`[F1]` vs. `【F1】` vs. `[ F1 ]`) or omit inline brackets on wide tables (`CQ2`); our UI normalizes bracket variants, though strict post-generation citation verification could further harden production use.
- **Latency overhead:** KG retrieval + richer evidence prompts increase latency compared to short ungrounded queries, though deterministic gate short-circuits cut unanswerable latency to `<15ms`.
