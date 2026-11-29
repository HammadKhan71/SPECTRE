import React, { useEffect, useMemo, useRef, useState } from 'react';

interface SavedSparqlQuery {
  id: string;
  category: string;
  question: string;
  sparql: string;
}

interface SparqlExecuteResult {
  ok: boolean;
  query_type: 'SELECT' | 'ASK';
  backend: string;
  include_inferred: boolean;
  row_count: number;
  truncated: boolean;
  latency_ms: number;
  columns: string[];
  rows: Record<string, string | null>[];
  ask_result: boolean | null;
}

interface Props {
  externalQuery?: { sparql: string; title?: string; nonce: number } | null;
}

const URI_PREFIX_MAP: Array<[string, string]> = [
  ['http://spectre.kg/ontology#', 'spectre:'],
  ['http://spectre.kg/company/', 'co:'],
  ['http://spectre.kg/stock/', 'stock:'],
  ['http://spectre.kg/sector/', 'sector:'],
  ['http://spectre.kg/industry/', 'industry:'],
  ['http://spectre.kg/risk/', 'risk:'],
  ['http://spectre.kg/metric/', 'metric:'],
  ['http://spectre.kg/event/', 'event:'],
  ['http://spectre.kg/executive/', 'exec:'],
  ['http://spectre.kg/region/', 'region:'],
  ['http://spectre.kg/technology/', 'tech:'],
  ['http://spectre.kg/portfolio/', 'portfolio:'],
  ['http://spectre.kg/regulator/', 'reg:'],
  ['http://www.w3.org/1999/02/22-rdf-syntax-ns#', 'rdf:'],
  ['http://www.w3.org/2000/01/rdf-schema#', 'rdfs:'],
  ['http://www.w3.org/2002/07/owl#', 'owl:'],
];

function formatCellValue(val: string | null): { display: string; full: string } {
  if (val === null || val === undefined) {
    return { display: '—', full: '' };
  }
  for (const [base, prefix] of URI_PREFIX_MAP) {
    if (val.startsWith(base)) {
      return { display: `${prefix}${val.slice(base.length)}`, full: val };
    }
  }
  return { display: val, full: val };
}

export const SparqlLabView: React.FC<Props> = ({ externalQuery }) => {
  const [queries, setQueries] = useState<SavedSparqlQuery[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string>('CQ1');
  const [activeTitle, setActiveTitle] = useState<string>('');
  const [editorText, setEditorText] = useState<string>('');
  const [includeInferred, setIncludeInferred] = useState<boolean>(true);
  const [running, setRunning] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<SparqlExecuteResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const initialLoadedRef = useRef<boolean>(false);

  const executeQuery = async (sqlText: string, inferFlag: boolean) => {
    const trimmed = sqlText.trim();
    if (!trimmed) return;
    setRunning(true);
    setError('');
    try {
      const resp = await fetch('/api/sparql/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed, include_inferred: inferFlag, max_rows: 200 }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data?.detail || `HTTP ${resp.status}`);
        setResult(null);
      } else {
        setResult(data as SparqlExecuteResult);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Execution failed');
      setResult(null);
    } finally {
      setRunning(false);
    }
  };

  useEffect(() => {
    fetch('/api/sparql/queries')
      .then((r) => r.json())
      .then((payload) => {
        const list: SavedSparqlQuery[] = payload.queries || [];
        setQueries(list);
        if (!initialLoadedRef.current && !externalQuery && list.length > 0) {
          initialLoadedRef.current = true;
          const first = list[0];
          setSelectedId(first.id);
          setActiveTitle(first.question);
          setEditorText(first.sparql);
          executeQuery(first.sparql, true);
        }
      })
      .catch(() => setError('Could not load saved queries from /api/sparql/queries.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (externalQuery?.sparql) {
      initialLoadedRef.current = true;
      setSelectedId('CUSTOM');
      setActiveTitle(externalQuery.title || 'Loaded from Glass-Box Inspector');
      setEditorText(externalQuery.sparql);
      setError('');
      executeQuery(externalQuery.sparql, includeInferred);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalQuery?.nonce]);

  const categories = useMemo(() => {
    const set = new Set<string>(['ALL']);
    queries.forEach((q) => set.add(q.category));
    return Array.from(set);
  }, [queries]);

  const filteredQueries = useMemo(
    () => queries.filter((q) => categoryFilter === 'ALL' || q.category === categoryFilter),
    [queries, categoryFilter],
  );

  const selectedSaved = useMemo(
    () => queries.find((q) => q.id === selectedId) || null,
    [queries, selectedId],
  );

  const handleSelectSaved = (q: SavedSparqlQuery) => {
    setSelectedId(q.id);
    setActiveTitle(q.question);
    setEditorText(q.sparql);
    setError('');
    executeQuery(q.sparql, includeInferred);
  };

  const handleToggleGraphMode = (nextInfer: boolean) => {
    setIncludeInferred(nextInfer);
    if (editorText.trim()) {
      executeQuery(editorText, nextInfer);
    }
  };

  const handleReset = () => {
    if (selectedSaved) {
      setEditorText(selectedSaved.sparql);
      setActiveTitle(selectedSaved.question);
      setError('');
    } else if (externalQuery?.sparql) {
      setEditorText(externalQuery.sparql);
      setError('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(editorText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="sheet-header-bar" style={{ marginBottom: 0 }}>
        <div>
          <div className="sheet-filing-label">
            SPARQL 1.1 WORKBENCH · {queries.length} SAVED QUERIES IN REPOSITORY · READ-ONLY LIVE EXECUTION
          </div>
          <h2 className="sheet-title">SPARQL Lab</h2>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className={`graph-mini-btn ${includeInferred ? 'on-explicit' : ''}`}
            aria-pressed={includeInferred}
            onClick={() => handleToggleGraphMode(true)}
            title="Run against Explicit + OWL 2 RL Materialized Graph (3,039 triples)"
          >
            Materialized · 3,039 triples
          </button>
          <button
            type="button"
            className={`graph-mini-btn ${!includeInferred ? 'on-inferred' : ''}`}
            aria-pressed={!includeInferred}
            onClick={() => handleToggleGraphMode(false)}
            title="Run against Explicit A-Box + T-Box Only (2,923 triples — compares OWL 2 RL lift)"
          >
            Explicit Only · 2,923 triples
          </button>
        </div>
      </div>

      <div className="sparql-lab-grid">
        {/* LEFT COLUMN: Saved 15-Query Catalog */}
        <aside className="sparql-catalog-panel" aria-label="Saved repository SPARQL queries">
          <div className="sparql-filter-row" role="group" aria-label="Filter queries by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`graph-mini-btn ${categoryFilter === cat ? 'on-explicit' : ''}`}
                aria-pressed={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sparql-catalog">
            {filteredQueries.map((q) => {
              const isActive = selectedId === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`sparql-query-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectSaved(q)}
                >
                  <div className="sparql-item-top">
                    <span className="sparql-item-id">{q.id}</span>
                    <span className="sparql-item-cat">{q.category}</span>
                  </div>
                  <div className="sparql-item-question">{q.question}</div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT COLUMN: Live Editable SPARQL Editor + Results Table */}
        <div className="sparql-editor-panel">
          <div className="sparql-active-header">
            <span className="sheet-filing-label">
              ACTIVE: {selectedId === 'CUSTOM' ? 'GLASS-BOX / CUSTOM' : selectedId}
            </span>
            <p className="sparql-active-desc">{activeTitle || 'Edit any query and press Run SPARQL (or Ctrl+Enter).'}</p>
          </div>

          <textarea
            className="sparql-editor-textarea"
            value={editorText}
            onChange={(e) => setEditorText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                executeQuery(editorText, includeInferred);
              }
            }}
            spellCheck={false}
            aria-label="Editable SPARQL 1.1 query"
            placeholder="Write or edit a read-only SPARQL SELECT or ASK query..."
          />

          <div className="sparql-toolbar">
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className="ask-submit"
                style={{ padding: '0.52rem 1.05rem', fontSize: '0.74rem' }}
                disabled={running || !editorText.trim()}
                onClick={() => executeQuery(editorText, includeInferred)}
              >
                {running ? 'RUNNING...' : 'RUN SPARQL (CTRL+ENTER)'}
              </button>
              <button
                type="button"
                className="graph-mini-btn"
                onClick={handleReset}
                disabled={!selectedSaved && !externalQuery?.sparql}
              >
                Reset Query
              </button>
              <button type="button" className="graph-mini-btn" onClick={handleCopy} disabled={!editorText.trim()}>
                {copied ? 'Copied ✓' : 'Copy SPARQL'}
              </button>
            </div>

            {result && !error && (
              <span className="font-mono sparql-status-meta">
                {result.query_type === 'ASK'
                  ? `ASK -> ${result.ask_result ? 'TRUE' : 'FALSE'}`
                  : `${result.row_count} ${result.row_count === 1 ? 'row' : 'rows'}${result.truncated ? ' (showing 200)' : ''}`}{' '}
                · {result.latency_ms} ms · {result.include_inferred ? 'MATERIALIZED' : 'EXPLICIT ONLY'} ·{' '}
                {result.backend.toUpperCase()}
              </span>
            )}
          </div>

          {error && (
            <div className="sparql-error-banner" role="alert">
              <strong>Execution Blocked / Syntax Error:</strong> {error}
            </div>
          )}

          {result && !error && result.query_type === 'ASK' && (
            <div className="sparql-ask-banner">
              <span className={result.ask_result ? 'stamp-explicit' : 'stamp-predicted'}>
                ASK RESULT: {result.ask_result ? 'TRUE' : 'FALSE'}
              </span>
            </div>
          )}

          {result && !error && result.query_type === 'SELECT' && (
            <div className="dossier-table-wrap sparql-results-wrap">
              {result.rows.length === 0 ? (
                <div className="font-mono" style={{ padding: '1rem', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Query returned 0 rows under {result.include_inferred ? 'Materialized' : 'Explicit Only'} mode.
                  {!result.include_inferred &&
                    ' Tip: switch to Materialized (OWL 2 RL) to see inferred rows.'}
                </div>
              ) : (
                <table className="dossier-table">
                  <thead>
                    <tr>
                      <th style={{ width: '44px' }}>#</th>
                      {result.columns.map((col) => (
                        <th key={col}>?{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="font-mono" style={{ color: 'var(--ink-muted)' }}>{rIdx + 1}</td>
                        {result.columns.map((col) => {
                          const { display, full } = formatCellValue(row[col] ?? null);
                          return (
                            <td key={col} className="font-mono" title={full}>
                              {display}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
