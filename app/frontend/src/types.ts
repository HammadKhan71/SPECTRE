export type ProvenanceStatus = 'EXPLICIT' | 'INFERRED' | 'PREDICTED';

export interface GraphNode {
  id: string;
  label: string;
  type: string;
  sector: string;
  ticker: string;
  marketCap: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  predicate: string;
  status: ProvenanceStatus;
  rule_id?: string;
  score?: number;
  not_a_fact?: boolean;
  provenance: string;
}

export interface GraphPayload {
  backend: string;
  node_count: number;
  edge_count: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface EvidenceFact {
  id: string;
  subject: string;
  subject_label: string;
  predicate: string;
  object: string;
  object_label: string;
  status: 'EXPLICIT' | 'INFERRED';
  provenance: string;
  text: string;
}

export interface ReasoningPath {
  hops: number;
  nodes: string[];
  labels: string[];
  edges: string[];
  summary: string;
}

export interface PredictedLink {
  prediction_id: string;
  subject: string;
  subject_label: string;
  subject_type: string;
  predicate: string;
  relation: string;
  object: string;
  object_label: string;
  object_type: string;
  rank_in_relation: number;
  raw_score: number;
  calibrated_score: number;
  model: string;
  status: 'PREDICTED';
  not_a_fact: true;
  disclaimer: string;
}

export interface NearestEntity {
  uri: string;
  label: string;
  type: string;
}

export interface GlassBoxInfo {
  graph_backend?: string;
  sparql_executed?: string;
  llm_sparql_attempted?: string | null;
  llm_sparql_validation_notes?: string[];
  prompt_sent: string;
  system_prompt?: string;
  model: string;
  provider: string;
  temperature: number;
  llm_latency_ms: number;
  total_latency_ms: number;
  cache_hit: boolean;
}

export interface AskResponse {
  question: string;
  mode: 'kg_grounded';
  insufficient_evidence: boolean;
  gate_reason: string;
  answer: string;
  llm_error?: string | null;
  missing_items: string[];
  nearest_known_entities: NearestEntity[];
  linked_entities: Array<{ uri: string; label: string; type: string; matched_text: string }>;
  intent: string;
  retrieval_strategy: string;
  facts: EvidenceFact[];
  paths: ReasoningPath[];
  table_rows: Record<string, string | null>[];
  predictions: PredictedLink[];
  highlighted_nodes: string[];
  highlighted_edges: Array<{
    fact_id: string;
    source: string;
    target: string;
    predicate: string;
    status: string;
  }>;
  glass_box: GlassBoxInfo;
}

export interface CompareResponse {
  question: string;
  llm_only: {
    question: string;
    mode: 'llm_only';
    answer: string;
    llm_error?: string | null;
    evidence_available: boolean;
    glass_box: GlassBoxInfo;
  };
  kg_grounded: AskResponse;
}

export interface HealthResponse {
  status: string;
  active_graph_backend: string;
  graphdb_available: boolean;
  explicit_triples: number;
  materialized_triples: number;
  inferred_domain_triples: number;
  predicted_hypotheses: number;
  config: {
    llm_provider: string;
    llm_model: string;
    llm_temperature: number;
    api_key_configured: boolean;
  };
}
