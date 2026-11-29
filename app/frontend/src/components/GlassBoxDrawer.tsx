import React, { useEffect, useState } from 'react';
import type { AskResponse, GlassBoxInfo } from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
  askResult: AskResponse | null;
  lastGlassBox: GlassBoxInfo | null;
  onEditInSparqlLab?: (sparql: string, title?: string) => void;
}

export const GlassBoxDrawer: React.FC<Props> = ({ open, onClose, askResult, lastGlassBox, onEditInSparqlLab }) => {
  const [copiedKey, setCopiedKey] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const gb = askResult?.glass_box || lastGlassBox;

  const copyText = (label: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(''), 1800);
    });
  };

  return (
    <div className="glassbox-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Glass-Box Viva Audit Drawer">
      <div className="glassbox-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header-bar" style={{ marginBottom: '1rem' }}>
          <div>
            <div className="sheet-filing-label">QUERY INSPECTOR</div>
            <h2 className="sheet-title" style={{ fontSize: '1.45rem' }}>Glass-Box Inspection</h2>
          </div>
          <button className="ctrl-btn" onClick={onClose}>Close</button>
        </div>

        {!gb ? (
          <p className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            No query executed yet. Ask a question in the Case File to inspect the exact SPARQL query, retrieved triples, prompt, model, and latency.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div className="hero-metrics-strip" style={{ width: '100%', flexWrap: 'wrap' }}>
              <div className="hero-metric" style={{ flex: 1 }}>
                <div className="hero-metric-val" style={{ fontSize: '0.92rem' }}>{gb.model}</div>
                <div className="hero-metric-label">Language model</div>
              </div>
              <div className="hero-metric" style={{ flex: 1 }}>
                <div className="hero-metric-val" style={{ fontSize: '0.92rem' }}>{gb.llm_latency_ms} ms</div>
                <div className="hero-metric-label">Response time</div>
              </div>
              <div className="hero-metric" style={{ flex: 1 }}>
                <div className="hero-metric-val" style={{ fontSize: '0.92rem' }}>{gb.graph_backend || 'rdflib'}</div>
                <div className="hero-metric-label">Graph backend</div>
              </div>
            </div>

            {askResult && (
              <div>
                <div className="sheet-filing-label" style={{ marginBottom: '0.35rem' }}>
                  1. RETRIEVAL STRATEGY &amp; GATE STATUS
                </div>
                <div className="code-block">
                  {`Intent:   ${askResult.intent}\nStrategy: ${askResult.retrieval_strategy}\nGate:     ${askResult.gate_reason} (insufficient_evidence=${askResult.insufficient_evidence})\nFacts:    ${askResult.facts.length} confirmed (${askResult.facts.filter((f) => f.status === 'EXPLICIT').length} explicit, ${askResult.facts.filter((f) => f.status === 'INFERRED').length} inferred)`}
                </div>
              </div>
            )}

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span className="sheet-filing-label">2. EXECUTED SPARQL 1.1 QUERY</span>
                {gb.sparql_executed && (
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {onEditInSparqlLab && (
                      <button
                        type="button"
                        className="graph-mini-btn on-explicit"
                        onClick={() => onEditInSparqlLab(gb.sparql_executed || '', askResult?.question)}
                      >
                        EDIT &amp; RUN LIVE →
                      </button>
                    )}
                    <button
                      type="button"
                      className="graph-mini-btn"
                      onClick={() => copyText('sparql', gb.sparql_executed || '')}
                    >
                      {copiedKey === 'sparql' ? 'COPIED ✓' : 'COPY FOR GRAPHDB'}
                    </button>
                  </div>
                )}
              </div>
              <pre className="code-block">{gb.sparql_executed || '(No SPARQL executed — gate short-circuited or LLM-only mode)'}</pre>
              {gb.llm_sparql_validation_notes && gb.llm_sparql_validation_notes.length > 0 && (
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--inferred)', marginTop: '0.35rem' }}>
                  Validator notes: {gb.llm_sparql_validation_notes.join(' | ')}
                </div>
              )}
            </div>

            {askResult && askResult.facts.length > 0 && (
              <div>
                <div className="sheet-filing-label" style={{ marginBottom: '0.35rem' }}>
                  3. RAW RETRIEVED TRIPLES ({askResult.facts.length})
                </div>
                <pre className="code-block" style={{ maxHeight: '200px' }}>
                  {JSON.stringify(
                    askResult.facts.map((f) => ({
                      id: f.id,
                      status: f.status,
                      s: f.subject,
                      p: f.predicate,
                      o: f.object,
                      provenance: f.provenance,
                    })),
                    null,
                    2,
                  )}
                </pre>
              </div>
            )}

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="sheet-filing-label">4. FULL PROMPT SENT TO LLM</span>
                <button
                  type="button"
                  className="graph-mini-btn"
                  onClick={() => copyText('prompt', gb.prompt_sent || '')}
                >
                  {copiedKey === 'prompt' ? 'COPIED ✓' : 'COPY PROMPT'}
                </button>
              </div>
              <pre className="code-block" style={{ maxHeight: '260px' }}>{gb.prompt_sent}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
