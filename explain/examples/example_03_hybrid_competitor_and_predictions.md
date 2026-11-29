# Example 3 — Symmetric Competitor Inference vs. Embedding Link Predictions (NOT A FACT)

**Question:** Which high-severity financial risks create indirect competitive risk pressure on Intel Corporation through symmetric competitor relationships, and what potential unstated links does the embedding model predict?

**Intent:** `cq7_competitor_risk` | **Retrieval Strategy:** `template_sparql` | **Graph Backend:** `rdflib` | **Model:** `openai/gpt-oss-120b` (`temp=0.0`)

## 1. EXPLICIT Knowledge (Directly Stored in KG v1.1)
- **`[F2]` `[EXPLICIT]`** Advanced Micro Devices, Inc. is directly exposed to China-US Geopolitical Tensions (severity: high)  
  *Provenance:* AMD FY2024 Form 10-K Item 1A (US export restrictions on data-center GPUs to China)
- **`[F3]` `[EXPLICIT]`** Advanced Micro Devices, Inc. is directly exposed to Semiconductor Supply Shortage (severity: high)  
  *Provenance:* AMD FY2024 Form 10-K Item 1A (dependence on single-source third-party wafer foundry)
- **`[F5]` `[EXPLICIT]`** NVIDIA Corporation is directly exposed to China-US Geopolitical Tensions (severity: high)  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F6]` `[EXPLICIT]`** NVIDIA Corporation is directly exposed to Semiconductor Supply Shortage (severity: high)  
  *Provenance:* NVIDIA FY2025 Form 10-K Item 1A (CoWoS advanced packaging and foundry supply constraints)
- **`[F8]` `[EXPLICIT]`** Samsung Electronics Co., Ltd. is directly exposed to China-US Geopolitical Tensions (severity: high)  
  *Provenance:* Samsung Electronics Annual Report (China semiconductor fab operations and US export control restrictions)
- **`[F9]` `[EXPLICIT]`** Samsung Electronics Co., Ltd. is directly exposed to Semiconductor Supply Shortage (severity: high)  
  *Provenance:* Samsung Electronics Annual Report (HBM/foundry supply chain bottlenecks)
- **`[F11]` `[EXPLICIT]`** Taiwan Semiconductor Manufacturing Company Limited is directly exposed to China-US Geopolitical Tensions (severity: high)  
  *Provenance:* TSMC FY2024 Form 20-F Item 3.D (Risk Factors: cross-strait geopolitical tensions and export controls)
- **`[F12]` `[EXPLICIT]`** Taiwan Semiconductor Manufacturing Company Limited is directly exposed to Semiconductor Supply Shortage (severity: high)  
  *Provenance:* TSMC FY2024 Form 20-F Item 3.D (leading-edge lithography equipment and wafer capacity constraints)

## 2. INFERRED Knowledge (Logically Entailed by OWL 2 RL Symbolic Rules)
- **`[F1]` `[INFERRED]`** Intel Corporation is a competitor of Advanced Micro Devices, Inc.  
  *Derivation:* R3_SYMMETRIC_COMPETITOR (owl:SymmetricProperty (spectre:isCompetitorOf)): Advanced Micro Devices, Inc. is competitor of Intel Corporation
- **`[F4]` `[INFERRED]`** Intel Corporation is a competitor of NVIDIA Corporation  
  *Derivation:* R3_SYMMETRIC_COMPETITOR (owl:SymmetricProperty (spectre:isCompetitorOf)): NVIDIA Corporation is competitor of Intel Corporation
- **`[F7]` `[INFERRED]`** Intel Corporation is a competitor of Samsung Electronics Co., Ltd.  
  *Derivation:* R3_SYMMETRIC_COMPETITOR (owl:SymmetricProperty (spectre:isCompetitorOf)): Samsung Electronics Co., Ltd. is competitor of Intel Corporation
- **`[F10]` `[INFERRED]`** Intel Corporation is a competitor of Taiwan Semiconductor Manufacturing Company Limited  
  *Derivation:* R3_SYMMETRIC_COMPETITOR (owl:SymmetricProperty (spectre:isCompetitorOf)): Taiwan Semiconductor Manufacturing Company Limited is competitor of Intel Corporation

## 3. Multi-Hop Reasoning Paths
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Advanced Micro Devices, Inc. --[isExposedToRisk]--> China-US Geopolitical Tensions`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Advanced Micro Devices, Inc. --[isExposedToRisk]--> Semiconductor Supply Shortage`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> NVIDIA Corporation --[isExposedToRisk]--> China-US Geopolitical Tensions`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> NVIDIA Corporation --[isExposedToRisk]--> Semiconductor Supply Shortage`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Samsung Electronics Co., Ltd. --[isExposedToRisk]--> China-US Geopolitical Tensions`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Samsung Electronics Co., Ltd. --[isExposedToRisk]--> Semiconductor Supply Shortage`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Taiwan Semiconductor Manufacturing Company Limited --[isExposedToRisk]--> China-US Geopolitical Tensions`
- **(2 hops)** `Intel Corporation --[isCompetitorOf]--> Taiwan Semiconductor Manufacturing Company Limited --[isExposedToRisk]--> Semiconductor Supply Shortage`

## 4. PREDICTED Hypotheses (KG Embedding Model — NOT CONFIRMED FACTS)
- **`[P_ISCO_05]` `[PREDICTED — NOT A FACT]`** Apple Inc. `--[isCompetitorOf]-->` Intel Corporation (model=`RotatE`, calibrated_score=`0.115`, rank=`5`)
- **`[P_DEPE_03]` `[PREDICTED — NOT A FACT]`** Intel Corporation `--[dependsOnSupplier]-->` Samsung Electronics Co., Ltd. (model=`RotatE`, calibrated_score=`0.051`, rank=`3`)
- **`[P_DEPE_04]` `[PREDICTED — NOT A FACT]`** Tesla, Inc. `--[dependsOnSupplier]-->` Intel Corporation (model=`RotatE`, calibrated_score=`0.035`, rank=`4`)

## 5. GENERATED Text (LLM Natural-Language Answer with Inline Citations)

**Indirect competitive‑risk pressure on Intel Corporation**

| High‑severity risk | Competitor that bears the risk (via symmetric competition) | KG provenance (risk) | Competitor link (symmetric) |
|--------------------|------------------------------------------------------------|----------------------|------------------------------|
| China‑US Geopolitical Tensions (high) | Advanced Micro Devices, Inc. (AMD) | [F2] (explicit) | [F1] – inferred symmetric *isCompetitorOf* relationship |
| Semiconductor Supply Shortage (high) | Advanced Micro Devices, Inc. (AMD) | [F3] (explicit) | [F1] – inferred |
| China‑US Geopolitical Tensions (high) | NVIDIA Corporation | [F5] (explicit) | [F4] – inferred symmetric *isCompetitorOf* |
| Semiconductor Supply Shortage (high) | NVIDIA Corporation | [F6] (explicit) | [F4] – inferred |
| China‑US Geopolitical Tensions (high) | Samsung Electronics Co., Ltd. | [F8] (explicit) | [F7] – inferred symmetric *isCompetitorOf* |
| Semiconductor Supply Shortage (high) | Samsung Electronics Co., Ltd. | [F9] (explicit) | [F7] – inferred |
| China‑US Geopolitical Tensions (high) | Taiwan Semiconductor Manufacturing Company Limited (TSMC) | [F11] (explicit) | [F10] – inferred symmetric *isCompetitorOf* |
| Semiconductor Supply Shortage (high) | Taiwan Semiconductor Manufacturing Company Limited (TSMC) | [F12] (explicit) | [F10] – inferred |

*Reasoning*: Intel’s symmetric competitor links (derived via the OWL SymmetricProperty rule R3_SYMMETRIC_COMPETITOR) connect Intel to each of the four rivals listed above ([F1], [F4], [F7], [F10]). Each rival is explicitly exposed to the two high‑severity risks ([F2]–[F12]). Through the two‑hop paths (e.g., Intel → AMD → China‑US Geopolitical Tensions) the risks propagate as indirect competitive pressure on Intel (see the multi‑hop reasoning paths).

---

### Embedding‑model predicted (unverified) links

| Predicted link | Relation | Model & score | Status |
|----------------|----------|---------------|--------|
| Apple Inc. → Intel Corporation | **isCompetitorOf** | RotatE, calibrated_score = 0.115 (rank 5) | **[P_ISCO_05] – predicted, not a confirmed fact** |
| Intel Corporation → Samsung Electronics Co., Ltd. | **dependsOnSupplier** | RotatE, calibrated_score = 0.051 (rank 3) | **[P_DEPE_03] – predicted, not a confirmed fact** |
| Tesla Inc. → Intel Corporation | **dependsOnSupplier** | RotatE, calibrated_score = 0.035 (rank 4) | **[P_DEPE_04] – predicted, not a confirmed fact** |

These predictions are hypotheses generated by the KG embedding model and have not been validated in the SPECTRE knowledge graph. They should be treated as potential, unverified connections.

## 6. Executed SPARQL Query
```sparql
PREFIX spectre:   <http://spectre.kg/ontology#>
PREFIX co:        <http://spectre.kg/company/>
PREFIX stock:     <http://spectre.kg/stock/>
PREFIX sector:    <http://spectre.kg/sector/>
PREFIX industry:  <http://spectre.kg/industry/>
PREFIX risk:      <http://spectre.kg/risk/>
PREFIX metric:    <http://spectre.kg/metric/>
PREFIX event:     <http://spectre.kg/event/>
PREFIX exec:      <http://spectre.kg/executive/>
PREFIX region:    <http://spectre.kg/region/>
PREFIX tech:      <http://spectre.kg/technology/>
PREFIX portfolio: <http://spectre.kg/portfolio/>
PREFIX reg:       <http://spectre.kg/regulator/>
PREFIX rdf:       <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs:      <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:       <http://www.w3.org/2002/07/owl#>
PREFIX xsd:       <http://www.w3.org/2001/XMLSchema#>

SELECT DISTINCT ?company ?companyName ?competitor ?competitorName ?risk ?riskLabel ?severity
WHERE {
    VALUES ?company { co:INTC }

    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:isCompetitorOf ?competitor .
    ?competitor rdfs:label ?competitorName ;
                spectre:isExposedToRisk ?risk .
    ?risk rdfs:label ?riskLabel ;
          spectre:riskSeverity ?severity .
    FILTER (?severity = "high")
}
ORDER BY ?companyName ?competitorName ?riskLabel
LIMIT 40
```
