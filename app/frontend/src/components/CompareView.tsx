import React, { useState } from 'react';
import type { CompareResponse } from '../types';
import { MarkdownProse } from './MarkdownProse';

interface Props {
  onCompareResult: (res: CompareResponse) => void;
}

const COMPARE_PRESETS = [
  {
    label: 'Indirect Geopolitical Risk',
    q: 'Which major technology and industrial companies are indirectly exposed to China-US Geopolitical Tensions through upstream suppliers or parent companies?',
    isRedaction: false,
  },
  {
    label: 'TSMC Supply-Chain Hops',
    q: 'Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?',
    isRedaction: false,
  },
  {
    label: 'AI Portfolio Choke Points',
    q: 'In the AI & Semiconductor Infrastructure Model Portfolio, which upstream suppliers form correlated indirect risk choke points across the most holdings?',
    isRedaction: false,
  },
  {
    label: 'Market Cap Comparison',
    q: 'What is the average market capitalization of companies exposed (directly or indirectly) to Semiconductor Supply Shortage versus unexposed peers?',
    isRedaction: false,
  },
  {
    label: 'Walmart CEO (Not in Graph)',
    q: 'Who is the CEO of Walmart Inc. according to the SPECTRE knowledge graph?',
    isRedaction: true,
  },
];

export const CompareView: React.FC<Props> = ({ onCompareResult }) => {
  const [question, setQuestion] = useState(COMPARE_PRESETS[0].q);
  const [activePreset, setActivePreset] = useState<string>(COMPARE_PRESETS[0].label);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CompareResponse | null>(null);
  const [error, setError] = useState('');

  const runCompare = async (qText: string, presetLabel = '') => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setActivePreset(presetLabel);
    setResult(null);
    setLoading(true);
    setError('');
    try {
      const r = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data: CompareResponse = await r.json();
      setResult(data);
      onCompareResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Compare request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="sheet-header-bar">
        <div>
          <div className="sheet-filing-label">SIDE-BY-SIDE COMPARISON</div>
          <h2 className="sheet-title">LLM-Only (A) vs. KG-Grounded (B)</h2>
        </div>
      </div>

      <form
        className="ask-form-bar"
        onSubmit={(e) => {
          e.preventDefault();
          runCompare(question);
        }}
      >
        <input
          className="ask-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter any question to compare ungrounded LLM memory vs. KG-grounded SPECTRE..."
          aria-label="Comparison question"
        />
        {question.length > 0 && (
          <button
            type="button"
            className="ask-clear-btn"
            onClick={() => setQuestion('')}
            title="Clear question input"
            aria-label="Clear question input"
          >
            Clear
          </button>
        )}
        <button type="submit" className="ask-submit" disabled={loading || !question.trim()}>
          {loading ? 'RUNNING A + B...' : 'RUN SIDE-BY-SIDE'}
        </button>
      </form>

      <div className="sample-prompts-row" aria-label="Example comparison questions (click to prefill input)">
        {COMPARE_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className={`sample-chip ${p.isRedaction ? 'chip-redaction' : ''}`}
            style={activePreset === p.label ? { borderColor: 'var(--ink-strong)', fontWeight: 700 } : undefined}
            onClick={() => {
              setQuestion(p.q);
              setActivePreset(p.label);
            }}
            disabled={loading}
            title="Click to prefill question input, then press RUN SIDE-BY-SIDE"
          >
            {p.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loading-dossier-bar" role="status" aria-live="polite">
          <span className="loading-pulse-dot" />
          <span>Running Condition A (LLM-only) and Condition B (KG-grounded SPECTRE) with identical settings…</span>
        </div>
      )}

      {error && <div className="code-block" style={{ color: 'var(--signal)' }}>{error}</div>}

      {!result && !loading && (
        <div className="generated-block">
          <div className="layer-header">
            <span className="layer-tag tag-generated">READY TO COMPARE</span>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
              SAME MODEL · WITH AND WITHOUT GRAPH EVIDENCE
            </span>
          </div>
          <p className="prose-para" style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic' }}>
            Select a sample question above or type your own, then click Run Side-by-Side to compare an ungrounded LLM against SPECTRE’s knowledge-grounded response.
          </p>
        </div>
      )}

      {result && (
        <div className="compare-grid">
          <div className="compare-col">
            <div className="layer-header">
              <span className="layer-tag">CONDITION A // LLM ONLY (NO KG)</span>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                {result.llm_only.glass_box.model} · {result.llm_only.glass_box.llm_latency_ms}ms
              </span>
            </div>
            <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--signal)', marginBottom: '0.75rem' }}>
              EVIDENCE AVAILABLE: NO · PARAMETRIC MEMORY ONLY
            </div>
            <MarkdownProse text={result.llm_only.answer} />
          </div>

          <div className="compare-col" style={{ borderLeft: '4px solid var(--explicit)' }}>
            <div className="layer-header">
              <span className="stamp-explicit">CONDITION B // KG-GROUNDED SPECTRE</span>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                {result.kg_grounded.glass_box.model} · {result.kg_grounded.glass_box.llm_latency_ms}ms
              </span>
            </div>
            <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--explicit)', marginBottom: '0.75rem' }}>
              {result.kg_grounded.insufficient_evidence
                ? `GATE BLOCKED (${result.kg_grounded.gate_reason}) — NO EVIDENCE ON FILE`
                : `EVIDENCE AVAILABLE: YES · ${result.kg_grounded.facts.length} RETRIEVED FACTS (${result.kg_grounded.facts.filter((f) => f.status === 'INFERRED').length} INFERRED)`}
            </div>
            <MarkdownProse text={result.kg_grounded.answer} />
          </div>
        </div>
      )}
    </div>
  );
};
