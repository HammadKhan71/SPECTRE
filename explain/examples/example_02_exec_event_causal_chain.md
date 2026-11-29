# Example 2 — 4-Class Multi-Hop Executive-to-Market-Event Causal Chain

**Question:** For CEO Jensen Huang, which financial risks directly affect the company he leads, and what market events triggered those risks?

**Intent:** `cq3_exec_risk_event` | **Retrieval Strategy:** `template_sparql` | **Graph Backend:** `rdflib` | **Model:** `openai/gpt-oss-120b` (`temp=0.0`)

## 1. EXPLICIT Knowledge (Directly Stored in KG v1.1)
- **`[F1]` `[EXPLICIT]`** NVIDIA Corporation is led by CEO Jensen Huang  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F2]` `[EXPLICIT]`** NVIDIA Corporation is directly exposed to China-US Geopolitical Tensions  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F3]` `[EXPLICIT]`** China-US Geopolitical Tensions was triggered by US China Chip Export Restrictions (2022-10-07)  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F4]` `[EXPLICIT]`** NVIDIA Corporation is directly exposed to Semiconductor Supply Shortage  
  *Provenance:* NVIDIA FY2025 Form 10-K Item 1A (CoWoS advanced packaging and foundry supply constraints)
- **`[F5]` `[EXPLICIT]`** Semiconductor Supply Shortage was triggered by COVID-19 Global Supply Chain Disruption (2020-03-11)  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F6]` `[EXPLICIT]`** Semiconductor Supply Shortage was triggered by CHIPS and Science Act 2022 (2022-08-09)  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)
- **`[F7]` `[EXPLICIT]`** Semiconductor Supply Shortage was triggered by US China Chip Export Restrictions (2022-10-07)  
  *Provenance:* SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)

## 2. INFERRED Knowledge (Logically Entailed by OWL 2 RL Symbolic Rules)
- *(No inferred triples needed for this query)*

## 3. Multi-Hop Reasoning Paths
- **(3 hops)** `Jensen Huang -> NVIDIA Corporation -> China-US Geopolitical Tensions -> US China Chip Export Restrictions (2022-10-07)`
- **(3 hops)** `Jensen Huang -> NVIDIA Corporation -> Semiconductor Supply Shortage -> COVID-19 Global Supply Chain Disruption (2020-03-11)`
- **(3 hops)** `Jensen Huang -> NVIDIA Corporation -> Semiconductor Supply Shortage -> CHIPS and Science Act 2022 (2022-08-09)`
- **(3 hops)** `Jensen Huang -> NVIDIA Corporation -> Semiconductor Supply Shortage -> US China Chip Export Restrictions (2022-10-07)`

## 4. PREDICTED Hypotheses (KG Embedding Model — NOT CONFIRMED FACTS)
- *(No embedding hypotheses attached)*

## 5. GENERATED Text (LLM Natural-Language Answer with Inline Citations)

**CEO Jensen Huang → NVIDIA Corporation** – Jensen Huang is the CEO of NVIDIA Corporation [ F1 ].

### Direct financial risks to NVIDIA (and therefore to Jensen Huang’s company)

| Risk | How the risk is linked to NVIDIA | Triggering market event(s) |
|------|----------------------------------|----------------------------|
| **China‑US Geopolitical Tensions** | NVIDIA is *directly exposed* to this risk [ F2 ] | **US China Chip Export Restrictions** (10 Oct 2022) — the geopolitical tension was *triggered* by this export restriction [ F3 ] |
| **Semiconductor Supply Shortage** | NVIDIA is *directly exposed* to this risk [ F4 ] | • **COVID‑19 Global Supply Chain Disruption** (11 Mar 2020) — triggered the shortage [ F5 ] <br>• **CHIPS and Science Act 2022** (9 Aug 2022) — triggered the shortage [ F6 ] <br>• **US China Chip Export Restrictions** (10 Oct 2022) — also triggered the shortage [ F7 ] |

**Summary**

- The two financial risks that directly affect the company led by Jensen Huang are **China‑US Geopolitical Tensions** and **Semiconductor Supply Shortage**.
- These risks stem from three market events: the **US China Chip Export Restrictions** (affecting both risks), the **COVID‑19 Global Supply Chain Disruption**, and the **CHIPS and Science Act 2022** (both affecting the semiconductor shortage).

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

SELECT DISTINCT ?executive ?executiveName ?executiveRole ?company ?companyName ?risk ?riskLabel ?marketEvent ?marketEventLabel ?eventDate
WHERE {
    VALUES ?executive { exec:EXEC_JENSEN }

    
    ?executive rdf:type spectre:Executive ;
               spectre:executiveName ?executiveName ;
               spectre:executiveRole ?executiveRole .
    ?company   spectre:hasExecutive ?executive ;
               rdfs:label ?companyName ;
               spectre:isExposedToRisk ?risk .
    ?risk      rdfs:label ?riskLabel ;
               spectre:triggeredBy ?marketEvent .
    ?marketEvent rdfs:label ?marketEventLabel ;
                 spectre:eventDate ?eventDate .
}
ORDER BY ?executiveName ?riskLabel ?eventDate
LIMIT 40
```
