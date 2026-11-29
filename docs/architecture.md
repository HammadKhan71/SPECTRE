# SPECTRE Iteration 2 — System Architecture

## End-to-End Pipeline

```mermaid
flowchart LR
    U["User / Evaluator Question"] --> L["Entity & Intent Linker<br/>(linking.py)"]
    L --> R["Hybrid KG Retriever<br/>(Template SPARQL + Validated LLM-SPARQL<br/>+ Multi-Hop BFS Paths)"]
    R --> GS["Graph Store<br/>GraphDB OWL2-RL (Primary)<br/>or In-Process rdflib + owlrl (Fallback)"]
    GS --> SYM["Symbolic Layer<br/>EXPLICIT + INFERRED<br/>(Rule Provenance)"]
    GS --> EMB["PyKEEN Hybrid Layer<br/>PREDICTED Hypotheses<br/>(Ontology-Filtered, NOT A FACT)"]
    SYM --> GATE{"Insufficient-Evidence<br/>Gate (gate.py)"}
    GATE -- "Blocked (OOS / Missing Slot)" --> REDACT["Redaction Response<br/>NO EVIDENCE ON FILE +<br/>Nearest Known Entities"]
    GATE -- "Confirmed Facts Present" --> LLM["Provider-Agnostic LLM<br/>(Gemini / OpenAI-Compat / Ollama)<br/>Temp = 0.0, Prompts in prompts/"]
    LLM --> UI["Case File Frontend (Single Process)<br/>Generated Prose + [F#] Citations +<br/>Evidence Ledger + 3D Contagion Pulse +<br/>Glass-Box Viva Drawer"]
    EMB -. "Separate Hypothesis Channel" .-> UI
```

## Epistemic Provenance Layers

| Layer | Tag | Source / Mechanism | Fed as Confirmed Fact to LLM? | Visual Treatment in UI |
|---|---|---|---|---|
| **Explicit** | `EXPLICIT` | Stored directly in `spectre_kg_v1.1.ttl` with `owl:Axiom` + `dcterms:source` | Yes (`[F#]`) | Solid ink rule + oxidized green stamp |
| **Inferred** | `INFERRED` | Logically entailed by OWL 2 RL (`owl:propertyChainAxiom`, `owl:SymmetricProperty`, `owl:inverseOf`) | Yes (`[F#]` + rule ID & premises) | Dashed ochre border + derivation rule badge |
| **Predicted** | `PREDICTED` | PyKEEN KGE scoring filtered by ontology `rdfs:domain`/`rdfs:range` and deduplicated against Explicit+Inferred | **Never** (separate hypothesis channel) | Diagonal hatched fill + score + vermilion `NOT A FACT` stamp |
| **Generated** | `GENERATED` | LLM prose synthesized strictly from `[F#]` facts at `temperature=0.0` | Output layer | Italic Fraunces editorial block with clickable `[F#]` chips |
