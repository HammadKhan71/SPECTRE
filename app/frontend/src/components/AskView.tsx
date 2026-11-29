import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import type { AskResponse, EvidenceFact, GraphPayload } from '../types';
import { ContagionGraph2D } from './ContagionGraph2D';
import { MarkdownProse } from './MarkdownProse';
import { buildGraphStory } from '../utils/graphStory';

const ContagionGraph3D = lazy(() =>
  import('./ContagionGraph3D').then((m) => ({ default: m.ContagionGraph3D })),
);

interface Props {
  graph: GraphPayload | null;
  theme: 'light' | 'dark';
  reduced2D: boolean;
  onResult: (res: AskResponse) => void;
  currentResult: AskResponse | null;
  onOpenGlassBox: () => void;
  externalQuestion?: { text: string; nonce: number } | null;
}

const SAMPLE_PROMPTS = [
  {
    label: 'Indirect Geopolitical Exposure',
    q: 'Which companies are indirectly exposed to China-US Geopolitical Tensions via symbolic reasoning?',
    isRedaction: false,
  },
  {
    label: 'Jensen Huang → NVIDIA Risks',
    q: 'For CEO Jensen Huang, which financial risks directly affect the company he leads, and what market events triggered those risks?',
    isRedaction: false,
  },
  {
    label: 'TSMC Supply-Chain Hops',
    q: 'Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?',
    isRedaction: false,
  },
  {
    label: 'Shared TSMC Shortage Pairs',
    q: 'Which pairs of companies share indirect exposure to Semiconductor Supply Shortage because they both depend on TSMC as a supplier?',
    isRedaction: false,
  },
  {
    label: 'Intel Competitor Risk Pressure',
    q: 'Which high-severity financial risks create indirect competitive risk pressure on Intel Corporation through symmetric competitor relationships?',
    isRedaction: false,
  },
  {
    label: 'AI Portfolio Choke Points',
    q: 'In the SPECTRE AI & Semiconductor Infrastructure Model Portfolio, which upstream suppliers form correlated indirect risk choke points across the most portfolio holdings?',
    isRedaction: false,
  },
  {
    label: 'Top Risk-Exposed Companies',
    q: 'Which companies have the highest total number of distinct financial risk exposures (direct plus inferred indirect), ranked by count?',
    isRedaction: false,
  },
  {
    label: 'SpaceX (Not in Graph)',
    q: 'Which suppliers does SpaceX depend on, and what financial risks affect it?',
    isRedaction: true,
  },
];

export const AskView: React.FC<Props> = ({
  graph,
  theme,
  reduced2D,
  onResult,
  currentResult,
  onOpenGlassBox,
  externalQuestion,
}) => {
  const [question, setQuestion] = useState(SAMPLE_PROMPTS[0].q);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedFactId, setSelectedFactId] = useState<string | null>(null);
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [pinnedNodeId, setPinnedNodeId] = useState<string | null>(null);

  const [showExplicit, setShowExplicit] = useState(true);
  const [showInferred, setShowInferred] = useState(true);
  const [showPredicted, setShowPredicted] = useState(true);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [showFullGraph, setShowFullGraph] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [storyStepIdx, setStoryStepIdx] = useState(0);
  const [ledgerStatusFilter, setLedgerStatusFilter] = useState<'ALL' | 'EXPLICIT' | 'INFERRED'>('ALL');

  const ledgerRef = useRef<HTMLDivElement | null>(null);

  const graphStory = useMemo(
    () => buildGraphStory(graph, showFullGraph ? null : currentResult),
    [graph, currentResult, showFullGraph],
  );
  const activeStep = graphStory.steps[Math.min(storyStepIdx, Math.max(0, graphStory.steps.length - 1))] || null;

  useEffect(() => {
    setShowFullGraph(false);
  }, [currentResult]);

  useEffect(() => {
    // Jump directly to the final grounded step on arrival (user can step back to Step 1 anytime)
    setStoryStepIdx(Math.max(0, graphStory.steps.length - 1));
  }, [currentResult, graphStory.steps.length]);

  const runQuery = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setLoading(true);
    setError('');
    setShowFullGraph(false);
    setSelectedFactId(null);
    setSelectedNodes([]);
    setPinnedNodeId(null);
    setLedgerStatusFilter('ALL');
    try {
      const resp = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, allow_llm_sparql: true, include_predictions: true }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data: AskResponse = await resp.json();
      onResult(data);
      setPulseKey((k) => k + 1);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalQuestion?.text) {
      runQuery(externalQuestion.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalQuestion?.nonce]);

  const focusFact = (fact: EvidenceFact) => {
    setShowFullGraph(false);
    setSelectedFactId(fact.id);
    const nodes = [fact.subject, fact.object].filter((u) => u && u.includes(':') && !u.startsWith('literal:'));
    setSelectedNodes(nodes);
    if (nodes.length > 0) setPinnedNodeId(nodes[0]);
  };

  const handleCitationClick = (fid: string) => {
    setShowFullGraph(false);
    setLedgerStatusFilter('ALL');
    const found = currentResult?.facts.find((f) => f.id === fid);
    if (found) {
      focusFact(found);
      setTimeout(() => {
        document.getElementById(`slip-${fid}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  };

  const handleNodeClickFromGraph = (nodeId: string) => {
    setPinnedNodeId((prev) => (prev === nodeId ? null : nodeId));
    setSelectedNodes([nodeId]);
    const matching = currentResult?.facts.find((f) => f.subject === nodeId || f.object === nodeId);
    if (matching) {
      setSelectedFactId(matching.id);
      document.getElementById(`slip-${matching.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const explicitCount = currentResult?.facts.filter((f) => f.status === 'EXPLICIT').length || 0;
  const inferredCount = currentResult?.facts.filter((f) => f.status === 'INFERRED').length || 0;

  const filteredFacts = useMemo(() => {
    if (!currentResult) return [];
    if (ledgerStatusFilter === 'ALL') return currentResult.facts;
    return currentResult.facts.filter((f) => f.status === ledgerStatusFilter);
  }, [currentResult, ledgerStatusFilter]);

  return (
    <div>
      <div className="sheet-header-bar">
        <div>
          <div className="sheet-filing-label">ASK &amp; VERIFY · EVERY CLAIM LINKED TO GRAPH EVIDENCE</div>
          <h2 className="sheet-title">Ask SPECTRE</h2>
        </div>
        <button type="button" className="ctrl-btn" onClick={onOpenGlassBox}>
          Inspect SPARQL &amp; Prompt
        </button>
      </div>

      <form
        className="ask-form-bar"
        onSubmit={(e) => {
          e.preventDefault();
          runQuery(question);
        }}
      >
        <input
          className="ask-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a financial risk question or test an out-of-scope entity..."
          aria-label="Financial risk question"
        />
        {question.length > 0 && (
          <button type="button" className="ask-clear-btn" onClick={() => setQuestion('')}>
            Clear
          </button>
        )}
        <button type="submit" className="ask-submit" disabled={loading || !question.trim()}>
          {loading ? 'RETRIEVING...' : 'ASK'}
        </button>
      </form>

      <div className="sample-prompts-row" aria-label="Example questions (click to prefill input)">
        {SAMPLE_PROMPTS.map((sp) => (
          <button
            key={sp.label}
            type="button"
            className={`sample-chip ${sp.isRedaction ? 'chip-redaction' : ''}`}
            onClick={() => setQuestion(sp.q)}
            disabled={loading}
            title="Click to prefill question input, then press ASK"
          >
            {sp.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loading-dossier-bar" role="status" aria-live="polite">
          <span className="loading-pulse-dot" />
          <span>Retrieving KG triples + OWL 2 RL inferences and grounding response…</span>
        </div>
      )}

      {error && (
        <div className="code-block" style={{ borderColor: 'var(--signal)', color: 'var(--signal)', marginBottom: '1rem' }}>
          Error: {error}
        </div>
      )}

      <div className="ask-workspace-grid">
        {/* LEFT COLUMN: Grounded Answer + Evidence Ledger */}
        <div>
          {!currentResult ? (
            <div className="generated-block">
              <div className="layer-header">
                <span className="layer-tag tag-generated">READY</span>
              </div>
              <p className="prose-para" style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic' }}>
                Select a sample question above or type your own. SPECTRE retrieves explicit triples and OWL 2 RL inferred facts from the knowledge graph before generating a cited answer.
              </p>
            </div>
          ) : currentResult.insufficient_evidence ? (
            <div className="redaction-dossier" role="alert">
              <div className="layer-header">
                <span className="stamp-predicted">INSUFFICIENT EVIDENCE: {currentResult.gate_reason}</span>
              </div>
              <p style={{ margin: '0.5rem 0 0.9rem', fontSize: '0.94rem', color: 'var(--ink)' }}>
                {currentResult.answer}
              </p>
              {currentResult.nearest_known_entities.length > 0 && (
                <div style={{ borderTop: '1px solid var(--ink-rule)', paddingTop: '0.7rem' }}>
                  <div className="sheet-filing-label">NEAREST KNOWN ENTITIES IN KG:</div>
                  <div className="nearest-list">
                    {currentResult.nearest_known_entities.map((ent) => (
                      <button
                        key={ent.uri}
                        type="button"
                        className="nearest-tag"
                        onClick={() => runQuery(`What financial risks and suppliers are linked to ${ent.label}?`)}
                      >
                        {ent.label} [{ent.uri}]
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="generated-block">
                <div className="layer-header">
                  <span className="layer-tag tag-generated">GROUNDED ANSWER</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {currentResult.retrieval_strategy === 'llm_sparql_validated' ? 'LLM SPARQL' : 'Template SPARQL'} · {explicitCount} Explicit / {inferredCount} Inferred
                    </span>
                    <button
                      type="button"
                      className="graph-mini-btn"
                      onClick={onOpenGlassBox}
                      title="View the exact SPARQL query, raw triples, and LLM prompt"
                    >
                      View SPARQL &amp; Context
                    </button>
                  </div>
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--ink-muted)',
                    marginBottom: '0.65rem',
                    paddingBottom: '0.45rem',
                    borderBottom: '1px dashed var(--ink-faint)',
                  }}
                >
                  <strong style={{ color: 'var(--ink)' }}>QUERY:</strong> {currentResult.question}
                </div>
                <MarkdownProse
                  text={currentResult.answer}
                  selectedFactId={selectedFactId}
                  onCitationClick={handleCitationClick}
                />
              </div>

              {currentResult.paths.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <div className="sheet-filing-label" style={{ marginBottom: '0.35rem' }}>
                    REASONING PATHS ({currentResult.paths.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {currentResult.paths.slice(0, 4).map((p, idx) => (
                      <div
                        key={idx}
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.42rem 0.65rem',
                          background: 'var(--bg-inset)',
                          borderLeft: '3px solid var(--signal)',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setShowFullGraph(false);
                          setSelectedNodes(p.nodes);
                          setPinnedNodeId(p.nodes[0] || null);
                        }}
                      >
                        <strong>[{p.hops}-HOP]</strong> {p.summary}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="ledger-controls-row">
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="sheet-filing-label" style={{ marginRight: '0.2rem' }}>EVIDENCE:</span>
                  <button
                    type="button"
                    className={`graph-mini-btn ${ledgerStatusFilter === 'ALL' ? 'on-explicit' : ''}`}
                    onClick={() => setLedgerStatusFilter('ALL')}
                  >
                    All ({currentResult.facts.length})
                  </button>
                  <button
                    type="button"
                    className={`graph-mini-btn ${ledgerStatusFilter === 'EXPLICIT' ? 'on-explicit' : ''}`}
                    onClick={() => setLedgerStatusFilter('EXPLICIT')}
                  >
                    Explicit ({explicitCount})
                  </button>
                  <button
                    type="button"
                    className={`graph-mini-btn ${ledgerStatusFilter === 'INFERRED' ? 'on-inferred' : ''}`}
                    onClick={() => setLedgerStatusFilter('INFERRED')}
                  >
                    Inferred ({inferredCount})
                  </button>
                </div>
              </div>

              <div className="evidence-ledger" ref={ledgerRef}>
                {filteredFacts.map((fact) => {
                  const isInf = fact.status === 'INFERRED';
                  return (
                    <div
                      key={fact.id}
                      id={`slip-${fact.id}`}
                      role="button"
                      tabIndex={0}
                      className={`evidence-slip ${isInf ? 'slip-inferred' : 'slip-explicit'} ${selectedFactId === fact.id ? 'selected' : ''}`}
                      onClick={() => focusFact(fact)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          focusFact(fact);
                        }
                      }}
                    >
                      <div className="slip-top-row">
                        <span className="slip-id">[{fact.id}]</span>
                        <span className={isInf ? 'stamp-inferred' : 'stamp-explicit'}>
                          {isInf ? 'INFERRED (OWL 2 RL)' : 'EXPLICIT'}
                        </span>
                      </div>
                      <p className="slip-text">{fact.text}</p>
                      <div className="slip-prov">{fact.provenance}</div>
                    </div>
                  );
                })}
              </div>

              {currentResult.predictions.length > 0 && (
                <div style={{ marginTop: '1.1rem' }}>
                  <div className="sheet-filing-label" style={{ marginBottom: '0.4rem', color: 'var(--signal)' }}>
                    PREDICTED CANDIDATES (NOT CONFIRMED FACTS)
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {currentResult.predictions.slice(0, 2).map((pred) => (
                      <div key={pred.prediction_id} className="evidence-slip slip-predicted">
                        <div className="slip-top-row">
                          <span className="slip-id">{pred.prediction_id} · Score {pred.calibrated_score.toFixed(3)}</span>
                          <span className="stamp-predicted">PREDICTED · NOT A FACT</span>
                        </div>
                        <p className="slip-text">
                          {pred.subject_label} — <code>{pred.relation}</code> → {pred.object_label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN: Clean Focused Directional Graph */}
        <div className="graph-stage-card">
          <div className="graph-stage-toolbar">
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`graph-mini-btn ${showExplicit ? 'on-explicit' : ''}`}
                onClick={() => setShowExplicit((v) => !v)}
              >
                — Explicit
              </button>
              <button
                type="button"
                className={`graph-mini-btn ${showInferred ? 'on-inferred' : ''}`}
                onClick={() => setShowInferred((v) => !v)}
              >
                --- Inferred
              </button>
              <button
                type="button"
                className={`graph-mini-btn ${showPredicted ? 'on-predicted' : ''}`}
                onClick={() => setShowPredicted((v) => !v)}
              >
                ··· Predicted
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
              {!reduced2D && (
                <button
                  type="button"
                  className={`graph-mini-btn ${autoOrbit ? 'on-explicit' : ''}`}
                  aria-pressed={autoOrbit}
                  onClick={() => setAutoOrbit((v) => !v)}
                  title="Toggle automatic 3D orbital rotation"
                >
                  {autoOrbit ? 'Orbit: ON' : 'Orbit: OFF'}
                </button>
              )}
              <button
                type="button"
                className="graph-mini-btn"
                onClick={() => {
                  setSelectedFactId(null);
                  setSelectedNodes([]);
                  setPinnedNodeId(null);
                  setShowFullGraph(true);
                  setPulseKey((k) => k + 1);
                }}
                title="Return to full Spherical Backbone graph"
              >
                Reset
              </button>
            </div>
          </div>

          {graphStory.steps.length > 0 && activeStep && (
            <>
              <div className="graph-story-bar">
                <div className="graph-story-steps">
                  {graphStory.steps.map((st, idx) => {
                    const isActive = idx === activeStep.index;
                    const cls = isActive
                      ? st.badge === 'EXPLICIT'
                        ? 'active-explicit'
                        : st.badge === 'INFERRED'
                        ? 'active-inferred'
                        : 'active-path'
                      : '';
                    return (
                      <button
                        key={st.shortLabel}
                        type="button"
                        className={`story-step-btn ${cls}`}
                        onClick={() => setStoryStepIdx(idx)}
                      >
                        {st.shortLabel}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--ink-muted)' }}>
                  STEP {activeStep.index + 1}/{graphStory.steps.length}
                </span>
              </div>
              <div className="graph-story-narrator">
                <div>
                  <div className="graph-story-title">{activeStep.title}</div>
                  <p className="graph-story-caption">{activeStep.caption}</p>
                </div>
              </div>
            </>
          )}

          <div className="graph-canvas-wrap">
            {reduced2D ? (
              <ContagionGraph2D
                graph={graph}
                story={graphStory}
                activeStep={activeStep}
                selectedFactNodes={selectedNodes}
                pinnedNodeId={pinnedNodeId}
                focusOnly={true}
                showExplicit={showExplicit}
                showInferred={showInferred}
                showPredicted={showPredicted}
                showLabels={true}
                zoomScale={1.0}
                onSelectNode={handleNodeClickFromGraph}
              />
            ) : (
              <Suspense
                fallback={
                  <div style={{ padding: '2rem', fontFamily: 'IBM Plex Mono, monospace', fontSize: '0.78rem' }}>
                    Loading 3D Graph...
                  </div>
                }
              >
                <ContagionGraph3D
                  graph={graph}
                  theme={theme}
                  story={graphStory}
                  activeStep={activeStep}
                  selectedFactNodes={selectedNodes}
                  pinnedNodeId={pinnedNodeId}
                  focusOnly={true}
                  showExplicit={showExplicit}
                  showInferred={showInferred}
                  showPredicted={showPredicted}
                  showLabels={true}
                  autoOrbit={autoOrbit}
                  zoomStep={0}
                  onSelectNode={handleNodeClickFromGraph}
                  pulseKey={pulseKey}
                />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
