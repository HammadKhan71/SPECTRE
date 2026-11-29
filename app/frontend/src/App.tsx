import React, { useEffect, useRef, useState } from 'react';
import type { AskResponse, CompareResponse, GlassBoxInfo, GraphPayload, HealthResponse } from './types';
import { HeroConstellation3D } from './components/HeroConstellation3D';
import { AskView } from './components/AskView';
import { CompareView } from './components/CompareView';
import { ReasoningLabView } from './components/ReasoningLabView';
import { EvaluationView } from './components/EvaluationView';
import { GlassBoxDrawer } from './components/GlassBoxDrawer';
import { SparqlLabView } from './components/SparqlLabView';

type TabId = 'ask' | 'compare' | 'reasoning' | 'sparql';

const TABS: Array<{ id: TabId; code: string; label: string }> = [
  { id: 'ask', code: '01', label: 'Ask & Evidence' },
  { id: 'compare', code: '02', label: 'Compare A / B & Eval' },
  { id: 'reasoning', code: '03', label: 'Hybrid Reasoning' },
  { id: 'sparql', code: '04', label: 'SPARQL Lab' },
];

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [reduced2D, setReduced2D] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [activeTab, setActiveTab] = useState<TabId>('ask');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [graph, setGraph] = useState<GraphPayload | null>(null);
  const [askResult, setAskResult] = useState<AskResponse | null>(null);
  const [lastGlassBox, setLastGlassBox] = useState<GlassBoxInfo | null>(null);
  const [glassBoxOpen, setGlassBoxOpen] = useState(false);
  const [externalQuestion, setExternalQuestion] = useState<{ text: string; nonce: number } | null>(null);
  const [externalSparql, setExternalSparql] = useState<{ sparql: string; title?: string; nonce: number } | null>(null);

  const deskRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', reduced2D ? '2d' : '3d');
  }, [reduced2D]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setGlassBoxOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    fetch('/api/health').then((r) => r.json()).then(setHealth).catch(() => {});
    fetch('/api/graph').then((r) => r.json()).then(setGraph).catch(() => {});
  }, []);

  const handleCompareResult = (res: CompareResponse) => {
    setAskResult(res.kg_grounded);
    setLastGlassBox(res.kg_grounded.glass_box);
  };

  const handleRunQuestionInAsk = (q: string) => {
    setActiveTab('ask');
    setExternalQuestion({ text: q, nonce: Date.now() });
    setTimeout(() => {
      deskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleEditInSparqlLab = (sparql: string, title?: string) => {
    setGlassBoxOpen(false);
    setActiveTab('sparql');
    setExternalSparql({ sparql, title, nonce: Date.now() });
    setTimeout(() => {
      deskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  return (
    <div>
      <a href="#spectre-workspace" className="skip-link">
        Skip to workspace
      </a>

      {/* COMPACT ARCHIVAL MASTHEAD */}
      <header className="masthead">
        <div className="masthead-left">
          <span className="masthead-brand">SPECTRE</span>
          <span className="masthead-file-code">FINANCIAL RISK GRAPH</span>
        </div>

        <div className="masthead-controls">
          {health && (
            <span className="status-pill" title={`Graph backend: ${health.active_graph_backend.toUpperCase()}`}>
              <span className="status-dot" />
              {health.explicit_triples.toLocaleString()} Facts · +{health.inferred_domain_triples} Inferred
            </span>
          )}
          <button
            type="button"
            className="ctrl-btn"
            aria-pressed={reduced2D}
            onClick={() => setReduced2D((v) => !v)}
          >
            {reduced2D ? '2D View' : '3D View'}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Night Desk' : 'Paper File'}
          </button>
          <button
            type="button"
            className="ctrl-btn active-signal"
            aria-expanded={glassBoxOpen}
            onClick={() => setGlassBoxOpen(true)}
            title="Inspect SPARQL query, raw triples, and LLM prompt (Ctrl+Shift+G)"
          >
            Glass-Box
          </button>
        </div>
      </header>

      {/* EDITORIAL LANDING HERO */}
      <section className="hero-stage">
        <div className="hero-canvas-layer">
          <HeroConstellation3D graph={graph} theme={theme} reduced2D={reduced2D} />
        </div>

        <div className="hero-foreground">
          <div className="hero-kicker">
            <span>KNOWLEDGE-GROUNDED FINANCIAL RISK ENGINE</span>
          </div>

          <div className="hero-title-block">
            <h1 className="hero-title">
              Financial Contagion, <em>Proven on the Record.</em>
            </h1>
            <p className="hero-deck">
              Stock &amp; Portfolio Exposure, Connections, Threat Reasoning Engine. Every claim is separated by epistemic layer: stored explicit assertions, logically entailed OWL 2 RL rules, and unverified embedding predictions.
            </p>
          </div>

          <div className="hero-bottom-bar">
            <div className="hero-metrics-strip">
              <div className="hero-metric">
                <div className="hero-metric-val">{(health?.explicit_triples ?? 2923).toLocaleString()}</div>
                <div className="hero-metric-label">Explicit Triples</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val" style={{ color: 'var(--inferred)' }}>
                  +{health?.inferred_domain_triples ?? 116}
                </div>
                <div className="hero-metric-label">OWL 2 RL Inferred</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val" style={{ color: 'var(--signal)' }}>
                  {health?.predicted_hypotheses ?? 25}
                </div>
                <div className="hero-metric-label">Scored Predictions</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">15 / 15</div>
                <div className="hero-metric-label">Verified Queries</div>
              </div>
            </div>

            <button
              type="button"
              className="hero-cta-btn"
              onClick={() => deskRef.current?.scrollIntoView({ behavior: 'smooth' })}
            >
              OPEN WORKSPACE ↓
            </button>
          </div>
        </div>
      </section>

      {/* FOCUSED 3-TAB WORKSPACE */}
      <main id="spectre-workspace" className="desk-container" ref={deskRef}>
        <nav className="folder-tabs-row" role="tablist" aria-label="SPECTRE Views">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`folder-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-index">{tab.code}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="dossier-stack-frame">
          <div className="dossier-sheet" role="tabpanel">
            {activeTab === 'ask' && (
              <AskView
                graph={graph}
                theme={theme}
                reduced2D={reduced2D}
                currentResult={askResult}
                externalQuestion={externalQuestion}
                onResult={(res) => {
                  setAskResult(res);
                  setLastGlassBox(res.glass_box);
                }}
                onOpenGlassBox={() => setGlassBoxOpen(true)}
              />
            )}
            {activeTab === 'compare' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
                <CompareView onCompareResult={handleCompareResult} />
                <div style={{ borderTop: '1.5px solid var(--ink-rule)', paddingTop: '1.75rem' }}>
                  <EvaluationView onRunQuestion={handleRunQuestionInAsk} />
                </div>
              </div>
            )}
            {activeTab === 'reasoning' && <ReasoningLabView />}
            {activeTab === 'sparql' && <SparqlLabView externalQuery={externalSparql} />}
          </div>
        </div>
      </main>

      <GlassBoxDrawer
        open={glassBoxOpen}
        onClose={() => setGlassBoxOpen(false)}
        askResult={askResult}
        lastGlassBox={lastGlassBox}
        onEditInSparqlLab={handleEditInSparqlLab}
      />
    </div>
  );
};
