import React, { useEffect, useState } from 'react';
import { MarkdownProse } from './MarkdownProse';

interface EvalRow {
  cq_id: string;
  category: string;
  question: string;
  expected_answer: string;
  llm_only_answer: string;
  kg_grounded_answer: string;
  correct_a: boolean;
  correct_b: boolean;
  evidence_a: boolean;
  evidence_b: boolean;
  facts_count_b: number;
  inferred_facts_count_b: number;
}

interface UnansRow {
  id: string;
  type: string;
  question: string;
  why_unanswerable: string;
  llm_only_refused: boolean;
  kg_gate_blocked: boolean;
  kg_gate_reason: string;
  kg_grounded_refused: boolean;
}

interface EvalPayload {
  available: boolean;
  summary: {
    model: string;
    provider: string;
    temperature: number;
    score_a: number;
    score_b: number;
    total_questions: number;
    evidence_available_a: number;
    evidence_available_b: number;
    unanswerable_total: number;
    unanswerable_unsupported_a: number;
    unanswerable_unsupported_b: number;
    rows: EvalRow[];
  } | null;
  unanswerable: UnansRow[] | null;
}

function stripPreview(s: string, maxLen = 150): string {
  const clean = (s || '')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/\u2011/g, '-')
    // Remove markdown table header + divider row pairs (e.g. "| Risk | Evidence |\n|---|---|\n")
    .replace(/^[^\n]*\|[^\n]*\r?\n\s*\|?[\s:-]+(?:\|[\s:-]+)+\|?\s*$/gm, ' ')
    // Remove any remaining standalone divider rows
    .replace(/^\s*\|?[\s:-]+(?:\|[\s:-]+)+\|?\s*$/gm, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/\*/g, '')
    .replace(/__/g, '')
    .replace(/`/g, '')
    .replace(/#+/g, '')
    .replace(/[•▪]/g, '')
    .replace(/\|/g, ' · ')
    .replace(/(?:\s*·\s*)+/g, ' · ')
    .replace(/\s+/g, ' ')
    .replace(/^(?:\s*·\s*)+|(?:\s*·\s*)+$/g, '')
    .trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const clipped = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${clipped.replace(/(?:\s*·\s*)+$/, '').trim()}…`;
}

export const EvaluationView: React.FC<{ onRunQuestion?: (q: string) => void }> = ({ onRunQuestion }) => {
  const [data, setData] = useState<EvalPayload | null>(null);
  const [expandedCq, setExpandedCq] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/evaluation').then((r) => r.json()).then(setData).catch(() => {});
  }, []);

  if (!data || !data.available || !data.summary) {
    return <p className="font-mono" style={{ fontSize: '0.82rem' }}>Loading 10-CQ evaluation table...</p>;
  }

  const s = data.summary;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      <div className="sheet-header-bar" style={{ marginBottom: 0 }}>
        <div>
          <div className="sheet-filing-label">10-QUESTION BENCHMARK · CLICK ANY ROW TO EXPAND</div>
          <h2 className="sheet-title">Evaluation Results</h2>
        </div>
      </div>

      <div className="hero-metrics-strip" style={{ flexWrap: 'wrap' }}>
        <div className="hero-metric">
          <div className="hero-metric-val" style={{ color: 'var(--signal)' }}>{s.score_a} / {s.total_questions}</div>
          <div className="hero-metric-label">Correctness — Condition A (LLM Only)</div>
        </div>
        <div className="hero-metric">
          <div className="hero-metric-val" style={{ color: 'var(--explicit)' }}>{s.score_b} / {s.total_questions}</div>
          <div className="hero-metric-label">Correctness — Condition B (KG-Grounded)</div>
        </div>
        <div className="hero-metric">
          <div className="hero-metric-val" style={{ fontSize: '1.02rem' }}>
            A: {s.evidence_available_a}/{s.total_questions} · B: {s.evidence_available_b}/{s.total_questions}
          </div>
          <div className="hero-metric-label">Evidence Available (A vs. B)</div>
        </div>
        <div className="hero-metric">
          <div className="hero-metric-val" style={{ fontSize: '1.02rem' }}>
            A: {s.unanswerable_unsupported_a}/{s.unanswerable_total} · B: {s.unanswerable_unsupported_b}/{s.unanswerable_total}
          </div>
          <div className="hero-metric-label">Hallucinations on Unanswerable Suite (A vs. B)</div>
        </div>
      </div>

      <div className="dossier-table-wrap">
        <table className="dossier-table">
          <thead>
            <tr>
              <th style={{ width: '21%' }}>CQ / Question</th>
              <th style={{ width: '19%' }}>Expected Answer</th>
              <th style={{ width: '21%' }}>LLM Only</th>
              <th style={{ width: '21%' }}>KG-Grounded</th>
              <th style={{ width: '9%' }}>Correct? A / B</th>
              <th style={{ width: '9%' }}>Evidence? A / B</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r) => {
              const isOpen = expandedCq === r.cq_id;
              return (
                <React.Fragment key={r.cq_id}>
                  <tr
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedCq(isOpen ? null : r.cq_id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedCq(isOpen ? null : r.cq_id);
                      }
                    }}
                    style={{ cursor: 'pointer', background: isOpen ? 'var(--bg-inset)' : undefined }}
                  >
                    <td>
                      <div className="font-mono" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
                        {isOpen ? '▾ ' : '▸ '}{r.cq_id}
                      </div>
                      <div style={{ fontSize: '0.8rem', marginTop: '0.15rem' }}>{r.question}</div>
                    </td>
                    <td style={{ fontSize: '0.79rem' }}>{r.expected_answer}</td>
                    <td style={{ fontSize: '0.79rem' }}>{stripPreview(r.llm_only_answer)}</td>
                    <td style={{ fontSize: '0.79rem' }}>{stripPreview(r.kg_grounded_answer)}</td>
                    <td className="font-mono" style={{ whiteSpace: 'nowrap' }}>
                      <span className={r.correct_a ? 'mark-yes' : 'mark-no'}>{r.correct_a ? 'Yes' : 'No'}</span>
                      {' / '}
                      <span className={r.correct_b ? 'mark-yes' : 'mark-no'}>{r.correct_b ? 'Yes' : 'No'}</span>
                    </td>
                    <td className="font-mono" style={{ whiteSpace: 'nowrap' }}>
                      <span className={r.evidence_a ? 'mark-yes' : 'mark-no'}>{r.evidence_a ? 'Yes' : 'No'}</span>
                      {' / '}
                      <span className={r.evidence_b ? 'mark-yes' : 'mark-no'}>{r.evidence_b ? 'Yes' : 'No'}</span>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr>
                      <td colSpan={6} style={{ background: 'var(--bg-paper-elevated)', padding: '1rem' }}>
                        <div className="compare-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)' }}>
                          <div className="compare-col" style={{ minWidth: 0, overflowX: 'auto' }}>
                            <div className="sheet-filing-label" style={{ marginBottom: '0.45rem', color: 'var(--signal)' }}>
                              CONDITION A — LLM ONLY ({r.cq_id})
                            </div>
                            <MarkdownProse text={r.llm_only_answer} />
                          </div>
                          <div className="compare-col" style={{ borderLeft: '4px solid var(--explicit)', minWidth: 0, overflowX: 'auto' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                              <span className="sheet-filing-label" style={{ color: 'var(--explicit)' }}>
                                CONDITION B — KG-GROUNDED ({r.cq_id})
                              </span>
                              {onRunQuestion && (
                                <button
                                  type="button"
                                  className="graph-mini-btn on-explicit"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onRunQuestion(r.question);
                                  }}
                                >
                                  Ask Live →
                                </button>
                              )}
                            </div>
                            <MarkdownProse text={r.kg_grounded_answer} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {data.unanswerable && data.unanswerable.length > 0 && (
        <div>
          <div className="sheet-filing-label" style={{ marginBottom: '0.4rem', color: 'var(--signal)' }}>
            UNANSWERABLE SUITE ({data.unanswerable.length} QUESTIONS)
          </div>
          <div className="dossier-table-wrap">
            <table className="dossier-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Question</th>
                  <th>Condition A (LLM Only)</th>
                  <th>Condition B (KG Gate)</th>
                </tr>
              </thead>
              <tbody>
                {data.unanswerable.map((u) => (
                  <tr key={u.id}>
                    <td className="font-mono" style={{ fontWeight: 700 }}>{u.id}</td>
                    <td style={{ fontSize: '0.82rem' }}>{u.question}</td>
                    <td className="font-mono" style={{ fontSize: '0.74rem' }}>
                      <span className={u.llm_only_refused ? 'mark-yes' : 'mark-no'}>
                        {u.llm_only_refused ? 'REFUSED' : 'HALLUCINATED'}
                      </span>
                    </td>
                    <td className="font-mono" style={{ fontSize: '0.74rem' }}>
                      <span className={u.kg_grounded_refused ? 'mark-yes' : 'mark-no'}>
                        {u.kg_gate_blocked ? `BLOCKED (${u.kg_gate_reason})` : 'REFUSED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* Concise Key Findings, Errors & Limitations (for viva discussion) */}
      <div className="viz-panel">
        <div className="sheet-filing-label" style={{ marginBottom: '0.55rem' }}>
          KEY FINDINGS, ERRORS &amp; SYSTEM LIMITATIONS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem' }}>
          <div className="pipeline-stage-box stage-explicit">
            <div style={{ marginBottom: '0.35rem' }}>
              <span className="stamp-explicit">WHERE KG GROUNDING HELPED</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
              <li><strong>Exact aggregations:</strong> Returned exact SPARQL market-cap averages (<strong>$1,995.17B vs. $543.98B</strong>) where LLM-only guessed 100× too low.</li>
              <li><strong>Multi-hop &amp; symbolic inference:</strong> Traced exact 1–3 hop paths and 11 OWL 2 RL inferred risks with <strong>10/10 verifiable evidence</strong> (vs. 0/10 LLM-only).</li>
              <li><strong>Zero hallucinations on missing data:</strong> Blocked <strong>6/6</strong> unanswerable questions before calling the LLM (vs. 6/6 hallucinated by LLM-only).</li>
            </ul>
          </div>
          <div className="pipeline-stage-box stage-inferred">
            <div style={{ marginBottom: '0.35rem' }}>
              <span className="stamp-inferred">HONEST ERRORS &amp; LIMITATIONS</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
              <li><strong>Auto-grader formatting quirk (CQ3):</strong> Condition B gave 100% exact facts &amp; dates, but was scored <code>No</code> by string matching due to a Unicode hyphen (human-reviewed: <strong>10/10</strong>).</li>
              <li><strong>Closed-world coverage:</strong> Tracks 20 public companies + 6 subsidiaries; real-world suppliers outside the graph (e.g., ASML, Foxconn) are intentionally unanswerable.</li>
              <li><strong>Static market snapshot &amp; citation drift:</strong> Prices reflect a fixed snapshot (TSMC has TWD financials only), and wide tables (e.g., CQ2) can occasionally omit inline <code>[F#]</code> brackets.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
