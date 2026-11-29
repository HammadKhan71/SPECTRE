# SPECTRE — Knowledge-Grounded Financial Risk Reasoning System

**Course:** AI-3001 Knowledge Representation & Reasoning (FAST-NUCES, Section AI-B)  
**Instructor:** Ms. Mehreen Javaid  
**Team (`krr-36-spectre`):**
- **M. Sameer Saadi** (`24i-2615`) — [@PhantomSitnger](https://github.com/PhantomSitnger)
- **Hammad Ullah Khan** (`24i-2539`) — [@HammadKhan71](https://github.com/HammadKhan71)

**Repository:** [https://github.com/HammadKhan71/SPECTRE](https://github.com/HammadKhan71/SPECTRE)  
**Reasoning Track:** Option D — Hybrid OWL 2 RL Symbolic Rules + PyKEEN Link-Prediction Embeddings

---

## Overview

**SPECTRE** (*Stock & Portfolio Exposure, Connections, Threat Reasoning Engine*) models systemic financial contagion across **20 major public companies**, **6 subsidiaries**, **8 financial risk factors**, **5 market events**, **7 corporate events**, **12 executives**, **7 technologies**, **6 regulators**, **2 model portfolios**, and **120 financial metrics**.

Built directly on our Iteration 1 knowledge graph foundation, Iteration 2 delivers an offline-first, single-process **FastAPI + React + Three.js** application (*"The Case File"*) that strictly separates every claim into four epistemic layers:

| Layer | Origin | Fed as LLM Fact? | UI & Provenance Treatment |
| :--- | :--- | :---: | :--- |
| **`EXPLICIT`** | Stored A-Box triples with `owl:Axiom` `dcterms:source` citations | **Yes** | Oxidized-green badge & clickable `[F#]` citation chips |
| **`INFERRED`** | OWL 2 RL rule closure (Rules `R1`–`R5`, exact `owlrl == CONSTRUCT`) | **Yes** | Ochre dashed badge showing rule ID + exact premises |
| **`PREDICTED`** | PyKEEN `RotatE` candidates filtered by domain/range & deduped | **Never** | Hatched vermilion card stamped **`PREDICTED · NOT A FACT`** |
| **`GENERATED`** | LLM synthesis strictly grounded on retrieved `[F#]` context (`temp=0.0`) | Output | Editorial prose/tables + **Glass-Box Viva Drawer** (`Ctrl+Shift+G`) |

---

## Verified Key Metrics (Iteration 2)

| Component | Verified Result | Source Artifact |
| :--- | :--- | :--- |
| **Knowledge Graph v1.1** | **2,923** explicit triples (**2,596** A-Box) → **3,039** OWL 2 RL materialized (**+116** domain inferences, **160** `dcterms:source` citations) | [spectre_kg_v1.1.ttl](kg/v1.1/spectre_kg_v1.1.ttl) |
| **SHACL Validation** | **100% Conformant** (`Conforms: True`, 0 violations) | [spectre_shapes.ttl](ontology/spectre_shapes.ttl) |
| **SPARQL 1.1 Suite** | **17 / 17** named queries (`CQ1`–`CQ15` + 2 support checks) verified on Explicit vs. Materialized graphs | [queries_v1.1.sparql](sparql/queries_v1.1.sparql) |
| **Option D — Symbolic** | **116 / 116** exact set parity (`owlrl.OWLRL_Semantics == SPARQL CONSTRUCT`) across Rules `R1`–`R5` | [symbolic_inferred.json](reasoning/results/symbolic_inferred.json) |
| **Option D — Embeddings** | **RotatE** leads 5-fold × 3-seed CV: **0.6803 ± 0.0485 MRR**, **0.9638 Hits@10** (vs. Popularity `0.4801`, Random `0.0618`) | [metrics_comparison.csv](reasoning/results/metrics_comparison.csv) |
| **Hybrid Filter Funnel** | `38,416` scored triples → `1,231` ontology-valid novel candidates (quarantined as `NOT A FACT`) | [hybrid_predictions.json](reasoning/results/hybrid_predictions.json) |
| **10-CQ Evaluation (`openai/gpt-oss-120b`)** | **KG-Grounded (B): 9/10 auto (10/10 human-reviewed), Evidence 10/10** vs. LLM-Only (A): `4/10` (`1/10` strict), Evidence `0/10` | [comparison_table.md](eval/results/comparison_table.md) |
| **Unanswerable Hallucination Suite** | **0/6 (0%)** hallucinations in Condition B (redaction gate) vs. **6/6 (100%)** in Condition A | [eval/README.md](eval/README.md) |

---

## Application Workspace (4 Tabs)

Open `http://127.0.0.1:8000` after starting the server:

1. **Tab `01 Ask & Evidence`** — 8 curated multi-hop, OWL 2 RL inference, aggregation, and out-of-scope (`SpaceX`) sample prompts; `[F#]` evidence ledger; interactive 3D contagion graph with **26 blended company logo medallions**, **`Orbit: ON / OFF`** toggle, full **`Reset`** button, and **2D schematic fallback**. Out-of-scope entities trigger the deterministic **Insufficient-Evidence Gate** with zero hallucinations.
2. **Tab `02 Compare A / B & Eval`** — Run **Condition A (LLM-only)** vs. **Condition B (KG-grounded)** live side-by-side at `temperature = 0.0`, plus explore the expandable 10-CQ benchmark & 6-question unanswerable audit tables.
3. **Tab `03 Hybrid Reasoning`** — Interactive Option D breakdown showing the 5 OWL 2 RL rules, explicit premise → inferred conclusion proofs, PyKEEN `RotatE` vs. `TransE` / `ComplEx` / baseline metrics, and the filtered `PREDICTED · NOT A FACT` table.
4. **Tab `04 SPARQL Lab`** — Read-only live **SPARQL 1.1 Workbench** indexing all **17** queries from [queries_v1.1.sparql](sparql/queries_v1.1.sparql). Edit any query at runtime (`Ctrl+Enter` to execute), switch between **Materialized (`3,039` triples)** and **Explicit Only (`2,923` triples)** to demonstrate OWL 2 RL inference lift live (e.g., `CQ6`: `0 rows → 11 rows`), or jump directly from the **Glass-Box Drawer** (`Ctrl+Shift+G`) via **`EDIT & RUN LIVE →`**.

---

## Repository Structure

```text
spectre/
├── README.md                              # Setup, architecture overview & run commands
├── DECISIONS.md                           # Architecture & design rationale log
├── .env.example                           # Environment template (copy to .env; never commit secrets)
├── .gitignore                             # Ignores .env, .venv, node_modules, caches
├── Makefile, run.ps1, run.sh              # One-command build, test & launch scripts
├── requirements.txt                       # Python dependencies
├── ontology/
│   ├── v1/spectre_ontology.ttl            # Untouched Iteration 1 ontology
│   ├── v1.1/spectre_ontology_v1.1.ttl     # Upgraded OWL 2 RL ontology (subsidiary chain + axiom provenance)
│   └── spectre_shapes.ttl                 # SHACL validation shapes (100% conformant)
├── kg/
│   ├── v1/spectre_kg.ttl                  # Untouched Iteration 1 KG (1,900 triples)
│   ├── v1.1/spectre_kg_v1.1.ttl           # Explicit KG v1.1 (2,923 triples, 160 dcterms:source citations)
│   ├── v1.1/spectre_kg_v1.1_abox_only.ttl # A-Box only for dual-file GraphDB import
│   ├── v1.1/spectre_kg_v1.1_inferred.ttl  # Materialized OWL 2 RL graph (3,039 triples)
│   └── build_kg_v1_1.py                   # Offline deterministic builder + pyshacl validator
├── data/raw/                              # Preserved yfinance/SEC snapshots + curated_v1_1_enrichment.json
├── sparql/
│   ├── v1/queries.sparql                  # Untouched Iteration 1 SPARQL queries
│   ├── queries_v1.1.sparql                # Complete 15-CQ SPARQL 1.1 suite (+ 2 support checks)
│   ├── cq_mapping.json                    # Competency Question metadata & v1 -> v1.1 mapping
│   └── run_sparql_suite.py                # Explicit vs. Materialized automated verifier
├── reasoning/
│   ├── symbolic.py                        # OWL 2 RL closure + SPARQL CONSTRUCT exact parity checker
│   ├── embeddings.py                      # PyKEEN TransE/ComplEx/RotatE 5-fold CV vs. 3 baselines
│   ├── hybrid.py                          # Ontology-type filter + deduplicated PREDICTED ranker
│   ├── run_reasoning.py                   # End-to-end Option D reasoning pipeline
│   ├── METHOD.md                          # Independent research methodology & citations
│   └── results/                           # Verified CSV/JSON metrics, inferences, predictions & rep I/O
├── prompts/                               # Grounded QA, LLM-only, SPARQL-gen & system prompt templates
├── app/
│   ├── backend/                           # FastAPI API, GraphDB/rdflib store, SPARQL Lab, gate & LLM client
│   └── frontend/                          # Vite + React + TypeScript + Three.js + built dist/ bundle
├── eval/                                  # 10-CQ + 6 unanswerable evaluation harness & saved results
├── explain/examples/                      # 4 worked explainability dossiers (.md + .json)
├── docs/architecture.md                   # System & epistemic-layer architecture specification
└── tests/test_spectre.py                  # Automated pytest suite
```

---

## Quickstart Setup

### 1. Clone & Create Virtual Environment

```bash
git clone https://github.com/HammadKhan71/SPECTRE.git
cd SPECTRE
python -m venv .venv
```

Activate the environment:
- **Windows PowerShell:** `.\.venv\Scripts\Activate.ps1`
- **Linux / macOS:** `source .venv/bin/activate`

### 2. Install Dependencies

```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

> **Note:** Python **3.11 or 3.12** is recommended. **Node.js 20+** is only needed if you modify `app/frontend/src/` (the production bundle is pre-built in [app/frontend/dist](app/frontend/dist/index.html)).

### 3. Configure `.env` (Local Only — Never Commit Secrets)

```bash
cp .env.example .env
```

Edit `.env` with your provider (`gemini` or `openai_compat` such as Groq/OpenRouter/Ollama), model name, and API key:

```env
LLM_PROVIDER=openai_compat
LLM_MODEL=openai/gpt-oss-120b
LLM_TEMPERATURE=0.0
LLM_MAX_TOKENS=1200
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.groq.com/openai/v1
GRAPHDB_URL=http://localhost:7200
GRAPHDB_REPO=spectre
GRAPH_BACKEND=auto
ENABLE_LLM_CACHE=false
```

### 4. Launch the Live Application

- **Windows PowerShell:** `.\run.ps1`
- **Linux / macOS:** `./run.sh`
- **Manual Uvicorn Launch:** `uvicorn app.backend.main:app --host 127.0.0.1 --port 8000`

Then open **[http://127.0.0.1:8000](http://127.0.0.1:8000)**.

---

## Protégé & GraphDB Setup

1. **Protégé (5.6+):** Open [ontology/v1.1/spectre_ontology_v1.1.ttl](ontology/v1.1/spectre_ontology_v1.1.ttl) to inspect all **22 classes**, **22 object properties** (two `owl:propertyChainAxiom` axioms on `isIndirectlyExposedToRisk`, `owl:SymmetricProperty` on `isCompetitorOf`, and `owl:inverseOf` pairs), **23 datatype properties**, and disjointness axioms.
2. **Ontotext GraphDB (Optional Live Backend):**
   - Create a repository named `spectre` with the **`OWL2-RL`** ruleset.
   - Import [ontology/v1.1/spectre_ontology_v1.1.ttl](ontology/v1.1/spectre_ontology_v1.1.ttl), followed by [kg/v1.1/spectre_kg_v1.1_abox_only.ttl](kg/v1.1/spectre_kg_v1.1_abox_only.ttl).
   - With `GRAPH_BACKEND=auto`, SPECTRE uses GraphDB automatically when running at `http://localhost:7200`, and otherwise falls back seamlessly to in-process `rdflib` + `owlrl`.

---

## Reproducing All Components from CLI

```bash
# 1. Build KG v1.1, validate SHACL shapes, and verify all 17 SPARQL queries
python -m kg.build_kg_v1_1
python -m reasoning.symbolic
python -m sparql.run_sparql_suite

# 2. Run Option D Hybrid Reasoning (OWL 2 RL + PyKEEN 5-fold CV + filter funnel)
python -m reasoning.run_reasoning

# 3. Single CLI Question & Side-by-Side A/B Comparison
python -m app.backend.cli "Which companies are indirectly exposed to China-US Geopolitical Tensions?"
python -m app.backend.cli --compare "What is the average market cap of companies exposed to Semiconductor Supply Shortage vs unexposed peers?"

# 4. Run Full 10-CQ + 6-Unanswerable Evaluation & Regenerate Explainability Dossiers
python -m eval.run_eval
python -m explain.generate_examples

# 5. Run Automated Pytest Suite
pytest -v tests/
```

---

## Optional: Rebuild the Frontend

```bash
cd app/frontend
npm install
npm run build
```

Production assets compile to `app/frontend/dist/` and are served directly by FastAPI.
