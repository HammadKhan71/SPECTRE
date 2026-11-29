import React, { useEffect, useState } from 'react';

interface SchemaPayload {
  ontology_version: string;
  namespace: string;
  explicit_triples: number;
  materialized_triples: number;
  inferred_domain_triples: number;
  class_count: number;
  object_property_count: number;
  datatype_property_count: number;
  classes: Array<{ uri: string; label: string; comment: string; parent: string | null; instance_count: number }>;
  object_properties: Array<{
    uri: string;
    label: string;
    domain: string | null;
    range: string | null;
    inverse_of: string | null;
    symmetric: boolean;
    property_chain: boolean;
    explicit_count: number;
    inferred_count: number;
  }>;
  cq_mapping: Array<{ cq_id: string; category: string; question: string; v1_status: string; v1_1_status: string }>;
  sparql_verification?: {
    results: Record<string, { explicit_rows: number; inferred_rows: number; inference_delta: number }>;
  };
}

interface SchemaProps {
  onRunQuestion?: (q: string) => void;
}

export const SchemaView: React.FC<SchemaProps> = ({ onRunQuestion }) => {
  const [data, setData] = useState<SchemaPayload | null>(null);
  const [section, setSection] = useState<'classes' | 'properties' | 'cqs'>('classes');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/schema')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) {
    return <p className="font-mono" style={{ fontSize: '0.82rem' }}>Loading Ontology v1.1 schema explorer...</p>;
  }

  const q = search.trim().toLowerCase();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      <div className="sheet-header-bar" style={{ marginBottom: 0 }}>
        <div>
          <div className="sheet-filing-label">FILED UNDER: T-BOX v{data.ontology_version} // {data.namespace}</div>
          <h2 className="sheet-title">Ontology &amp; Knowledge Graph Explorer</h2>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="search"
            className="ledger-filter-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter classes, props, CQs..."
            aria-label="Filter ontology schema"
          />
          <button
            type="button"
            className={`ctrl-btn ${section === 'classes' ? 'active-signal' : ''}`}
            onClick={() => setSection('classes')}
          >
            Classes ({data.class_count})
          </button>
          <button
            type="button"
            className={`ctrl-btn ${section === 'properties' ? 'active-signal' : ''}`}
            onClick={() => setSection('properties')}
          >
            Object Props ({data.object_property_count})
          </button>
          <button
            type="button"
            className={`ctrl-btn ${section === 'cqs' ? 'active-signal' : ''}`}
            onClick={() => setSection('cqs')}
          >
            15-CQ SPARQL Coverage
          </button>
        </div>
      </div>

      <div className="hero-metrics-strip" style={{ flexWrap: 'wrap' }}>
        <div className="hero-metric">
          <div className="hero-metric-val">{data.explicit_triples}</div>
          <div className="hero-metric-label">Explicit Triples (v1.1)</div>
        </div>
        <div className="hero-metric">
          <div className="hero-metric-val">{data.materialized_triples}</div>
          <div className="hero-metric-label">Materialized (OWL2-RL)</div>
        </div>
        <div className="hero-metric">
          <div className="hero-metric-val">{data.class_count} / {data.object_property_count} / {data.datatype_property_count}</div>
          <div className="hero-metric-label">Classes / Obj / Data Props</div>
        </div>
      </div>

      {section === 'classes' && (
        <div className="dossier-table-wrap">
          <table className="dossier-table">
            <thead>
              <tr>
                <th>Class URI</th>
                <th>Parent Class</th>
                <th>Instances (v1.1)</th>
                <th>Definition</th>
              </tr>
            </thead>
            <tbody>
              {data.classes
                .filter((c) => !q || c.uri.toLowerCase().includes(q) || c.comment.toLowerCase().includes(q))
                .map((c) => (
                  <tr key={c.uri}>
                    <td className="font-mono" style={{ fontWeight: 600 }}>{c.uri}</td>
                    <td className="font-mono" style={{ fontSize: '0.76rem' }}>{c.parent || 'owl:Thing'}</td>
                    <td className="font-mono">{c.instance_count}</td>
                    <td style={{ fontSize: '0.82rem' }}>{c.comment}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {section === 'properties' && (
        <div className="dossier-table-wrap">
          <table className="dossier-table">
            <thead>
              <tr>
                <th>Property URI</th>
                <th>Domain → Range</th>
                <th>OWL 2 RL Axioms</th>
                <th>Explicit</th>
                <th>Inferred</th>
              </tr>
            </thead>
            <tbody>
              {data.object_properties
                .filter((p) => !q || p.uri.toLowerCase().includes(q) || (p.domain || '').toLowerCase().includes(q) || (p.range || '').toLowerCase().includes(q))
                .map((p) => (
                  <tr key={p.uri}>
                    <td className="font-mono" style={{ fontWeight: 600 }}>{p.uri}</td>
                    <td className="font-mono" style={{ fontSize: '0.75rem' }}>
                      {p.domain || '*'} → {p.range || '*'}
                    </td>
                    <td className="font-mono" style={{ fontSize: '0.72rem' }}>
                      {[
                        p.symmetric ? 'owl:SymmetricProperty' : '',
                        p.inverse_of ? `owl:inverseOf(${p.inverse_of})` : '',
                        p.property_chain ? 'owl:propertyChainAxiom (×2)' : '',
                      ]
                        .filter(Boolean)
                        .join(' · ') || '—'}
                    </td>
                    <td className="font-mono">{p.explicit_count}</td>
                    <td className="font-mono" style={{ color: p.inferred_count > 0 ? 'var(--inferred)' : undefined, fontWeight: p.inferred_count > 0 ? 700 : 400 }}>
                      {p.inferred_count > 0 ? `+${p.inferred_count}` : '0'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {section === 'cqs' && (
        <div className="dossier-table-wrap">
          <table className="dossier-table">
            <thead>
              <tr>
                <th>CQ</th>
                <th>Category</th>
                <th>Question</th>
                <th>Iteration 1</th>
                <th>v1.1 Status</th>
                <th>Rows (Exp → Inf)</th>
                {onRunQuestion && <th>Try Live</th>}
              </tr>
            </thead>
            <tbody>
              {data.cq_mapping
                .filter((cq) => !q || cq.cq_id.toLowerCase().includes(q) || cq.question.toLowerCase().includes(q) || cq.category.toLowerCase().includes(q))
                .map((cq) => {
                  const ver = data.sparql_verification?.results?.[cq.cq_id];
                  return (
                    <tr key={cq.cq_id}>
                      <td className="font-mono" style={{ fontWeight: 700 }}>{cq.cq_id}</td>
                      <td className="font-mono" style={{ fontSize: '0.73rem' }}>{cq.category}</td>
                      <td style={{ fontSize: '0.82rem' }}>{cq.question}</td>
                      <td style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{cq.v1_status}</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--explicit)' }}>{cq.v1_1_status}</td>
                      <td className="font-mono" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                        {ver ? `${ver.explicit_rows} → ${ver.inferred_rows}` : '—'}
                      </td>
                      {onRunQuestion && (
                        <td>
                          <button
                            type="button"
                            className="graph-mini-btn on-explicit"
                            onClick={() => onRunQuestion(cq.question)}
                            title={`Run ${cq.cq_id} live in Ask & Graph`}
                          >
                            Ask →
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
