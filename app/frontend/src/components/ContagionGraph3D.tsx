import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { GraphEdge, GraphNode, GraphPayload } from '../types';
import type { GraphStory, GraphStoryStep, StoryEdge } from '../utils/graphStory';
import { createCompanyLogoTexture } from '../utils/companyLogos';
import { GraphNodeTooltip } from './GraphNodeTooltip';

interface Props {
  graph: GraphPayload | null;
  theme: 'light' | 'dark';
  story: GraphStory;
  activeStep: GraphStoryStep | null;
  selectedFactNodes: string[];
  pinnedNodeId: string | null;
  focusOnly: boolean;
  showExplicit: boolean;
  showInferred: boolean;
  showPredicted: boolean;
  showLabels: boolean;
  autoOrbit: boolean;
  zoomStep: number;
  onSelectNode: (nodeId: string) => void;
  pulseKey: number;
}

interface ProjectedTag {
  id: string;
  text: string;
  x: number;
  y: number;
  isRisk: boolean;
  isSelected: boolean;
}

interface ProjectedEdgeLabel {
  id: string;
  text: string;
  x: number;
  y: number;
  status: 'EXPLICIT' | 'INFERRED' | 'PREDICTED';
}

const SECTOR_ORDER = [
  'Technology',
  'Communication Services',
  'Consumer Cyclical',
  'Financial Services',
  'Industrials',
  'Energy',
  'Healthcare',
  'Consumer Defensive',
];

const RISK_SHORT_LABELS: Record<string, string> = {
  'risk:RISK_SEMICONDUCTOR_SHORTAGE': 'Semiconductor Shortage',
  'risk:RISK_CHINA_GEOPOLITICAL': 'China–US Risk',
  'risk:RISK_INTEREST_RATE': 'Interest Rates',
  'risk:RISK_ENERGY_PRICE': 'Energy Volatility',
  'risk:RISK_REGULATORY_AI': 'AI Regulation',
  'risk:RISK_CYBER_SECURITY': 'Cybersecurity',
  'risk:RISK_PATENT_LITIGATION': 'Patent Litigation',
  'risk:RISK_LIQUIDITY_CRUNCH': 'Liquidity Crunch',
};

function shortTag(n: GraphNode): string {
  if (n.ticker) return n.ticker;
  if (n.id in RISK_SHORT_LABELS) return RISK_SHORT_LABELS[n.id];
  if (n.id.startsWith('co:')) return n.id.slice(3);
  if (n.id.startsWith('exec:')) return n.label;
  if (n.id.startsWith('event:')) return n.label.length > 24 ? `${n.label.slice(0, 22)}…` : n.label;
  return n.label.length > 18 ? `${n.label.slice(0, 16)}…` : n.label;
}

/**
 * Computes clean directional 3D positions:
 * - In QUERY FOCUS mode: arranges active subgraph nodes along a curved 3D spherical arc
 *   organized by directional tier (left -> right) with vertical spread so ZERO nodes collide
 *   and contagion direction is immediately legible.
 * - In IDLE mode: arranges core companies & risks cleanly on concentric Fibonacci spheres.
 */
function computePositions(
  nodes: GraphNode[],
  story: GraphStory,
  visibleNodeIds: Set<string>,
  focusOnly: boolean,
): Map<string, THREE.Vector3> {
  const pos = new Map<string, THREE.Vector3>();
  const isQueryFocused = story.mode !== 'idle' && visibleNodeIds.size > 0;

  if (isQueryFocused) {
    // Group visible nodes by tier (0..3) and compact empty tiers
    const tierBuckets = new Map<number, GraphNode[]>();
    nodes.forEach((n) => {
      if (!visibleNodeIds.has(n.id)) return;
      const t = story.nodeTier.get(n.id) ?? 1;
      const arr = tierBuckets.get(t) || [];
      arr.push(n);
      tierBuckets.set(t, arr);
    });

    const sortedTiers = Array.from(tierBuckets.keys()).sort((a, b) => a - b);
    const tierCount = Math.max(sortedTiers.length, 1);

    sortedTiers.forEach((tierKey, colIdx) => {
      const list = tierBuckets.get(tierKey) || [];
      const u = tierCount === 1 ? 0 : (colIdx / (tierCount - 1)) * 2 - 1; // -1..+1
      // Gentle curved 3D spherical amphitheater arc framed cleanly inside narrow/wide viewports
      const baseX = u * (tierCount === 2 ? 4.4 : 5.8);
      const baseZ = Math.cos(u * 1.05) * 2.6 - 0.8;

      const count = list.length;
      const maxSpanY = Math.min(7.4, Math.max(2.2, (count - 1) * 1.15));
      list.forEach((n, idx) => {
        const v = count === 1 ? 0 : (idx / (count - 1)) * 2 - 1; // -1..+1
        const y = -v * (maxSpanY / 2);
        const zCurve = Math.cos(v * 1.1) * 1.7 + (idx % 2 === 0 ? 0.45 : -0.45);
        pos.set(n.id, new THREE.Vector3(baseX, y, baseZ + zCurve));
      });
    });

    if (!focusOnly) {
      // Place background context nodes far back on a subtle spherical ring
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const bg = nodes.filter((n) => !visibleNodeIds.has(n.id));
      bg.forEach((n, idx) => {
        const y = 1 - ((idx + 0.5) / Math.max(bg.length, 1)) * 2;
        const rRing = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * idx;
        pos.set(n.id, new THREE.Vector3(Math.cos(theta) * rRing * 13.5, y * 11, Math.sin(theta) * rRing * 8 - 10));
      });
    }
    return pos;
  }

  // IDLE mode: serene concentric Fibonacci sphere (risks inside, companies on main globe)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const risks = nodes.filter((n) => n.type.includes('Risk'));
  const companies = nodes
    .filter((n) => n.type === 'Company')
    .sort((a, b) => {
      const ia = SECTOR_ORDER.indexOf(a.sector);
      const ib = SECTOR_ORDER.indexOf(b.sector);
      if (ia !== ib) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      return (b.marketCap || 0) - (a.marketCap || 0);
    });
  const others = nodes.filter((n) => n.type !== 'Company' && !n.type.includes('Risk'));

  const place = (list: GraphNode[], r: number, phase: number) => {
    const count = Math.max(list.length, 1);
    list.forEach((n, idx) => {
      const y = count === 1 ? 0 : 1 - ((idx + 0.5) / count) * 2;
      const rRing = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx + phase;
      pos.set(n.id, new THREE.Vector3(Math.cos(theta) * rRing * r, y * r * 0.94, Math.sin(theta) * rRing * r));
    });
  };
  place(risks, 3.8, 0.4);
  place(companies, 8.2, 0.0);
  place(others, 10.9, 1.3);
  return pos;
}

function buildDirectedCurve(p1: THREE.Vector3, p2: THREE.Vector3, bow = 0.22): THREE.QuadraticBezierCurve3 {
  const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  // Gently bow upward/forward perpendicular to the segment so parallel & reverse edges never collide
  const lift = new THREE.Vector3(-dir.y * 0.14, Math.max(0.6, len * bow * 0.45), len * bow * 0.55);
  mid.add(lift);
  return new THREE.QuadraticBezierCurve3(p1, mid, p2);
}

export const ContagionGraph3D: React.FC<Props> = ({
  graph,
  theme,
  story,
  activeStep,
  selectedFactNodes,
  pinnedNodeId,
  focusOnly,
  showExplicit,
  showInferred,
  showPredicted,
  showLabels,
  autoOrbit,
  zoomStep,
  onSelectNode,
  pulseKey,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ node: GraphNode; x: number; y: number } | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [projectedLabels, setProjectedLabels] = useState<ProjectedTag[]>([]);
  const [projectedEdgeLabels, setProjectedEdgeLabels] = useState<ProjectedEdgeLabel[]>([]);
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 680, h: 500 });
  const [webglError, setWebglError] = useState<boolean>(false);

  const selectedSet = useMemo(() => new Set(selectedFactNodes), [selectedFactNodes]);
  const nodesById = useMemo(() => {
    const m = new Map<string, GraphNode>();
    graph?.nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [graph]);

  // Determine exact visible nodes & directed edges for the current step (or idle ego/backbone)
  const sceneSlice = useMemo(() => {
    if (!graph) {
      return {
        visibleNodes: new Set<string>(),
        activeNodes: new Set<string>(),
        visibleEdges: [] as Array<StoryEdge & { isCurrentStep: boolean }>,
        isEgoMode: false,
      };
    }

    // 1. Active Query Story mode
    if (story.mode !== 'idle' && activeStep) {
      const visibleNodes = new Set<string>(activeStep.visibleNodeIds);
      const activeNodes = new Set<string>(activeStep.activeNodeIds);
      const activeEdgeIds = new Set<string>(activeStep.activeEdges.map((e) => e.id));

      const edges = activeStep.visibleEdges
        .filter((e) => {
          if (e.status === 'EXPLICIT' && !showExplicit) return false;
          if (e.status === 'INFERRED' && !showInferred) return false;
          if (e.status === 'PREDICTED' && !showPredicted) return false;
          return true;
        })
        .map((e) => ({ ...e, isCurrentStep: activeEdgeIds.has(e.id) }));

      return { visibleNodes, activeNodes, visibleEdges: edges, isEgoMode: false };
    }

    // 2. Idle + Pinned Node -> clean 1-hop Ego Network!
    if (pinnedNodeId && nodesById.has(pinnedNodeId)) {
      const visN = new Set<string>([pinnedNodeId]);
      const edges: Array<StoryEdge & { isCurrentStep: boolean }> = [];
      graph.edges.forEach((e: GraphEdge) => {
        if (e.status === 'EXPLICIT' && !showExplicit) return;
        if (e.status === 'INFERRED' && !showInferred) return;
        if (e.status === 'PREDICTED' && !showPredicted) return;
        if (e.source === pinnedNodeId || e.target === pinnedNodeId) {
          visN.add(e.source);
          visN.add(e.target);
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
      return { visibleNodes: visN, activeNodes: visN, visibleEdges: edges.slice(0, 24), isEgoMode: true };
    }

    // 3. Idle Default -> Clean Spherical Backbone (Core 20 Companies + 8 Risks, Supply Chain Backbone only — NO hairball!)
    const visN = new Set<string>();
    graph.nodes.forEach((n) => {
      if (!focusOnly || n.type === 'Company' || n.type.includes('Risk')) {
        visN.add(n.id);
      }
    });
    const edges: Array<StoryEdge & { isCurrentStep: boolean }> = [];
    graph.edges.forEach((e: GraphEdge) => {
      if (!visN.has(e.source) || !visN.has(e.target)) return;
      if (e.status === 'EXPLICIT' && !showExplicit) return;
      if (e.status === 'INFERRED' && !showInferred) return;
      if (e.status === 'PREDICTED' && !showPredicted) return;
      // In clean Focus idle mode, keep only high-signal supply chain & direct risk links (<= 55 crisp edges)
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
    return { visibleNodes: visN, activeNodes: visN, visibleEdges: edges, isEgoMode: false };
  }, [graph, story, activeStep, pinnedNodeId, nodesById, focusOnly, showExplicit, showInferred, showPredicted]);

  const hoveredIdRef = useRef<string | null>(null);
  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  const zoomStepRef = useRef<number>(zoomStep);
  useEffect(() => {
    zoomStepRef.current = zoomStep;
  }, [zoomStep]);

  const autoOrbitRef = useRef<boolean>(autoOrbit);
  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  const showLabelsRef = useRef<boolean>(showLabels);
  useEffect(() => {
    showLabelsRef.current = showLabels;
    if (!showLabels) {
      setProjectedLabels([]);
      setProjectedEdgeLabels([]);
    }
  }, [showLabels]);

  useEffect(() => {
    if (!containerRef.current || !graph) return;
    const container = containerRef.current;
    setProjectedLabels([]);
    setProjectedEdgeLabels([]);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 500;
    setDims({ w: width, h: height });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    const bgHex = theme === 'dark' ? 0x161513 : 0xefebe3;
    renderer.setClearColor(bgHex, 1);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(bgHex, 38, 80);

    const isFocusedQuery = story.mode !== 'idle';
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 180);
    camera.position.set(0, isFocusedQuery ? 0.4 : 1.8, isFocusedQuery ? 28.5 : 27.5);

    // Warm archival 3-point lighting
    scene.add(
      new THREE.HemisphereLight(
        theme === 'dark' ? 0xf5efe6 : 0xffffff,
        theme === 'dark' ? 0x2b2620 : 0xcbc2b0,
        theme === 'dark' ? 1.15 : 1.05,
      ),
    );
    const keyLight = new THREE.DirectionalLight(0xfff8ee, theme === 'dark' ? 1.35 : 1.15);
    keyLight.position.set(12, 16, 20);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(theme === 'dark' ? 0xec5b3f : 0x875914, 0.5);
    rimLight.position.set(-14, -8, -12);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const posMap = computePositions(graph.nodes, story, sceneSlice.visibleNodes, focusOnly);

    const palette = {
      ink: theme === 'dark' ? 0xeae4d8 : 0x22201d,
      ghost: theme === 'dark' ? 0x3b3832 : 0xbdb6a8,
      explicit: theme === 'dark' ? 0x66b38b : 0x23533c,
      inferred: theme === 'dark' ? 0xdfa446 : 0x875914,
      signal: theme === 'dark' ? 0xec5b3f : 0xc22e19,
      wire: theme === 'dark' ? 0x524c43 : 0x9b9282,
    };

    const clickableMeshes: THREE.Object3D[] = [];
    const riskMeshes: THREE.Mesh[] = [];
    const shockRings: Array<{ mesh: THREE.Mesh; phase: number }> = [];
    const labelCandidates: Array<{ node: GraphNode; mesh: THREE.Object3D; isSelected: boolean; priority: number }> = [];
    const edgeLabelAnchors: Array<{ id: string; text: string; pos: THREE.Vector3; status: 'EXPLICIT' | 'INFERRED' | 'PREDICTED' }> = [];
    const edgeRecords: Array<{ line: THREE.Line; cone?: THREE.Mesh; source: string; target: string; baseOpacity: number }> = [];
    const pulseTracks: Array<{ pts: THREE.Vector3[]; mesh: THREE.Mesh; speed: number; t: number }> = [];
    const disposables: Array<{ dispose: () => void }> = [];

    // Subtle spherical armillary guide in Idle mode (so idle looks architectural and serene)
    if (!isFocusedQuery) {
      const globeWireGeo = new THREE.IcosahedronGeometry(8.2, 1);
      const globeEdgesGeo = new THREE.EdgesGeometry(globeWireGeo);
      const globeWireMat = new THREE.LineBasicMaterial({
        color: palette.wire,
        transparent: true,
        opacity: theme === 'dark' ? 0.12 : 0.11,
      });
      disposables.push(globeWireGeo, globeEdgesGeo, globeWireMat);
      rootGroup.add(new THREE.LineSegments(globeEdgesGeo, globeWireMat));

      const eqGeo = new THREE.RingGeometry(8.38, 8.43, 84);
      const eqMat = new THREE.MeshBasicMaterial({
        color: palette.wire,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: theme === 'dark' ? 0.2 : 0.16,
      });
      disposables.push(eqGeo, eqMat);
      const eq = new THREE.Mesh(eqGeo, eqMat);
      eq.rotation.x = Math.PI / 2;
      rootGroup.add(eq);
    }

    const octaGeo = new THREE.OctahedronGeometry(0.54, 0);
    const diamondGeo = new THREE.OctahedronGeometry(0.36, 0);
    const coneGeo = new THREE.ConeGeometry(0.15, 0.44, 10);
    const orbGeo = new THREE.SphereGeometry(0.16, 12, 12);
    disposables.push(octaGeo, diamondGeo, coneGeo, orbGeo);

    // Render Nodes
    graph.nodes.forEach((n) => {
      const isVisible = sceneSlice.visibleNodes.has(n.id);
      if (focusOnly && !isVisible) return;
      const p = posMap.get(n.id);
      if (!p) return;

      const isSelected = selectedSet.has(n.id) || pinnedNodeId === n.id;
      const isActive = sceneSlice.activeNodes.has(n.id) || isSelected;
      const isRisk = n.type.includes('Risk');
      const isCompany = n.type === 'Company';

      const color = isSelected
        ? palette.signal
        : !isVisible
        ? palette.ghost
        : isRisk
        ? palette.signal
        : isCompany
        ? palette.ink
        : palette.explicit;

      const mcapScale = isCompany
        ? n.marketCap > 2.2e12
          ? 1.24
          : n.marketCap > 7e11
          ? 1.08
          : 0.92
        : 1.0;
      const scale = isSelected ? 1.48 : isFocusedQuery && isActive ? 1.15 * mcapScale : mcapScale;

      let nodeObj: THREE.Object3D;
      if (isCompany) {
        const logoTex = createCompanyLogoTexture(n.id, n.ticker, theme, isSelected);
        const spriteMat = new THREE.SpriteMaterial({
          map: logoTex,
          transparent: true,
          opacity: !isVisible ? 0.2 : isActive ? 1.0 : 0.52,
          alphaTest: 0.04,
          depthWrite: isActive,
          fog: !isActive,
        });
        disposables.push(logoTex, spriteMat);
        const sprite = new THREE.Sprite(spriteMat);
        sprite.position.copy(p);
        const spriteSize = scale * 1.48;
        sprite.scale.set(spriteSize, spriteSize, 1);
        sprite.userData = { node: n };
        rootGroup.add(sprite);
        nodeObj = sprite;
      } else {
        const mat = new THREE.MeshStandardMaterial({
          color,
          roughness: isRisk ? 0.26 : 0.34,
          metalness: 0.12,
          emissive: isSelected || (isRisk && isActive) ? palette.signal : 0x000000,
          emissiveIntensity: isSelected ? 0.36 : isRisk && isActive ? 0.22 : 0,
          transparent: !isVisible || !isActive,
          opacity: !isVisible ? 0.14 : isActive ? 1.0 : 0.45,
        });
        disposables.push(mat);

        const geo = isRisk ? octaGeo : diamondGeo;
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(p);
        mesh.scale.setScalar(scale);
        mesh.userData = { node: n };
        rootGroup.add(mesh);
        nodeObj = mesh;
        if (isRisk && isVisible) riskMeshes.push(mesh);
      }

      if (isVisible) clickableMeshes.push(nodeObj);

      if (isVisible && (isFocusedQuery || sceneSlice.isEgoMode || isSelected || isRisk || n.marketCap > 1.3e12)) {
        labelCandidates.push({
          node: n,
          mesh: nodeObj,
          isSelected,
          priority: isSelected ? 100 : isRisk ? 80 : isActive ? 60 : 20,
        });
      }

      if (isVisible && (isSelected || (isFocusedQuery && isRisk) || (isFocusedQuery && isActive && sceneSlice.activeNodes.size <= 8))) {
        const ringInner = isCompany ? 0.88 : 0.62;
        const ringGeo = new THREE.RingGeometry(ringInner, ringInner + 0.11, 28);
        const ringMat = new THREE.MeshBasicMaterial({
          color: isSelected || isRisk ? palette.signal : palette.inferred,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        });
        disposables.push(ringGeo, ringMat);
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(p);
        rootGroup.add(ring);
        shockRings.push({ mesh: ring, phase: shockRings.length * 0.7 });
      }
    });

    labelCandidates.sort((a, b) => b.priority - a.priority);

    // Render Directed Curved Edges + 3D Cone Arrowheads + Signal Orbs
    const upAxis = new THREE.Vector3(0, 1, 0);
    let edgeLabelCount = 0;

    sceneSlice.visibleEdges.forEach((e, idx) => {
      const p1 = posMap.get(e.source);
      const p2 = posMap.get(e.target);
      if (!p1 || !p2) return;

      const curve = buildDirectedCurve(p1, p2, isFocusedQuery ? 0.26 : 0.16);
      const pts = curve.getPoints(22);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      disposables.push(geo);

      const color =
        e.status === 'INFERRED'
          ? palette.inferred
          : e.status === 'PREDICTED'
          ? palette.signal
          : palette.explicit;

      const isStepActive = e.isCurrentStep;
      const baseOp = isFocusedQuery
        ? isStepActive
          ? 0.94
          : 0.28
        : sceneSlice.isEgoMode
        ? 0.86
        : 0.36;

      let line: THREE.Line;
      if (e.status === 'INFERRED') {
        const mat = new THREE.LineDashedMaterial({
          color,
          dashSize: 0.45,
          gapSize: 0.25,
          transparent: true,
          opacity: baseOp,
        });
        disposables.push(mat);
        line = new THREE.Line(geo, mat);
        line.computeLineDistances();
      } else if (e.status === 'PREDICTED') {
        const mat = new THREE.LineDashedMaterial({
          color,
          dashSize: 0.16,
          gapSize: 0.26,
          transparent: true,
          opacity: baseOp,
        });
        disposables.push(mat);
        line = new THREE.Line(geo, mat);
        line.computeLineDistances();
      } else {
        const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: baseOp });
        disposables.push(mat);
        line = new THREE.Line(geo, mat);
      }
      rootGroup.add(line);

      // Add real 3D directional cone arrowhead on focused query / ego edges!
      let cone: THREE.Mesh | undefined;
      if (isFocusedQuery || sceneSlice.isEgoMode) {
        const coneMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: baseOp });
        disposables.push(coneMat);
        cone = new THREE.Mesh(coneGeo, coneMat);
        const arrowPos = curve.getPoint(0.72);
        const tangent = curve.getTangent(0.72).normalize();
        cone.position.copy(arrowPos);
        cone.quaternion.setFromUnitVectors(upAxis, tangent);
        rootGroup.add(cone);
      }

      edgeRecords.push({ line, cone, source: e.source, target: e.target, baseOpacity: baseOp });

      // Midpoint relation pill for up to 5 active-step edges (never cluttered)
      if ((isFocusedQuery || sceneSlice.isEgoMode) && isStepActive && edgeLabelCount < 5) {
        edgeLabelAnchors.push({
          id: e.id,
          text: e.factId ? `[${e.factId}] ${e.label}` : e.label,
          pos: curve.getPoint(0.5),
          status: e.status,
        });
        edgeLabelCount++;
      }

      // Directional signal orb gliding source -> target on active step edges (capped at 10 for crisp readability)
      if (isStepActive && pulseTracks.length < 10) {
        const orbMat = new THREE.MeshStandardMaterial({
          color: isFocusedQuery && e.status === 'EXPLICIT' ? palette.explicit : color,
          emissive: color,
          emissiveIntensity: 0.7,
          roughness: 0.2,
        });
        disposables.push(orbMat);
        const orb = new THREE.Mesh(orbGeo, orbMat);
        orb.position.copy(pts[0]);
        rootGroup.add(orb);
        pulseTracks.push({
          pts,
          mesh: orb,
          speed: isFocusedQuery ? 0.18 : 0.1,
          t: (idx * 3.1) % (pts.length - 1),
        });
      }
    });

    // Interaction state
    let isDragging = false;
    let movedDuringDrag = false;
    let prevX = 0;
    let prevY = 0;
    let userYaw = isFocusedQuery ? -0.14 : 0;
    let userPitch = isFocusedQuery ? 0.1 : 0.14;
    let wheelZoom = 0;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const domEl = renderer.domElement;

    const onDown = (ev: MouseEvent) => {
      isDragging = true;
      movedDuringDrag = false;
      prevX = ev.clientX;
      prevY = ev.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onLeave = () => {
      setHoveredInfo(null);
      setHoveredId(null);
    };
    const onMove = (ev: MouseEvent) => {
      const rect = domEl.getBoundingClientRect();
      const relX = ev.clientX - rect.left;
      const relY = ev.clientY - rect.top;
      mouse.x = (relX / rect.width) * 2 - 1;
      mouse.y = -(relY / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = ev.clientX - prevX;
        const dy = ev.clientY - prevY;
        if (Math.abs(dx) + Math.abs(dy) > 2) movedDuringDrag = true;
        userYaw += dx * 0.0065;
        userPitch = Math.max(-0.8, Math.min(0.8, userPitch + dy * 0.0065));
        prevX = ev.clientX;
        prevY = ev.clientY;
        setHoveredInfo(null);
      } else {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const nd = hits[0].object.userData.node as GraphNode;
          setHoveredInfo({ node: nd, x: relX, y: relY });
          setHoveredId(nd.id);
          domEl.style.cursor = 'pointer';
        } else {
          setHoveredInfo(null);
          setHoveredId(null);
          domEl.style.cursor = 'grab';
        }
      }
    };
    const onClick = (ev: MouseEvent) => {
      if (movedDuringDrag) return;
      const rect = domEl.getBoundingClientRect();
      mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const nd = hits[0].object.userData.node as GraphNode;
        onSelectNode(nd.id);
      }
    };
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      wheelZoom = Math.max(-10, Math.min(14, wheelZoom + ev.deltaY * 0.012));
    };

    domEl.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    domEl.addEventListener('mouseleave', onLeave);
    domEl.addEventListener('mousemove', onMove);
    domEl.addEventListener('click', onClick);
    domEl.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 500;
      setDims({ w, h });
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let clockT = 0;
    let frameCount = 0;
    const tmpVec = new THREE.Vector3();
    const origin = new THREE.Vector3(0, 0, 0);
    const baseCamZ = isFocusedQuery ? 28.5 : 27.5;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      frameCount++;
      clockT += 0.026;

      // In focused query mode, gentle subtle sway keeps 3D depth legible without spinning text backwards!
      if (autoOrbitRef.current && !isDragging && !hoveredIdRef.current) {
        if (isFocusedQuery) {
          userYaw = Math.sin(clockT * 0.25) * 0.28;
        } else {
          userYaw += 0.0022;
        }
      }

      for (let i = 0; i < riskMeshes.length; i++) {
        riskMeshes[i].rotation.y += 0.014;
        riskMeshes[i].rotation.x += 0.006;
      }

      for (let i = 0; i < shockRings.length; i++) {
        const sr = shockRings[i];
        const cycle = (clockT * 0.45 + sr.phase) % 1;
        sr.mesh.scale.setScalar(0.95 + cycle * 1.08);
        const rmat = sr.mesh.material as THREE.MeshBasicMaterial;
        rmat.opacity = (1 - cycle) * 0.62;
        sr.mesh.lookAt(camera.position);
      }

      for (let i = 0; i < pulseTracks.length; i++) {
        const pt = pulseTracks[i];
        const maxIdx = pt.pts.length - 1;
        if (maxIdx < 1) continue;
        pt.t = (pt.t + pt.speed) % maxIdx;
        const seg = Math.floor(pt.t);
        const frac = pt.t - seg;
        pt.mesh.position.lerpVectors(pt.pts[seg], pt.pts[Math.min(seg + 1, maxIdx)], frac);
        pt.mesh.scale.setScalar(0.85 + 0.3 * Math.sin(clockT * 2.5 + i));
      }

      const hId = hoveredIdRef.current;
      for (let i = 0; i < edgeRecords.length; i++) {
        const er = edgeRecords[i];
        const op = hId ? (er.source === hId || er.target === hId ? 0.98 : 0.06) : er.baseOpacity;
        (er.line.material as THREE.Material & { opacity: number }).opacity = op;
        if (er.cone) {
          (er.cone.material as THREE.Material & { opacity: number }).opacity = op;
        }
      }

      rootGroup.rotation.y += (userYaw - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (userPitch - rootGroup.rotation.x) * 0.08;

      const desiredZ = Math.max(12, Math.min(42, baseCamZ + wheelZoom + zoomStepRef.current));
      camera.position.z += (desiredZ - camera.position.z) * 0.08;
      camera.lookAt(origin);

      renderer.render(scene, camera);

      // Update projected HTML node & edge labels with simple collision avoidance (no overlapping text!)
      if (showLabelsRef.current && (frameCount === 1 || frameCount % 3 === 0)) {
        const w = container.clientWidth || 680;
        const h = container.clientHeight || 500;
        rootGroup.updateMatrixWorld();

        const placed: Array<{ x: number; y: number }> = [];
        const overlaps = (sx: number, sy: number, minDx = 62, minDy = 20) =>
          placed.some((p) => Math.abs(p.x - sx) < minDx && Math.abs(p.y - sy) < minDy);

        const nextTags: ProjectedTag[] = [];
        for (let i = 0; i < Math.min(labelCandidates.length, 24); i++) {
          const c = labelCandidates[i];
          c.mesh.getWorldPosition(tmpVec);
          if (!isFocusedQuery && tmpVec.z < -2.0 && !c.isSelected && c.node.id !== hId) continue;
          tmpVec.project(camera);
          if (tmpVec.z > 1) continue;
          const sx = Math.round((tmpVec.x * 0.5 + 0.5) * w) + (c.node.type === 'Company' ? 16 : 0);
          const sy = Math.round((-tmpVec.y * 0.5 + 0.5) * h);
          if (sx < 14 || sx > w - 58 || sy < 14 || sy > h - 38) continue;
          if (!c.isSelected && c.node.id !== hId && overlaps(sx, sy, 58, 19)) continue;
          placed.push({ x: sx, y: sy });
          nextTags.push({
            id: c.node.id,
            text: shortTag(c.node),
            x: sx,
            y: sy,
            isRisk: c.node.type.includes('Risk'),
            isSelected: c.isSelected || c.node.id === hId,
          });
        }
        setProjectedLabels(nextTags);

        const nextEdgeTags: ProjectedEdgeLabel[] = [];
        for (let i = 0; i < edgeLabelAnchors.length; i++) {
          const ea = edgeLabelAnchors[i];
          tmpVec.copy(ea.pos).applyMatrix4(rootGroup.matrixWorld);
          tmpVec.project(camera);
          if (tmpVec.z > 1) continue;
          const sx = Math.round((tmpVec.x * 0.5 + 0.5) * w);
          const sy = Math.round((-tmpVec.y * 0.5 + 0.5) * h);
          if (sx < 30 || sx > w - 30 || sy < 24 || sy > h - 42) continue;
          if (overlaps(sx, sy, 155, 28)) continue;
          placed.push({ x: sx, y: sy });
          nextEdgeTags.push({ id: ea.id, text: ea.text, x: sx, y: sy, status: ea.status });
        }
        setProjectedEdgeLabels(nextEdgeTags);
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      domEl.removeEventListener('mouseleave', onLeave);
      domEl.removeEventListener('mousemove', onMove);
      domEl.removeEventListener('click', onClick);
      domEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [
    graph,
    theme,
    story,
    sceneSlice,
    selectedSet,
    pinnedNodeId,
    focusOnly,
    pulseKey,
    onSelectNode,
  ]);

  if (webglError) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'IBM Plex Mono, monospace', fontSize: '0.8rem' }}>
        WebGL unavailable — switch to 2D Archival Schematic view using the top toolbar.
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} aria-label="3D Directional Contagion Graph" />

      {showLabels && (
        <div className="projected-3d-labels" aria-hidden="true">
          {projectedEdgeLabels.map((el) => (
            <span
              key={el.id}
              className={`projected-edge-pill ${el.status === 'INFERRED' ? 'edge-inferred' : el.status === 'PREDICTED' ? 'edge-predicted' : ''}`}
              style={{ left: el.x, top: el.y }}
            >
              {el.text}
            </span>
          ))}
          {projectedLabels.map((tag) => (
            <span
              key={tag.id}
              className={`projected-label ${tag.isRisk ? 'lbl-risk' : ''} ${tag.isSelected ? 'lbl-selected' : ''}`}
              style={{ left: tag.x, top: tag.y }}
            >
              {tag.text}
            </span>
          ))}
        </div>
      )}

      {hoveredInfo && graph && (
        <GraphNodeTooltip
          node={hoveredInfo.node}
          edges={graph.edges}
          nodesById={nodesById}
          x={hoveredInfo.x}
          y={hoveredInfo.y}
          containerWidth={dims.w}
          containerHeight={dims.h}
        />
      )}

      <div className="graph-hud-caption">
        <span className="graph-hud-pill">
          {hoveredInfo
            ? `INSPECTING: ${hoveredInfo.node.label} · CLICK TO PIN`
            : story.mode !== 'idle'
            ? `FOCUSED TRACE · ${sceneSlice.visibleNodes.size} NODES · ${sceneSlice.visibleEdges.length} DIRECTED LINKS`
            : sceneSlice.isEgoMode
            ? `1-HOP EGO NETWORK · ${sceneSlice.visibleEdges.length} DIRECTED LINKS`
            : `SPHERICAL BACKBONE · ${sceneSlice.visibleNodes.size} CORE NODES · CLICK ANY NODE TO ISOLATE`}
        </span>
      </div>
    </div>
  );
};
