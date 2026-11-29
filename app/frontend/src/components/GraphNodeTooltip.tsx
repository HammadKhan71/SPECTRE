import React from 'react';
import type { GraphEdge, GraphNode } from '../types';

interface Props {
  node: GraphNode;
  edges: GraphEdge[];
  nodesById: Map<string, GraphNode>;
  x: number;
  y: number;
  containerWidth: number;
  containerHeight: number;
}

export function formatMarketCap(cap: number): string {
  if (!cap || cap <= 0) return '';
  if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
  if (cap >= 1e9) return `$${(cap / 1e9).toFixed(1)}B`;
  return `$${(cap / 1e6).toFixed(0)}M`;
}

export const GraphNodeTooltip: React.FC<Props> = ({
  node,
  edges,
  nodesById,
  x,
  y,
  containerWidth,
  containerHeight,
}) => {
  const connected = edges.filter((e) => e.source === node.id || e.target === node.id);
  const expCount = connected.filter((e) => e.status === 'EXPLICIT').length;
  const infCount = connected.filter((e) => e.status === 'INFERRED').length;
  const predCount = connected.filter((e) => e.status === 'PREDICTED').length;

  // Keep tooltip comfortably inside viewport bounds
  const tipW = 276;
  const tipH = 195;
  const left = x + 16 + tipW > containerWidth ? Math.max(8, x - tipW - 14) : x + 16;
  const top = y + 14 + tipH > containerHeight ? Math.max(8, containerHeight - tipH - 12) : Math.max(8, y - 12);

  // Pick up to 4 most informative edges (prioritizing explicit + inferred)
  const previewEdges = [
    ...connected.filter((e) => e.status === 'INFERRED').slice(0, 2),
    ...connected.filter((e) => e.status === 'EXPLICIT').slice(0, 2),
    ...connected.filter((e) => e.status === 'PREDICTED').slice(0, 1),
  ].slice(0, 4);

  return (
    <div className="graph-tooltip" style={{ left, top }} role="tooltip">
      <div className="graph-tooltip-head">
        <span className="graph-tooltip-title">{node.label}</span>
        <span className="graph-tooltip-uri">{node.id}</span>
      </div>

      <div className="graph-tooltip-meta">
        <span>TYPE: {node.type}</span>
        {node.sector && node.sector !== node.type && <span>· {node.sector}</span>}
        {node.marketCap > 0 && <span>· MCAP {formatMarketCap(node.marketCap)}</span>}
      </div>

      <div className="graph-tooltip-counts">
        <span className="stamp-explicit" style={{ fontSize: '0.6rem' }}>{expCount} EXP</span>
        <span className="stamp-inferred" style={{ fontSize: '0.6rem' }}>{infCount} INF</span>
        {predCount > 0 && <span className="stamp-predicted" style={{ fontSize: '0.6rem' }}>{predCount} PRED</span>}
      </div>

      {previewEdges.length > 0 && (
        <div className="graph-tooltip-edges">
          {previewEdges.map((e) => {
            const outgoing = e.source === node.id;
            const otherId = outgoing ? e.target : e.source;
            const otherNode = nodesById.get(otherId);
            const otherLbl = otherNode?.ticker || otherNode?.label?.slice(0, 22) || otherId;
            const arrow = outgoing ? '→' : '←';
            const tag = e.status === 'INFERRED' ? '[INF]' : e.status === 'PREDICTED' ? '[PRED]' : '[EXP]';
            return (
              <div key={e.id} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <span style={{ color: e.status === 'INFERRED' ? 'var(--inferred)' : e.status === 'PREDICTED' ? 'var(--signal)' : 'var(--explicit)' }}>
                  {tag}
                </span>{' '}
                {arrow} <strong>{e.relation}</strong> {otherLbl}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
