# Engineering & KRR Decisions Log — SPECTRE Iteration 2

Every significant technical, ontology, reasoning, evaluation, and UI judgment call is recorded here so all team members can defend the design during the viva.

---

## 1. Iteration 1 Preservation & Versioning (`v1` vs `v1.1`)
- **Decision:** Keep all Iteration 1 files completely untouched (`AI3001_Iteration1_SPECTRE/` untouched; verbatim copies also preserved under `ontology/v1/`, `kg/v1/`, `sparql/v1/`, `data/raw/`). Build all Iteration 2 upgrades in `v1.1` files (`ontology/v1.1/spectre_ontology_v1.1.ttl`, `kg/v1.1/spectre_kg_v1.1.ttl`, `sparql/queries_v1.1.sparql`).
- **Rationale:** Ensures zero silent drift against numbers cited in the Iteration 1 report (`1,900` triples in `spectre_kg.ttl`, `1,914` in GraphDB).

## 2. Removing Redundant Materialized Triples from Explicit A-Box (KG v1.1)
- **Decision:** Unlike v1 (which explicitly stored all 19 `isSupplierOf` inverses, both directions of `isCompetitorOf`, and 11 hardcoded `isIndirectlyExposedToRisk` triples), KG v1.1 stores **only canonical explicit edges** (`dependsOnSupplier`, one-way `isCompetitorOf`, `isSubsidiaryOf`) and **0 explicit `isIndirectlyExposedToRisk` triples**.
- **Rationale:** In Iteration 1, Section 7 of the report honestly noted that Examples 2–4 could not isolate inferred triples because the A-Box also wrote them out explicitly. Storing only canonical directions lets OWL 2 RL genuinely materialize **116 new inferred domain triples** (`39` supply-chain risk propagations, `14` subsidiary risk inheritances, `22` symmetric competitor edges, `35` inverse `isSupplierOf` edges, `6` inverse `hasParentCompany` edges) with measurable Reasoning OFF vs. ON lift (`CQ6: 0 → 11`, `CQ7: 25 → 52`, `SUPPORT_INV_SUPPLIER: 0 → 35`).

## 3. Ontology v1.1 Refinements (OWL 2 RL + SHACL Compatibility)
- **Decision 3a (Subsidiary Property Chain):** Added a second `owl:propertyChainAxiom` on `spectre:isIndirectlyExposedToRisk`: `( spectre:isSubsidiaryOf spectre:isExposedToRisk )`. This is 100% valid OWL 2 RL and enables native subsidiary risk inheritance in both GraphDB `OWL2-RL` and `owlrl`.
- **Decision 3b (`eventDate`/`eventDescription` Domain Bug Fix):** In v1, `spectre:eventDate` and `spectre:eventDescription` declared `rdfs:domain spectre:CorporateEvent`, causing OWL 2 RL reasoners to spuriously infer `rdf:type spectre:CorporateEvent` on every `MarketEvent`. Because `owl:unionOf` in `rdfs:domain` falls outside OWL 2 RL, we removed the narrow domain axiom from those two datatype properties and enforce domain validation via SHACL (`ontology/spectre_shapes.ttl`), adding `spectre:CorporateEvent owl:disjointWith spectre:MarketEvent`.
- **Decision 3c (`xsd:gYear` Alignment):** Fixed `build_kg_v1_1.py` to emit `xsd:gYear` literals for `spectre:fiscalYear` (matching the T-Box `rdfs:range`) and Python `Decimal` for `xsd:decimal` literals so `pyshacl` validates 100% cleanly (`Conforms: True`).
- **Decision 3d (Edge Provenance via `owl:Axiom`):** Attached `dcterms:source` to every added v1.1 edge using well-formed `owl:Axiom` blocks (`owl:annotatedSource`, `owl:annotatedProperty`, `owl:annotatedTarget`, `dcterms:source`), which are fully Protégé OWL API and GraphDB OWL2-RL compatible (160 provenance annotations).

## 4. Verifiable Data Enrichment & Honest Gaps
- **SAMSUNG Lookup Fix:** Discovered that `data/raw/yfinance_data.json` already contained Samsung Electronics' real cached data under key `"SSNLF"` (`$65.21`, `$424.64B` marketCap, `South Korea`, `Consumer Electronics`), which v1 missed due to looking up `"SAMSUNG"`. Fixed the mapping in `build_kg_v1_1.py`.
- **TSMC:** Added verifiable FY2024 Form 20-F Net Revenue (`NT$2,894,307,699,000` `TWD`) and Net Income (`NT$1,173,267,703,000` `TWD`) plus Taiwan/Semiconductors metadata and 20-F Risk Factors (`RISK_CHINA_GEOPOLITICAL`, `RISK_SEMICONDUCTOR_SHORTAGE`). Intentionally left USD stock price and USD market cap omitted rather than fabricating them; `CQ15` filters `metricUnit = "USD"` so TWD is never erroneously summed with USD.
- **Stale SEC Revenues Replaced:** Replaced stale FY2018 AAPL, FY2010 MSFT, and FY2017 META `us-gaap:Revenues` values (and added missing AMZN, INTC, AMD revenues) with verified FY2024 SEC Form 10-K totals, each tagged with `dcterms:source`.
- **Analytical Model Portfolios:** Added two clearly labelled illustrative model portfolios (`PORTFOLIO_AI_INFRA`, `PORTFOLIO_US_BLUECHIP`) to populate `spectre:Portfolio` / `includesStock` for CQ14 correlated risk-cluster analysis.

## 5. Option D — Hybrid Rule + Embedding Reasoning
- **Decision:** Selected **Option D** (Symbolic OWL 2 RL rules + PyKEEN KGE link prediction) because a ~75-entity financial KG is too small for embeddings alone to be statistically reliable, whereas symbolic rules provide 100% logically sound deductions (`INFERRED`) and embeddings provide ranked, ontology-type-filtered exploratory hypotheses (`PREDICTED`).
- **Strict Epistemic Firewall:** Embedding candidates are (a) filtered by ontology `rdfs:domain`/`rdfs:range` and no self-loops, (b) dropped if already `EXPLICIT` or symbolically `INFERRED`, and (c) strictly labelled `PREDICTED — NOT A FACT`. They are never fed to the LLM as confirmed facts.
- **Evaluation Rigor:** Excluded all literals and `FinancialMetric` nodes from KGE training; ran 5-fold stratified CV × 3 seeds (15 evaluations per method) on CPU for TransE, ComplEx, and RotatE against Random, Degree/Popularity, and Common-Neighbours baselines, reporting mean ± std filtered MRR and Hits@1/3/10.

## 6. GraphDB + In-Process `rdflib` Parity & Fallback
- **Decision:** `app/backend/graph_store.py` targets GraphDB (`http://localhost:7200/repositories/spectre`) when available and automatically falls back to in-process `rdflib` (`spectre_kg_v1.1.ttl` + `spectre_kg_v1.1_inferred.ttl`) when GraphDB is offline. `reasoning/symbolic.py` verifies exact triple-for-triple parity (`116 == 116`) between `owlrl.OWLRL_Semantics` and explicit SPARQL CONSTRUCT rule derivations.

## 7. Python Runtime & Frontend Craft
- **Python 3.12:** System hosts Python 3.12.0; all dependencies (`torch` CPU, `pykeen`, `rdflib`, `owlrl`, `pyshacl`, `fastapi`, `uvicorn`, `pytest`) run cleanly in `spectre/.venv` (compatible with Python 3.11+).
- **Offline Single-Process Demo:** Vite + React + TS + Three.js + GSAP + self-hosted `@fontsource` fonts (`Fraunces`, `Hanken Grotesk`, `IBM Plex Mono`) compile into `app/frontend/dist` and are served directly by FastAPI on port `8000` with zero CDN dependencies. Includes a full 2D SVG archival fallback for `prefers-reduced-motion` or WebGL-less systems.

## 8. LLM Provider & Credential Verification Note
- **Decision:** `app/backend/llm_client.py` is fully provider-agnostic (`gemini` supporting both Google AI Studio and Vertex AI Express endpoints, `openai_compat` for Groq/OpenRouter/OpenAI, and local `ollama`) pinned at `temperature=0.0` identically across Condition A (LLM-only) and Condition B (KG-grounded). No hard-coded demo answers exist anywhere in the codebase.
