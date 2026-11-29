import React, { useMemo, useRef, useState } from 'react';
import type { GraphEdge, GraphNode, GraphPayload } from '../types';
import type { GraphStory, GraphStoryStep, StoryEdge } from '../utils/graphStory';
import { GraphNodeTooltip } from './GraphNodeTooltip';

interface Props {
  graph: GraphPayload | null;
  story: GraphStory;
  activeStep: GraphStoryStep | null;
  selectedFactNodes: string[];
  pinnedNodeId: string | null;
  focusOnly: boolean;
  showExplicit: boolean;
  showInferred: boolean;
  showPredicted: boolean;
  showLabels: boolean;
  zoomScale: number;
  onSelectNode: (nodeId: string) => void;
}

const RISK_SHORT_2D: Record<string, string> = {
  'risk:RISK_SEMICONDUCTOR_SHORTAGE': 'Chip Shortage',
  'risk:RISK_CHINA_GEOPOLITICAL': 'China–US Risk',
  'risk:RISK_INTEREST_RATE': 'Interest Rates',
  'risk:RISK_ENERGY_PRICE': 'Energy Price',
  'risk:RISK_REGULATORY_AI': 'AI Regulation',
  'risk:RISK_CYBER_SECURITY': 'Cybersecurity',
  'risk:RISK_PATENT_LITIGATION': 'Patent Risk',
  'risk:RISK_LIQUIDITY_CRUNCH': 'Liquidity Risk',
};

function shortLabel2D(n: GraphNode): string {
  if (n.ticker) return n.ticker;
  if (n.id in RISK_SHORT_2D) return RISK_SHORT_2D[n.id];
  if (n.id.startsWith('co:')) return n.id.slice(3);
  return n.label.length > 16 ? `${n.label.slice(0, 14)}…` : n.label;
}

export const ContagionGraph2D: React.FC<Props> = ({
  graph,
  story,
  activeStep,
  selectedFactNodes,
  pinnedNodeId,
  focusOnly,
  showExplicit,
  showInferred,
  showPredicted,
  showLabels,
  zoomScale,
  onSelectNode,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [hoveredNode, setHoveredNode] = useState<{ node: GraphNode; x: number; y: number } | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<StoryEdge | null>(null);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; px: number; py: number }>({
    active: false,
    sx: 0,
    sy: 0,
    px: 0,
    py: 0,
  });

  const selectedSet = useMemo(() => new Set(selectedFactNodes), [selectedFactNodes]);
  const nodesById = useMemo(() => {
    const m = new Map<string, GraphNode>();
    graph?.nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [graph]);

  // Extract clean directional subgraph matching the exact active step
  const slice = useMemo(() => {
    if (!graph) {
      return {
        visibleNodes: [] as GraphNode[],
        activeNodeSet: new Set<string>(),
        visibleEdges: [] as Array<StoryEdge & { isCurrentStep: boolean }>,
        isDirectedColumns: false,
      };
    }

    if (story.mode !== 'idle' && activeStep) {
      const visSet = new Set(activeStep.visibleNodeIds);
      const actSet = new Set(activeStep.activeNodeIds);
      const actEdgeIds = new Set(activeStep.activeEdges.map((e) => e.id));
      const edges = activeStep.visibleEdges
        .filter((e) => {
          if (e.status === 'EXPLICIT' && !showExplicit) return false;
          if (e.status === 'INFERRED' && !showInferred) return false;
          if (e.status === 'PREDICTED' && !showPredicted) return false;
          return true;
        })
        .map((e) => ({ ...e, isCurrentStep: actEdgeIds.has(e.id) }));
      return {
        visibleNodes: graph.nodes.filter((n) => visSet.has(n.id)),
        activeNodeSet: actSet,
        visibleEdges: edges,
        isDirectedColumns: true,
      };
    }

    if (pinnedNodeId && nodesById.has(pinnedNodeId)) {
      const visSet = new Set<string>([pinnedNodeId]);
      const edges: Array<StoryEdge & { isCurrentStep: boolean }> = [];
      graph.edges.forEach((e: GraphEdge) => {
        if (e.status === 'EXPLICIT' && !showExplicit) return;
        if (e.status === 'INFERRED' && !showInferred) return;
        if (e.status === 'PREDICTED' && !showPredicted) return;
        if (e.source === pinnedNodeId || e.target === pinnedNodeId) {
          visSet.add(e.source);
          visSet.add(e.target);
          edges.push({
            id: e.id,
            source: e.source,
            target: e.target,
            relation: e.relation,
            status: e.status,
            label: e.relation,
            stepIndex: 0,
            isCurrentStep: true,
          });
        }
      });
      return {
        visibleNodes: graph.nodes.filter((n) => visSet.has(n.id)),
        activeNodeSet: visSet,
        visibleEdges: edges.slice(0, 24),
        isDirectedColumns: false,
      };
    }

    const visNodes = graph.nodes.filter((n) => !focusOnly || n.type === 'Company' || n.type.includes('Risk'));
    const visSet = new Set(visNodes.map((n) => n.id));
    const edges: Array<StoryEdge & { isCurrentStep: boolean }> = [];
    graph.edges.forEach((e: GraphEdge) => {
      if (!visSet.has(e.source) || !visSet.has(e.target)) return;
      if (e.status === 'EXPLICIT' && !showExplicit) return;
      if (e.status === 'INFERRED' && !showInferred) return;
      if (e.status === 'PREDICTED' && !showPredicted) return;
      if (focusOnly && !['dependsOnSupplier', 'isExposedToRisk', 'isSubsidiaryOf'].includes(e.relation)) return;
      edges.push({
        id: e.id,
        source: e.source,
        target: e.target,
        relation: e.relation,
        status: e.status,
        label: e.relation,
        stepIndex: 0,
        isCurrentStep: e.relation === 'dependsOnSupplier',
      });
    });
    return { visibleNodes: visNodes, activeNodeSet: visSet, visibleEdges: edges, isDirectedColumns: false };
  }, [graph, story, activeStep, pinnedNodeId, nodesById, focusOnly, showExplicit, showInferred, showPredicted]);

  // Clean Left-to-Right Layered Diagram in Query Mode, or Radial Core in Idle Mode
  const layout = useMemo(() => {
    const pos = new Map<string, { x: number; y: number }>();
    const tierHeaders: Array<{ x: number; label: string }> = [];

    if (slice.isDirectedColumns && slice.visibleNodes.length > 0) {
      const buckets = new Map<number, GraphNode[]>();
      slice.visibleNodes.forEach((n) => {
        const t = story.nodeTier.get(n.id) ?? 1;
        const arr = buckets.get(t) || [];
        arr.push(n);
        buckets.set(t, arr);
      });
      const tiers = Array.from(buckets.keys()).sort((a, b) => a - b);
      const colNames: Record<number, string> = {
        0: 'ANCHOR / BUYERS',
        1: 'INTERMEDIARIES',
        2: 'FINANCIAL RISKS',
        3: 'EVENTS / TIER-3',
      };
      tiers.forEach((tierKey, colIdx) => {
        const list = buckets.get(tierKey) || [];
        const x = tiers.length === 1 ? 375 : 105 + (colIdx / (tiers.length - 1)) * 540;
        tierHeaders.push({ x, label: colNames[tierKey] || `TIER ${tierKey + 1}` });
        const spanH = Math.min(390, Math.max(80, (list.length - 1) * 44));
        const topY = 260 - spanH / 2;
        list.forEach((n, idx) => {
          const y = list.length === 1 ? 260 : topY + (idx / (list.length - 1)) * spanH;
          pos.set(n.id, { x, y });
        });
      });
      return { pos, tierHeaders };
    }

    const companies = slice.visibleNodes.filter((n) => n.type === 'Company');
    const risks = slice.visibleNodes.filter((n) => n.type.includes('Risk'));
    const others = slice.visibleNodes.filter((n) => n.type !== 'Company' && !n.type.includes('Risk'));

    companies.forEach((n, idx) => {
      const a = (idx / Math.max(companies.length, 1)) * Math.PI * 2 - Math.PI / 2;
      pos.set(n.id, { x: 375 + Math.cos(a) * 215, y: 260 + Math.sin(a) * 180 });
    });
    risks.forEach((n, idx) => {
      const a = (idx / Math.max(risks.length, 1)) * Math.PI * 2;
      pos.set(n.id, { x: 375 + Math.cos(a) * 86, y: 260 + Math.sin(a) * 72 });
    });
    others.forEach((n, idx) => {
      const a = (idx / Math.max(others.length, 1)) * Math.PI * 2 + 0.35;
      pos.set(n.id, { x: 375 + Math.cos(a) * 270, y: 260 + Math.sin(a) * 210 });
    });
    return { pos, tierHeaders };
  }, [slice, story]);

  if (!graph) {
    return <div style={{ padding: '2rem', fontFamily: 'IBM Plex Mono, monospace', fontSize: '0.8rem' }}>Loading KG schematic...</div>;
  }

  const hoverId = hoveredNode?.node.id || null;
  const baseW = 750;
  const baseH = 520;
  const vw = baseW / zoomScale;
  const vh = baseH / zoomScale;
  const vx = 375 - vw / 2 - pan.x;
  const vy = 260 - vh / 2 - pan.y;
  const rectW = wrapRef.current?.clientWidth || 680;
  const rectH = wrapRef.current?.clientHeight || 500;

  return (
    <div
      ref={wrapRef}
      style={{ position: 'relative', width: '100%', height: '100%', cursor: dragRef.current.active ? 'grabbing' : 'grab' }}
      onMouseDown={(e) => {
        dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
      }}
      onMouseMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = (e.clientX - dragRef.current.sx) / zoomScale;
        const dy = (e.clientY - dragRef.current.sy) / zoomScale;
        setPan({ x: dragRef.current.px + dx, y: dragRef.current.py + dy });
      }}
      onMouseUp={() => {
        dragRef.current.active = false;
      }}
      onMouseLeave={() => {
        dragRef.current.active = false;
        setHoveredNode(null);
        setHoveredEdge(null);
      }}
    >
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ width: '100%', height: '100%' }} role="img" aria-label="2D Directional Contagion Diagram">
        <defs>
          <marker id="arrow-exp" viewBox="0 0 10 10" refX="14" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--explicit)" />
          </marker>
          <marker id="arrow-inf" viewBox="0 0 10 10" refX="14" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--inferred)" />
          </marker>
          <marker id="arrow-pred" viewBox="0 0 10 10" refX="14" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--signal)" />
          </marker>
        </defs>

        {/* Directional Column Guides in Query Mode */}
        {layout.tierHeaders.map((th) => (
          <g key={th.label} pointerEvents="none">
            <line x1={th.x} y1={44} x2={th.x} y2={480} stroke="var(--ink-faint)" strokeDasharray="3 5" />
            <text
              x={th.x}
              y={32}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              fill="var(--ink-muted)"
              letterSpacing="0.8"
            >
              {th.label}
            </text>
          </g>
        ))}

        {/* Directed Curved SVG Edges with Arrowheads & Signal Pulses */}
        {slice.visibleEdges.map((e, idx) => {
          const p1 = layout.pos.get(e.source);
          const p2 = layout.pos.get(e.target);
          if (!p1 || !p2) return null;

          const incidentToHover = hoverId ? e.source === hoverId || e.target === hoverId : false;
          const isEdgeHovered = hoveredEdge?.id === e.id;
          const stroke =
            e.status === 'INFERRED'
              ? 'var(--inferred)'
              : e.status === 'PREDICTED'
              ? 'var(--signal)'
              : 'var(--explicit)';
          const marker =
            e.status === 'INFERRED'
              ? 'url(#arrow-inf)'
              : e.status === 'PREDICTED'
              ? 'url(#arrow-pred)'
              : 'url(#arrow-exp)';

          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - (slice.isDirectedColumns ? 16 : 8) * (idx % 2 === 0 ? 1 : -0.7);
          const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
          const op = hoverId
            ? incidentToHover
              ? 0.96
              : 0.08
            : slice.isDirectedColumns
            ? e.isCurrentStep
              ? 0.92
              : 0.28
            : 0.48;

          return (
            <g key={e.id}>
              <path
                d={d}
                fill="none"
                stroke={isEdgeHovered ? 'var(--signal)' : stroke}
                strokeWidth={isEdgeHovered ? 2.8 : e.isCurrentStep && slice.isDirectedColumns ? 2.1 : 1.25}
                strokeDasharray={e.status === 'INFERRED' ? '6 4' : e.status === 'PREDICTED' ? '2 4' : undefined}
                opacity={isEdgeHovered ? 1 : op}
                markerEnd={slice.isDirectedColumns || pinnedNodeId ? marker : undefined}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredEdge(e)}
                onMouseLeave={() => setHoveredEdge(null)}
              />
              {slice.isDirectedColumns && e.isCurrentStep && idx < 6 && (
                <circle r={3.4} fill={stroke} pointerEvents="none">
                  <animateMotion dur={`${2.1 + (idx % 3) * 0.4}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {slice.visibleNodes.map((n) => {
          const p = layout.pos.get(n.id);
          if (!p) return null;
          const isSel = selectedSet.has(n.id) || pinnedNodeId === n.id;
          const isHov = hoverId === n.id;
          const isAct = slice.activeNodeSet.has(n.id) || isSel || isHov;
          const isRisk = n.type.includes('Risk');
          const isCompany = n.type === 'Company';

          const fill = isSel || isHov ? 'var(--signal)' : isRisk ? 'var(--signal)' : isCompany ? 'var(--ink)' : 'var(--explicit)';

          return (
            <g
              key={n.id}
              transform={`translate(${p.x}, ${p.y})`}
              style={{ cursor: 'pointer' }}
              onMouseEnter={(e) => {
                const rect = wrapRef.current?.getBoundingClientRect();
                if (rect) setHoveredNode({ node: n, x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseMove={(e) => {
                const rect = wrapRef.current?.getBoundingClientRect();
                if (rect) setHoveredNode({ node: n, x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(n.id);
              }}
            >
              {(isSel || isHov || (isRisk && slice.isDirectedColumns)) && <circle className="svg-pulse-ring" />}
              {isRisk ? (
                <rect x={-7} y={-7} width={14} height={14} transform="rotate(45)" fill={fill} opacity={isAct ? 1 : 0.45} />
              ) : isCompany ? (
                <circle r={isSel || isHov ? 8.5 : 6.2} fill={fill} opacity={isAct ? 1 : 0.45} />
              ) : (
                <rect x={-5.5} y={-5.5} width={11} height={11} fill={fill} opacity={isAct ? 1 : 0.4} />
              )}

              {showLabels && (
                <text
                  x={slice.isDirectedColumns ? 0 : p.x < 375 ? -13 : 13}
                  y={slice.isDirectedColumns ? -12 : 3}
                  textAnchor={slice.isDirectedColumns ? 'middle' : p.x < 375 ? 'end' : 'start'}
                  fontSize="9.5"
                  fontWeight={isSel || isHov || isRisk ? 700 : 500}
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isSel || isHov || isRisk ? 'var(--signal)' : 'var(--ink)'}
                >
                  {shortLabel2D(n)}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hoveredNode && (
        <GraphNodeTooltip
          node={hoveredNode.node}
          edges={graph.edges}
          nodesById={nodesById}
          x={hoveredNode.x}
          y={hoveredNode.y}
          containerWidth={rectW}
          containerHeight={rectH}
        />
      )}

      <div className="graph-hud-caption">
        <span className="graph-hud-pill">
          {hoveredEdge
            ? `[${hoveredEdge.status}] ${hoveredEdge.source} ──(${hoveredEdge.label})──▶ ${hoveredEdge.target}`
            : slice.isDirectedColumns
            ? `2D DIRECTED TRACE · ${slice.visibleNodes.length} NODES · ${slice.visibleEdges.length} ARROWS`
            : `2D SCHEMATIC · ${slice.visibleNodes.length} NODES · HOVER EDGE OR CLICK NODE TO ISOLATE`}
        </span>
        <span className="graph-hud-pill">ZOOM {Math.round(zoomScale * 100)}%</span>
      </div>
    </div>
  );
};
