# Example 4 — Insufficient-Evidence Gate & Redaction Behavior (Out-of-Scope Entity)

**Question:** Which suppliers does SpaceX depend on, and what financial risks affect it?

**Intent:** `entity_suppliers` | **Retrieval Strategy:** `template_sparql` | **Graph Backend:** `rdflib` | **Model:** `openai/gpt-oss-120b` (`temp=0.0`)

## Insufficient-Evidence Gate Triggered (NO EVIDENCE ON FILE)
- **Gate Reason:** `OUT_OF_SCOPE_ENTITY`
- **Missing Items:** SpaceX

### System Response (Deterministic Gate — LLM Short-Circuited)
> NO EVIDENCE ON FILE: The entity or subject referenced (SpaceX) is not present in the SPECTRE knowledge graph. Only the 20 tracked public companies, 6 verified subsidiaries, and linked financial risks/events are on file.

### Nearest Known Entities in SPECTRE KG
- `co:GE` — **GE Aerospace** (Company)
- `sector:Healthcare` — **Healthcare** (Sector)
- `co:TSLA` — **Tesla, Inc.** (Company)
- `co:GOOGL` — **Alphabet Inc.** (Company)
- `co:INSTAGRAM` — **Instagram, LLC** (Company)
- `co:AAPL` — **Apple Inc.** (Company)
