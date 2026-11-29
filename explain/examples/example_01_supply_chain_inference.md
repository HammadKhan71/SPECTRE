# Example 1 — Multi-Hop Supply-Chain Contagion & OWL2-RL Property Chain Inference

**Question:** Which companies are indirectly exposed to China-US Geopolitical Tensions in the SPECTRE graph via symbolic reasoning even though no indirect exposure triple is stored explicitly?

**Intent:** `cq6_indirect_risk` | **Retrieval Strategy:** `template_sparql` | **Graph Backend:** `rdflib` | **Model:** `openai/gpt-oss-120b` (`temp=0.0`)

## 1. EXPLICIT Knowledge (Directly Stored in KG v1.1)
- **`[F2]` `[EXPLICIT]`** Advanced Micro Devices, Inc. depends on supplier Samsung Electronics Co., Ltd.  
  *Provenance:* AMD Form 10-K / datacenter memory supply disclosures (HBM/GDDR memory supplied by Samsung Electronics)
- **`[F3]` `[EXPLICIT]`** Samsung Electronics Co., Ltd. is directly exposed to China-US Geopolitical Tensions  
  *Provenance:* Samsung Electronics Annual Report (China semiconductor fab operations and US export control restrictions)
- **`[F5]` `[EXPLICIT]`** Alphabet Inc. depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F6]` `[EXPLICIT]`** Intel Corporation is directly exposed to China-US Geopolitical Tensions  
  *Provenance:* Intel Corporation FY2024 Form 10-K Item 1A (China revenue exposure and US export control licensing)
- **`[F8]` `[EXPLICIT]`** Amazon.com, Inc. depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F10]` `[EXPLICIT]`** Apple Inc. depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F12]` `[EXPLICIT]`** GE Aerospace depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F14]` `[EXPLICIT]`** Intel Corporation depends on supplier Taiwan Semiconductor Manufacturing Company Limited  
  *Provenance:* Intel Corporation FY2024 Form 10-K (Item 1A Risk Factors: reliance on third-party foundry TSMC for leading-edge compute tiles)
- **`[F15]` `[EXPLICIT]`** Taiwan Semiconductor Manufacturing Company Limited is directly exposed to China-US Geopolitical Tensions  
  *Provenance:* TSMC FY2024 Form 20-F Item 3.D (Risk Factors: cross-strait geopolitical tensions and export controls)
- **`[F17]` `[EXPLICIT]`** Meta Platforms, Inc. depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F19]` `[EXPLICIT]`** Microsoft Corporation depends on supplier Intel Corporation  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F21]` `[EXPLICIT]`** Mobileye Global Inc. is a subsidiary of Intel Corporation  
  *Provenance:* Intel Corporation FY2024 Form 10-K (majority-owned consolidated subsidiary)
- **`[F23]` `[EXPLICIT]`** NVIDIA Corporation depends on supplier Samsung Electronics Co., Ltd.  
  *Provenance:* NVIDIA Form 10-K / memory supply disclosures (GDDR/HBM memory and foundry supply from Samsung Electronics)
- **`[F25]` `[EXPLICIT]`** Tesla, Inc. depends on supplier Advanced Micro Devices, Inc.  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F26]` `[EXPLICIT]`** Advanced Micro Devices, Inc. is directly exposed to China-US Geopolitical Tensions  
  *Provenance:* AMD FY2024 Form 10-K Item 1A (US export restrictions on data-center GPUs to China)

## 2. INFERRED Knowledge (Logically Entailed by OWL 2 RL Symbolic Rules)
- **`[F1]` `[INFERRED]`** Advanced Micro Devices, Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Advanced Micro Devices, Inc. depends on supplier Samsung Electronics Co., Ltd.; Samsung Electronics Co., Ltd. is directly exposed to China-US Geopolitical Tensions
- **`[F4]` `[INFERRED]`** Alphabet Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Alphabet Inc. depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F7]` `[INFERRED]`** Amazon.com, Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Amazon.com, Inc. depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F9]` `[INFERRED]`** Apple Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Apple Inc. depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F11]` `[INFERRED]`** GE Aerospace is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): GE Aerospace depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F13]` `[INFERRED]`** Intel Corporation is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Intel Corporation depends on supplier Taiwan Semiconductor Manufacturing Company Limited; Taiwan Semiconductor Manufacturing Company Limited is directly exposed to China-US Geopolitical Tensions
- **`[F16]` `[INFERRED]`** Meta Platforms, Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Meta Platforms, Inc. depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F18]` `[INFERRED]`** Microsoft Corporation is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Microsoft Corporation depends on supplier Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F20]` `[INFERRED]`** Mobileye Global Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R2_SUBSIDIARY_INHERITANCE (owl:propertyChainAxiom (isSubsidiaryOf o isExposedToRisk)): Mobileye Global Inc. is a subsidiary of Intel Corporation; Intel Corporation is directly exposed to China-US Geopolitical Tensions
- **`[F22]` `[INFERRED]`** NVIDIA Corporation is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): NVIDIA Corporation depends on supplier Samsung Electronics Co., Ltd.; Samsung Electronics Co., Ltd. is directly exposed to China-US Geopolitical Tensions
- **`[F24]` `[INFERRED]`** Tesla, Inc. is indirectly exposed to China-US Geopolitical Tensions  
  *Derivation:* R1_SUPPLY_CHAIN_PROPAGATION (owl:propertyChainAxiom (dependsOnSupplier o isExposedToRisk)): Tesla, Inc. depends on supplier Advanced Micro Devices, Inc.; Advanced Micro Devices, Inc. is directly exposed to China-US Geopolitical Tensions

## 3. Multi-Hop Reasoning Paths
- **(2 hops)** `Advanced Micro Devices, Inc. depends on supplier Samsung Electronics Co., Ltd. -> Samsung Electronics Co., Ltd. is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Alphabet Inc. depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Amazon.com, Inc. depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Apple Inc. depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `GE Aerospace depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Intel Corporation depends on supplier Taiwan Semiconductor Manufacturing Company Limited -> Taiwan Semiconductor Manufacturing Company Limited is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Meta Platforms, Inc. depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`
- **(2 hops)** `Microsoft Corporation depends on supplier Intel Corporation -> Intel Corporation is directly exposed to China-US Geopolitical Tensions ==> INFERRED (R1_SUPPLY_CHAIN_PROPAGATION)`

## 4. PREDICTED Hypotheses (KG Embedding Model — NOT CONFIRMED FACTS)
- *(No embedding hypotheses attached)*

## 5. GENERATED Text (LLM Natural-Language Answer with Inline Citations)

**Companies that are *indirectly* exposed to the “China‑US Geopolitical Tensions” risk only through inferred (symbolic‑reasoning) triples – i.e., the graph contains no explicit “indirectly‑exposed” assertion for them**:

| Company | Reason for indirect exposure (inferred) | Evidence |
|---------|------------------------------------------|----------|
| Advanced Micro Devices, Inc. (AMD) | Depends on supplier **Samsung Electronics** (directly exposed) → indirect exposure via supply‑chain propagation (R1_SUPPLY_CHAIN_PROPAGATION) | [F1] (inferred) – based on [F2] (explicit dependency) & [F3] (Samsung’s direct exposure) |
| Alphabet Inc. (Google) | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F4] (inferred) – based on [F5] & [F6] |
| Amazon.com, Inc. | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F7] (inferred) – based on [F8] & [F6] |
| Apple Inc. | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F9] (inferred) – based on [F10] & [F6] |
| GE Aerospace | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F11] (inferred) – based on [F12] & [F6] |
| Intel Corporation | Depends on supplier **TSMC** (directly exposed) → indirect exposure via supply‑chain propagation (Intel is itself directly exposed, but the indirect link is inferred) | [F13] (inferred) – based on [F14] & [F15] |
| Meta Platforms, Inc. | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F16] (inferred) – based on [F17] & [F6] |
| Microsoft Corporation | Depends on supplier **Intel** (directly exposed) → indirect exposure via supply‑chain propagation | [F18] (inferred) – based on [F19] & [F6] |
| Mobileye Global Inc. | Subsidiary of **Intel** (directly exposed) → indirect exposure via subsidiary inheritance (R2_SUBSIDIARY_INHERITANCE) | [F20] (inferred) – based on [F21] & [F6] |
| NVIDIA Corporation | Depends on supplier **Samsung Electronics** (directly exposed) → indirect exposure via supply‑chain propagation | [F22] (inferred) – based on [F23] & [F3] |
| Tesla, Inc. | Depends on supplier **AMD** (directly exposed) → indirect exposure via supply‑chain propagation | [F24] (inferred) – based on [F25] & [F26] |

All of the above indirect‑exposure statements are **inferred** by the KG’s OWL 2 RL rules (property‑chain axioms R1_SUPPLY_CHAIN_PROPAGATION or R2_SUBSIDIARY_INHERITANCE) and there is **no explicit triple** asserting “*X* is indirectly exposed to China‑US Geopolitical Tensions” for any of these companies.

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

SELECT DISTINCT ?company ?companyName ?riskLabel
WHERE {
    ?company rdf:type spectre:Company ;
             rdfs:label ?companyName ;
             spectre:isIndirectlyExposedToRisk risk:RISK_CHINA_GEOPOLITICAL .
    risk:RISK_CHINA_GEOPOLITICAL rdfs:label ?riskLabel .
}
ORDER BY ?companyName
LIMIT 40
```
