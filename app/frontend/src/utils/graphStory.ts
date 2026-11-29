import type { AskResponse, GraphEdge, GraphNode, GraphPayload } from '../types';

export interface StoryEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  status: 'EXPLICIT' | 'INFERRED' | 'PREDICTED';
  factId?: string;
  label: string;
  stepIndex: number;
}

export interface GraphStoryStep {
  index: number;
  shortLabel: string;
  badge: 'EXPLICIT' | 'INFERRED' | 'PREDICTED' | 'PATH' | 'GATE';
  title: string;
  caption: string;
  /** Nodes newly spotlighted at this step */
  activeNodeIds: string[];
  /** Cumulative nodes visible up to this step */
  visibleNodeIds: string[];
  /** Edges newly spotlighted at this step */
  activeEdges: StoryEdge[];
  /** Cumulative edges visible up to this step */
  visibleEdges: StoryEdge[];
}

export interface GraphStory {
  mode: 'idle' | 'query' | 'redacted';
  steps: GraphStoryStep[];
  /** Map nodeId -> directional stage column (0 = origin/left, 1 = tier-1, 2 = tier-2, 3 = tier-3/risk) */
  nodeTier: Map<string, number>;
  /** All unique entity IDs participating in this query subgraph */
  subgraphNodeIds: Set<string>;
}

function cleanPred(pred: string): string {
  const short = pred.replace('spectre:', '');
  const map: Record<string, string> = {
    dependsOnSupplier: 'depends on supplier',
    isSupplierOf: 'supplies',
    isExposedToRisk: 'directly exposed',
    isIndirectlyExposedToRisk: 'indirectly exposed',
    isSubsidiaryOf: 'subsidiary of',
    hasParentCompany: 'parent of',
    isCompetitorOf: 'competitor of',
    triggeredBy: 'triggered by',
    hasExecutive: 'led by',
    belongsToSector: 'in sector',
    riskAffectsSector: 'affects sector',
    includesStock: 'holds',
    usesTechnology: 'uses tech',
  };
  return map[short] || short;
}

function isEntityUri(uri: string): boolean {
  return Boolean(uri && uri.includes(':') && !uri.startsWith('literal:'));
}

/**
 * Deterministically converts any AskResponse into a focused, directional,
 * step-by-step visual story so the 3D/2D graph explains *what is happening*
 * at each reasoning stage instead of dumping 334 untangled edges.
 */
export function buildGraphStory(
  graph: GraphPayload | null,
  result: AskResponse | null,
): GraphStory {
  const nodeTier = new Map<string, number>();
  const subgraphNodeIds = new Set<string>();

  if (!graph || !result) {
    return { mode: 'idle', steps: [], nodeTier, subgraphNodeIds };
  }

  const nodeMap = new Map<string, GraphNode>();
  graph.nodes.forEach((n) => nodeMap.set(n.id, n));

  // Case A: Insufficient-Evidence Redaction Gate
  if (result.insufficient_evidence) {
    const nearestIds = result.nearest_known_entities
      .map((e) => e.uri)
      .filter((u) => nodeMap.has(u));
    nearestIds.forEach((id) => {
      subgraphNodeIds.add(id);
      nodeTier.set(id, 1);
    });
    return {
      mode: 'redacted',
      nodeTier,
      subgraphNodeIds,
      steps: [
        {
          index: 0,
          shortLabel: 'Gate Blocked',
          badge: 'GATE',
          title: `Insufficient-Evidence Gate (${result.gate_reason})`,
          caption:
            nearestIds.length > 0
              ? `No matching triple on file — isolating ${nearestIds.length} nearest tracked entities so you can pivot to valid KG nodes.`
              : 'No matching entity or relation exists in SPECTRE KG v1.1 — LLM call short-circuited.',
          activeNodeIds: nearestIds,
          visibleNodeIds: nearestIds,
          activeEdges: [],
          visibleEdges: [],
        },
      ],
    };
  }

  // Gather real directed edges from retrieved facts + paths
  const rawEdges: StoryEdge[] = [];
  const edgeDedup = new Set<string>();

  const pushEdge = (
    source: string,
    target: string,
    relation: string,
    status: 'EXPLICIT' | 'INFERRED' | 'PREDICTED',
    factId?: string,
    stepHint = 0,
  ) => {
    if (!isEntityUri(source) || !isEntityUri(target) || source === target) return;
    if (!nodeMap.has(source) || !nodeMap.has(target)) return;
    const key = `${source}|${relation}|${target}|${status}`;
    if (edgeDedup.has(key)) return;
    edgeDedup.add(key);
    rawEdges.push({
      id: key,
      source,
      target,
      relation: relation.replace('spectre:', ''),
      status,
      factId,
      label: cleanPred(relation),
      stepIndex: stepHint,
    });
    subgraphNodeIds.add(source);
    subgraphNodeIds.add(target);
  };

  // 1. Add edges from facts (preserving EXPLICIT vs INFERRED status)
  result.facts.forEach((f) => {
    const st = f.status === 'INFERRED' ? 'INFERRED' : 'EXPLICIT';
    pushEdge(f.subject, f.object, f.predicate, st, f.id, st === 'INFERRED' ? 1 : 0);
  });

  // 2. Also ensure edges along multi-hop paths exist in the focused subgraph
  if (result.paths.length > 0) {
    result.paths.slice(0, 10).forEach((p) => {
      for (let i = 0; i < p.nodes.length - 1; i++) {
        const a = p.nodes[i];
        const b = p.nodes[i + 1];
        if (!nodeMap.has(a) || !nodeMap.has(b)) continue;
        // Look up matching edge in graph
        const match: GraphEdge | undefined = graph.edges.find(
          (ge) =>
            (ge.source === a && ge.target === b) ||
            (ge.source === b && ge.target === a && ge.status !== 'PREDICTED'),
        );
        if (match) {
          pushEdge(
            a,
            b,
            match.relation,
            match.status === 'INFERRED' ? 'INFERRED' : 'EXPLICIT',
            undefined,
            i,
          );
        } else {
          pushEdge(a, b, 'linkedTo', 'EXPLICIT', undefined, i);
        }
      }
    });
  }

  // Fallback if query was pure aggregation (e.g. CQ9/CQ10/CQ14) where facts have literal objects
  if (rawEdges.length === 0) {
    const hl = result.highlighted_nodes.filter((u) => nodeMap.has(u));
    const hlSet = new Set(hl);
    hl.forEach((u) => subgraphNodeIds.add(u));
    graph.edges.forEach((ge) => {
      if (ge.status === 'PREDICTED') return;
      if (hlSet.has(ge.source) && hlSet.has(ge.target)) {
        pushEdge(
          ge.source,
          ge.target,
          ge.relation,
          ge.status === 'INFERRED' ? 'INFERRED' : 'EXPLICIT',
          undefined,
          ge.status === 'INFERRED' ? 1 : 0,
        );
      }
    });
  }

  // Add top 3 predictions (kept strictly in their own final optional step)
  const predEdges: StoryEdge[] = [];
  (result.predictions || []).slice(0, 3).forEach((pred) => {
    if (nodeMap.has(pred.subject) && nodeMap.has(pred.object)) {
      const pe: StoryEdge = {
        id: `pred|${pred.prediction_id}`,
        source: pred.subject,
        target: pred.object,
        relation: pred.relation,
        status: 'PREDICTED',
        factId: pred.prediction_id,
        label: `${cleanPred(pred.relation)} (${pred.calibrated_score.toFixed(2)} · NOT A FACT)`,
        stepIndex: 99,
      };
      predEdges.push(pe);
      subgraphNodeIds.add(pred.subject);
      subgraphNodeIds.add(pred.object);
    }
  });

  const explicitEdges = rawEdges.filter((e) => e.status === 'EXPLICIT');
  const inferredEdges = rawEdges.filter((e) => e.status === 'INFERRED');

  // Assign clear directional tiers (0 -> 1 -> 2 -> 3) so layout flows left-to-right / front-to-back!
  const assignTiersFromPaths = () => {
    // Check if this is a multi-hop path trace (like CQ5 or CQ3)
    const maxHops = Math.max(0, ...result.paths.map((p) => p.hops));
    if (result.paths.length > 0 && maxHops >= 2 && inferredEdges.length === 0) {
      result.paths.forEach((p) => {
        p.nodes.forEach((nid, idx) => {
          if (!nodeMap.has(nid)) return;
          const prev = nodeTier.get(nid);
          if (prev === undefined || idx < prev) {
            nodeTier.set(nid, Math.min(idx, 3));
          }
        });
      });
    } else {
      // Epistemic / Risk propagation tiering:
      // Tier 0: Executives / Portfolios / Downstream Buyers
      // Tier 1: Intermediary Suppliers / Parents / Competitors
      // Tier 2: Financial Risks
      // Tier 3: Triggering Market Events / Sectors
      const targetsOfSupplier = new Set(
        rawEdges
          .filter((e) => e.relation === 'dependsOnSupplier' || e.relation === 'isSubsidiaryOf')
          .map((e) => e.target),
      );
      const sourcesOfSupplier = new Set(
        rawEdges
          .filter((e) => e.relation === 'dependsOnSupplier' || e.relation === 'isSubsidiaryOf')
          .map((e) => e.source),
      );

      subgraphNodeIds.forEach((id) => {
        const nd = nodeMap.get(id);
        if (!nd) return;
        if (nd.type.includes('Executive') || nd.type.includes('Portfolio')) {
          nodeTier.set(id, 0);
        } else if (nd.type.includes('MarketEvent') || nd.type.includes('Sector')) {
          nodeTier.set(id, 3);
        } else if (nd.type.includes('Risk')) {
          nodeTier.set(id, 2);
        } else if (targetsOfSupplier.has(id) && !sourcesOfSupplier.has(id)) {
          nodeTier.set(id, 1);
        } else if (targetsOfSupplier.has(id) && sourcesOfSupplier.has(id)) {
          nodeTier.set(id, 1);
        } else {
          nodeTier.set(id, 0);
        }
      });
    }
    subgraphNodeIds.forEach((id) => {
      if (!nodeTier.has(id)) nodeTier.set(id, 1);
    });
  };

  assignTiersFromPaths();

  const collectNodes = (edges: StoryEdge[], extra: string[] = []): string[] => {
    const s = new Set<string>(extra);
    edges.forEach((e) => {
      s.add(e.source);
      s.add(e.target);
    });
    return Array.from(s);
  };

  const steps: GraphStoryStep[] = [];

  // STRATEGY 1: Symbolic Inference Story (Explicit Premises -> OWL 2 RL Inferred -> Full + Predictions)
  if (inferredEdges.length > 0) {
    const expNodes = collectNodes(explicitEdges);
    steps.push({
      index: 0,
      shortLabel: '1. Explicit Premises',
      badge: 'EXPLICIT',
      title: `Step 1: Stored Explicit Facts (${explicitEdges.length} links)`,
      caption: `Start with verified links stored directly in KG v1.1 (SEC 10-K / 20-F). No indirect conclusions exist yet.`,
      activeNodeIds: expNodes,
      visibleNodeIds: expNodes,
      activeEdges: explicitEdges,
      visibleEdges: explicitEdges,
    });

    const combinedInfEdges = [...explicitEdges, ...inferredEdges];
    const infNodes = collectNodes(inferredEdges);
    const allGroundedNodes = collectNodes(combinedInfEdges);
    steps.push({
      index: 1,
      shortLabel: '2. OWL 2 RL Inferred',
      badge: 'INFERRED',
      title: `Step 2: OWL 2 RL Rules Fire (+${inferredEdges.length} derived links)`,
      caption: `Symbolic rules (Property Chain / Symmetry / Inverse) deduce ${inferredEdges.length} new risk/competitor links shown in dashed ochre.`,
      activeNodeIds: infNodes,
      visibleNodeIds: allGroundedNodes,
      activeEdges: inferredEdges,
      visibleEdges: combinedInfEdges,
    });

    if (predEdges.length > 0) {
      const allWithPred = [...combinedInfEdges, ...predEdges];
      steps.push({
        index: 2,
        shortLabel: '3. + RotatE Hypotheses',
        badge: 'PREDICTED',
        title: `Step 3: Unverified Embedding Hypotheses (${predEdges.length} NOT A FACT)`,
        caption: `Dotted vermilion arrows show PyKEEN RotatE candidates outside the confirmed graph — kept strictly separate from LLM facts.`,
        activeNodeIds: collectNodes(predEdges),
        visibleNodeIds: collectNodes(allWithPred),
        activeEdges: predEdges,
        visibleEdges: allWithPred,
      });
    }
  } else if (result.paths.length > 0 && Math.max(...result.paths.map((p) => p.hops)) >= 2) {
    // STRATEGY 2: Multi-Hop Propagation Story (Hop 1 -> Hop 2 -> Hop 3)
    const maxHops = Math.min(3, Math.max(...result.paths.map((p) => p.hops)));
    let cumEdges: StoryEdge[] = [];
    for (let h = 0; h < maxHops; h++) {
      const hopEdges = rawEdges.filter((e) => e.stepIndex === h);
      if (hopEdges.length === 0) continue;
      cumEdges = [...cumEdges, ...hopEdges];
      steps.push({
        index: steps.length,
        shortLabel: `Hop ${h + 1}`,
        badge: 'PATH',
        title: `Hop ${h + 1}: Propagating Across ${hopEdges.length} Directed Link${hopEdges.length > 1 ? 's' : ''}`,
        caption:
          h === 0
            ? `Direct 1st-hop connections departing from the anchor entities (${hopEdges.length} verified edges).`
            : `Contagion / causal trace extends to hop ${h + 1}, connecting intermediate tiers (${hopEdges.length} new links).`,
        activeNodeIds: collectNodes(hopEdges),
        visibleNodeIds: collectNodes(cumEdges),
        activeEdges: hopEdges,
        visibleEdges: cumEdges,
      });
    }
    if (steps.length === 0) {
      const allNodes = collectNodes(rawEdges, result.highlighted_nodes.filter((u) => nodeMap.has(u)));
      steps.push({
        index: 0,
        shortLabel: '1. Grounded Trace',
        badge: 'EXPLICIT',
        title: `Retrieved Evidence Subgraph (${rawEdges.length} links)`,
        caption: `Focused subgraph of verified entities and relationships supporting this brief.`,
        activeNodeIds: allNodes,
        visibleNodeIds: allNodes,
        activeEdges: rawEdges,
        visibleEdges: rawEdges,
      });
    }
  } else {
    // STRATEGY 3: Direct / Aggregation / Portfolio Grounded Subgraph
    const allNodes = collectNodes(rawEdges, result.highlighted_nodes.filter((u) => nodeMap.has(u)));
    steps.push({
      index: 0,
      shortLabel: '1. Verified Subgraph',
      badge: 'EXPLICIT',
      title: `Grounded Entities & Connections (${allNodes.length} nodes · ${rawEdges.length} links)`,
      caption: `Only the entities and explicit edges retrieved by SPARQL for this brief are shown — click any node to inspect metrics.`,
      activeNodeIds: allNodes,
      visibleNodeIds: allNodes,
      activeEdges: rawEdges,
      visibleEdges: rawEdges,
    });
    if (predEdges.length > 0) {
      const allWithPred = [...rawEdges, ...predEdges];
      steps.push({
        index: 1,
        shortLabel: '2. + RotatE Hypotheses',
        badge: 'PREDICTED',
        title: `Optional Embedding Hypotheses (${predEdges.length} NOT A FACT)`,
        caption: `Dotted vermilion arrows overlay unverified PyKEEN RotatE predictions for analyst exploration only.`,
        activeNodeIds: collectNodes(predEdges),
        visibleNodeIds: collectNodes(allWithPred),
        activeEdges: predEdges,
        visibleEdges: allWithPred,
      });
    }
  }

  return { mode: 'query', steps, nodeTier, subgraphNodeIds };
}
