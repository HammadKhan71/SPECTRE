# Option D: Hybrid Rule + Embedding Reasoning Methodology

**Project:** SPECTRE (*Stock & Portfolio Exposure, Connections, Threat Reasoning Engine*)  
**Implementation:** [`reasoning/symbolic.py`](symbolic.py), [`reasoning/embeddings.py`](embeddings.py), [`reasoning/hybrid.py`](hybrid.py), [`reasoning/run_reasoning.py`](run_reasoning.py)  
**Saved Artifacts:** [`reasoning/results/`](results/)

---

## 1. Motivation & Domain Suitability

Financial risk propagation combines two fundamentally different kinds of inference:

1. **Deterministic structural entailment** — If Apple depends on TSMC (`co:AAPL spectre:dependsOnSupplier co:TSMC`) and TSMC discloses cross-strait geopolitical exposure (`co:TSMC spectre:isExposedToRisk risk:RISK_CHINA_GEOPOLITICAL`), then Apple's indirect exposure follows with mathematical certainty from our domain axioms. Similarly, symmetric competition (`isCompetitorOf`), inverse supplier/parent links (`isSupplierOf`, `hasParentCompany`), and subsidiary risk inheritance (`isSubsidiaryOf o isExposedToRisk`) are crisp logical consequences that must never be approximated probabilistically.
2. **Exploratory graph completion** — Real-world corporate filings (SEC Form 10-K / Form 20-F) do not enumerate every competitor, technology adoption, or indirect supplier relationship. Statistical Knowledge Graph Embedding (KGE) models can score unobserved triples by structural similarity, suggesting candidate hypotheses for analyst review.

Because the SPECTRE entity-entity subgraph is compact (**98 entities, 16 relations, 363 entity-entity triples** after excluding literals and `FinancialMetric` nodes), pure embedding approaches suffer from small-sample variance and degree bias (Rossi et al., 2021). Conversely, pure symbolic rules cannot suggest novel links outside asserted premises. **Option D (Hybrid Rule + Embedding Reasoning)** pairs the two layers with an explicit epistemic boundary:

- **`EXPLICIT`** — Asserted directly in `kg/v1.1/spectre_kg_v1.1.ttl` (with `owl:Axiom` `dcterms:source` citations).
- **`INFERRED`** — Logically entailed by OWL 2 RL symbolic rules, carrying exact rule IDs and explicit premises.
- **`PREDICTED`** — Ranked exploratory hypotheses from the best KGE model, strictly filtered by ontology types and deduplicated against `EXPLICIT` and `INFERRED` triples. **Predictions are tagged `NOT A FACT` and are never fed to the LLM as confirmed facts.**

---

## 2. Symbolic Reasoning Layer (OWL 2 RL)

Following the W3C OWL 2 RL profile specification (Motik et al., 2012) and Ontotext GraphDB's `OWL2-RL` ruleset (Ontotext, 2024), our symbolic layer (`reasoning/symbolic.py`) materializes five domain rules over canonical explicit triples in KG v1.1:

| Rule ID | OWL 2 RL Construct | Logical Pattern | Inferred Triples (v1.1) |
|---|---|---|---|
| `R1_SUPPLY_CHAIN_PROPAGATION` | `owl:propertyChainAxiom` | `dependsOnSupplier(?a, ?b) ∧ isExposedToRisk(?b, ?r) → isIndirectlyExposedToRisk(?a, ?r)` | **39** |
| `R2_SUBSIDIARY_INHERITANCE` | `owl:propertyChainAxiom` | `isSubsidiaryOf(?a, ?p) ∧ isExposedToRisk(?p, ?r) → isIndirectlyExposedToRisk(?a, ?r)` | **14** |
| `R3_SYMMETRIC_COMPETITOR` | `owl:SymmetricProperty` | `isCompetitorOf(?a, ?b) → isCompetitorOf(?b, ?a)` | **22** |
| `R4_INVERSE_SUPPLIER` | `owl:inverseOf` | `dependsOnSupplier(?a, ?b) → isSupplierOf(?b, ?a)` | **35** |
| `R5_INVERSE_PARENT` | `owl:inverseOf` | `isSubsidiaryOf(?a, ?p) → hasParentCompany(?p, ?a)` | **6** |
| **Total Domain Object Inferences** | — | — | **116** |

### Explicit-vs.-Inferred Isolation & Parity Check
In Iteration 1, both directions of `isCompetitorOf`, all `isSupplierOf` edges, and 11 `isIndirectlyExposedToRisk` triples were written directly into the A-Box. In **KG v1.1**, we store zero explicit `isSupplierOf`, `hasParentCompany`, or `isIndirectlyExposedToRisk` triples, and store each competitor pair in one canonical direction only. In GraphDB, querying `FROM <http://www.ontotext.com/explicit>` (or `infer=false`) returns `0` indirect exposures for `CQ6`, while enabling `OWL2-RL` reasoning yields `11` companies.

To guarantee identical behavior when GraphDB is offline, `reasoning/symbolic.py` computes both the full `owlrl.OWLRL_Semantics` deductive closure and explicit SPARQL-equivalent rule derivations with premise provenance, asserting **exact set equality (`116 == 116`, `exact_match = true`)** between them.

---

## 3. Embedding Layer (PyKEEN Benchmark)

Using **PyKEEN 1.0** (Ali et al., 2021), we train and compare three foundational KGE architectures on the **entity-entity subgraph only** (explicitly excluding all `rdfs:Literal` values, blank-node `owl:Axiom` annotations, and `120+` `spectre:FinancialMetric` nodes so numeric nodes do not distort relational geometry):

1. **TransE** (Bordes et al., 2013): Models each relation as a vector translation in real space, scoring `-||h + r - t||_1` with `MarginRankingLoss`. TransE is parameter-efficient in small graphs but theoretically limited on symmetric relations (`isCompetitorOf`) and 1-to-N supply hubs.
2. **ComplEx** (Trouillon et al., 2016): Embeds entities and relations in complex space using the real part of the Hermitian dot product `Re(<h, r, conj(t)>)`, capable of representing both symmetric and antisymmetric relations. Trained with self-adversarial negative sampling (`NSSALoss`).
3. **RotatE** (Sun et al., 2019): Models each relation as a rotation in complex space (`t ≈ h ∘ r`, `|r_i| = 1`), scoring `-||h ∘ r - t||` with `NSSALoss`. RotatE simultaneously supports symmetry, antisymmetry, inversion, and relational composition — matching SPECTRE's ontology axioms.

### Evaluation Protocol & Baselines
Following best practices for link prediction evaluation (Rossi et al., 2021), we evaluate held-out edges across the four core analytical relations (`dependsOnSupplier`, `isCompetitorOf`, `isExposedToRisk`, `usesTechnology`; **134 target edges**) using **5-fold stratified cross-validation repeated across 3 random seeds (42, 101, 2026; 15 total evaluations per method)**. Every test entity is guaranteed to appear in the corresponding training fold (transductive evaluation). We report **filtered** head+tail **MRR, Hits@1, Hits@3, and Hits@10** (realistic tie-breaking, mean ± std) against three non-neural baselines on the exact same folds:

- **Baseline_Random:** Uniform random scoring over all entities.
- **Baseline_Popularity:** Ranks candidates by relation-specific head/tail frequency in the training fold (with global degree tie-breaker).
- **Baseline_CommonNeighbours:** Counts shared undirected 1-hop neighbors (with Adamic-Adar tie-breaker).

### Empirical Results (Saved in `reasoning/results/metrics_comparison.csv`)

| Method | Filtered MRR (mean ± std) | Hits@1 (mean ± std) | Hits@3 (mean ± std) | Hits@10 (mean ± std) |
|---|---:|---:|---:|---:|
| `Baseline_Random` | `0.0618 ± 0.0157` | `0.0187 ± 0.0127` | `0.0387 ± 0.0252` | `0.1062 ± 0.0445` |
| `Baseline_CommonNeighbours` | `0.2908 ± 0.0408` | `0.1388 ± 0.0342` | `0.3167 ± 0.0566` | `0.6853 ± 0.0725` |
| `Baseline_Popularity` | `0.4801 ± 0.0401` | `0.3001 ± 0.0560` | `0.5599 ± 0.0628` | `0.8350 ± 0.0512` |
| `ComplEx` (PyKEEN, dim=32) | `0.1717 ± 0.0616` | `0.0579 ± 0.0537` | `0.1673 ± 0.0731` | `0.4295 ± 0.0954` |
| `TransE` (PyKEEN, dim=32) | `0.5429 ± 0.0931` | `0.3535 ± 0.1292` | `0.6639 ± 0.1072` | `0.9121 ± 0.0507` |
| **`RotatE` (PyKEEN, dim=32)** | **`0.6803 ± 0.0485`** | **`0.5135 ± 0.0706`** | **`0.8219 ± 0.0612`** | **`0.9638 ± 0.0298`** |

### Honest Analysis & Small-Data Limitations
1. **Why `RotatE` won (`MRR = 0.6803`):** Complex-space rotation aligns with SPECTRE's mix of symmetric (`isCompetitorOf`) and directional/compositional (`dependsOnSupplier`, `isExposedToRisk`) predicates, outperforming `TransE` (`+0.137` MRR) and `Baseline_Popularity` (`+0.200` MRR).
2. **Why `Baseline_Popularity` (`0.4801`) is strong:** As Rossi et al. (2021) warn, hub-heavy graphs allow popularity alone to rank major suppliers (`TSMC`, `NVDA`, `INTC`) and frequent risks near the top. Including this baseline prevents over-claiming neural gains.
3. **Why `ComplEx` struggled (`0.1717`):** Bilinear complex dot products are prone to overfitting on 363 triples without heavy N3 regularization tuning, whereas distance/rotation constraints in TransE and RotatE regularize naturally.
4. **Small-graph caveat:** With only 98 entities, `Hits@10` covers >10% of the entire entity set and fold-to-fold variance remains ~0.04–0.09. Embedding scores are therefore statistically suggestive rather than authoritative.

---

## 4. Hybrid Combination & Epistemic Firewall (`reasoning/hybrid.py`)

We train the best-performing model (`RotatE`, dim=32, 160 epochs, seed=42) on the full 363-triple entity-entity subgraph and apply a **three-stage symbolic filter**:

1. **Ontology Type Filtering (`rdfs:domain` & `rdfs:range` + no self-loops):** Out of **38,416** possible `(h, r, t)` combinations across the 4 target relations, **36,334 (94.6%)** type-invalid pairs and **392** self-loops are eliminated immediately.
2. **Symbolic Deduplication:** **134** already `EXPLICIT` triples and **22** symbolically `INFERRED` triples (symmetric competitors) are dropped — logically entailed facts are never mislabeled as predictions.
3. **Calibrated Scoring & `NOT A FACT` Tagging:** The remaining **1,231** type-valid novel candidates are scored by `RotatE`, z-normalized against training positive scores via a logistic transform into `(0, 1)`, and saved to `reasoning/results/hybrid_predictions.json`.

### Illustrative Caution Case (Why Predictions ≠ Facts)
Among top `dependsOnSupplier` hypotheses, `RotatE` ranks `co:AAPL --[dependsOnSupplier]--> co:NVDA` (`rank #2`, calibrated score `0.060`) because Apple and NVIDIA sit in the same TSMC/AI/Technology neighborhood. In reality, Apple does not rely on NVIDIA GPUs for Mac/iPhone silicon. Because SPECTRE enforces a strict epistemic boundary, this candidate is displayed exclusively with a hatched vermilion **`PREDICTED · NOT A FACT`** stamp in the Reasoning Lab and is **never** passed to the LLM as confirmed evidence.

---

## References
- Ali, M., et al. (2021). *PyKEEN 1.0: A Python Library for Training and Evaluating Knowledge Graph Embeddings*. JMLR, 22(82), 1–6.
- Bordes, A., et al. (2013). *Translating Embeddings for Modeling Multi-relational Data*. NeurIPS 26.
- Motik, B., et al. (2012). *OWL 2 Web Ontology Language Profiles (Second Edition) — OWL 2 RL*. W3C Recommendation.
- Ontotext (2024). *GraphDB Documentation — Reasoning and Inferencing*.
- Rossi, A., et al. (2021). *Knowledge Graph Embedding for Link Prediction: A Comparative Analysis*. ACM TKDD, 15(2), Article 14.
- Sun, Z., et al. (2019). *RotatE: Knowledge Graph Embedding by Relational Rotation in Complex Space*. ICLR 2019.
- Trouillon, T., et al. (2016). *Complex Embeddings for Simple Link Prediction*. ICML, PMLR 48.
