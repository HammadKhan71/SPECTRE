# -*- coding: utf-8 -*-
"""
SPECTRE Graph Store — GraphDB + Automatic In-Process rdflib Fallback
====================================================================
Supports:
  - Ontotext GraphDB (http://localhost:7200/repositories/spectre) with
    explicit-vs-inferred separation via FROM <http://www.ontotext.com/explicit>.
  - Automatic seamless fallback to in-process rdflib (explicit KG v1.1 +
    materialized OWL2-RL KG v1.1 + symbolic provenance JSON + hybrid predictions JSON).
"""

from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path
from typing import Any, Optional

import httpx
from rdflib import Graph, Namespace, OWL, RDF, RDFS, URIRef
from rdflib.namespace import DCTERMS

from app.backend.config import REPO_ROOT, Settings, get_settings
from reasoning.symbolic import short_uri

SPECTRE = Namespace("http://spectre.kg/ontology#")

KG_EXPLICIT_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1.ttl"
KG_INFERRED_PATH = REPO_ROOT / "kg" / "v1.1" / "spectre_kg_v1.1_inferred.ttl"
ONTOLOGY_V1_1_PATH = REPO_ROOT / "ontology" / "v1.1" / "spectre_ontology_v1.1.ttl"
SYMBOLIC_JSON_PATH = REPO_ROOT / "reasoning" / "results" / "symbolic_inferred.json"
HYBRID_JSON_PATH = REPO_ROOT / "reasoning" / "results" / "hybrid_predictions.json"
METRICS_JSON_PATH = REPO_ROOT / "reasoning" / "results" / "metrics_comparison.json"

STANDARD_PREFIX_BLOCK = """PREFIX spectre:   <http://spectre.kg/ontology#>
PREFIX co:        <http://spectre.kg/company/>
PREFIX stock:     <http://spectre.kg/stock/>
PREFIX sector:    <http://spectre.kg/sector/>
PREFIX industry:  <http://spectre.kg/industry/>
PREFIX risk:      <http://spectre.kg/risk/>
PREFIX metric:    <http://spectre.kg/metric/>
PREFIX event:     <http://spectre.kg/event/>
PREFIX exec:      <http://spectre.kg/executive/>
PREFIX region:    <http://spectre.kg/region/>
PREFIX tech:      <http://spectre.kg/technology/>
PREFIX portfolio: <http://spectre.kg/portfolio/>
PREFIX reg:       <http://spectre.kg/regulator/>
PREFIX rdf:       <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs:      <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:       <http://www.w3.org/2002/07/owl#>
PREFIX xsd:       <http://www.w3.org/2001/XMLSchema#>
"""


class GraphStore:
    def __init__(self, settings: Optional[Settings] = None) -> None:
        self.settings = settings or get_settings()
        self.g_explicit = Graph()
        self.g_inferred = Graph()
        self.active_backend = "rdflib"
        self.graphdb_available = False

        # Load local rdflib graphs (always loaded for fast entity catalog, provenance, and fallback)
        self.g_explicit.parse(str(KG_EXPLICIT_PATH), format="turtle")
        if KG_INFERRED_PATH.exists():
            self.g_inferred.parse(str(KG_INFERRED_PATH), format="turtle")
        else:
            for t in self.g_explicit:
                self.g_inferred.add(t)

        # Probe GraphDB unless forced to rdflib
        if self.settings.graph_backend in ("auto", "graphdb"):
            self.graphdb_available = self._probe_graphdb()
            if self.graphdb_available:
                self.active_backend = "graphdb"

        # Load symbolic provenance & hybrid predictions
        self.symbolic_data: dict[str, Any] = (
            json.loads(SYMBOLIC_JSON_PATH.read_text(encoding="utf-8"))
            if SYMBOLIC_JSON_PATH.exists()
            else {"inferred_facts": [], "counts_by_rule": {}}
        )
        self.hybrid_data: dict[str, Any] = (
            json.loads(HYBRID_JSON_PATH.read_text(encoding="utf-8"))
            if HYBRID_JSON_PATH.exists()
            else {"predictions_by_relation": {}, "top_predictions_overall": []}
        )
        self.metrics_data: dict[str, Any] = (
            json.loads(METRICS_JSON_PATH.read_text(encoding="utf-8"))
            if METRICS_JSON_PATH.exists()
            else {}
        )

        # Build provenance indexes
        self.inferred_index: dict[tuple[str, str, str], dict[str, Any]] = {}
        for rec in self.symbolic_data.get("inferred_facts", []):
            key = (rec["subject_short"], rec["predicate_short"], rec["object_short"])
            self.inferred_index[key] = rec

        self.edge_sources: dict[tuple[str, str, str], str] = self._index_axiom_sources()
        self.labels: dict[str, str] = self._index_labels()
        self.entity_types: dict[str, str] = self._index_entity_types()
        self.explicit_triples_short: set[tuple[str, str, str]] = {
            (short_uri(s), short_uri(p), short_uri(o))
            for s, p, o in self.g_explicit
            if isinstance(s, URIRef) and isinstance(p, URIRef) and isinstance(o, URIRef)
        }

    def _probe_graphdb(self) -> bool:
        try:
            url = f"{self.settings.graphdb_url}/repositories/{self.settings.graphdb_repo}/size"
            with httpx.Client(timeout=1.5) as client:
                r = client.get(url)
                return r.status_code == 200
        except Exception:
            return False

    def _index_axiom_sources(self) -> dict[tuple[str, str, str], str]:
        sources: dict[tuple[str, str, str], str] = {}
        for ax in self.g_explicit.subjects(RDF.type, OWL.Axiom):
            s = next(self.g_explicit.objects(ax, OWL.annotatedSource), None)
            p = next(self.g_explicit.objects(ax, OWL.annotatedProperty), None)
            o = next(self.g_explicit.objects(ax, OWL.annotatedTarget), None)
            src = next(self.g_explicit.objects(ax, DCTERMS.source), None)
            if s and p and o and src:
                sources[(short_uri(s), short_uri(p), short_uri(o))] = str(src)
        return sources

    def _index_labels(self) -> dict[str, str]:
        out: dict[str, str] = {}
        for s, _, o in self.g_explicit.triples((None, RDFS.label, None)):
            if isinstance(s, URIRef):
                out[short_uri(s)] = str(o)
        return out

    def _index_entity_types(self) -> dict[str, str]:
        priority = [
            "Company", "Stock", "SupplyChainRisk", "GeopoliticalRisk", "LiquidityRisk",
            "CreditRisk", "FinancialRisk", "Sector", "Industry", "Technology",
            "GeographicRegion", "MarketEvent", "Acquisition", "EarningsReport",
            "Merger", "CorporateEvent", "CEO", "CFO", "Executive", "Portfolio",
            "RegulatoryBody", "FinancialMetric",
        ]
        out: dict[str, str] = {}
        for cls in priority:
            for s in self.g_explicit.subjects(RDF.type, SPECTRE[cls]):
                if isinstance(s, URIRef):
                    su = short_uri(s)
                    if su not in out:
                        out[su] = cls
        return out

    def query(self, sparql: str, include_inferred: bool = True) -> list[dict[str, Any]]:
        """Execute a read-only SPARQL SELECT query against GraphDB (if active) or rdflib."""
        if self.active_backend == "graphdb":
            try:
                return self._query_graphdb(sparql, include_inferred=include_inferred)
            except Exception:
                # Seamless fallback to rdflib if GraphDB disconnects mid-session
                self.active_backend = "rdflib"
                self.graphdb_available = False
        return self._query_rdflib(sparql, include_inferred=include_inferred)

    def _query_graphdb(self, sparql: str, include_inferred: bool = True) -> list[dict[str, Any]]:
        url = f"{self.settings.graphdb_url}/repositories/{self.settings.graphdb_repo}"
        params = {"infer": "true" if include_inferred else "false"}
        # When explicit-only requested, GraphDB supports infer=false or FROM <http://www.ontotext.com/explicit>
        headers = {"Accept": "application/sparql-results+json"}
        with httpx.Client(timeout=15.0) as client:
            r = client.post(url, params=params, data={"query": sparql}, headers=headers)
            r.raise_for_status()
            data = r.json()
        vars_list = data.get("head", {}).get("vars", [])
        rows = []
        for binding in data.get("results", {}).get("bindings", []):
            row = {}
            for v in vars_list:
                row[v] = binding[v]["value"] if v in binding else None
            rows.append(row)
        return rows

    def _query_rdflib(self, sparql: str, include_inferred: bool = True) -> list[dict[str, Any]]:
        g = self.g_inferred if include_inferred else self.g_explicit
        res = g.query(sparql)
        vars_list = [str(v) for v in res.vars]
        rows = []
        for r in res:
            row = {}
            for idx, v in enumerate(vars_list):
                val = r[idx]
                row[v] = str(val) if val is not None else None
            rows.append(row)
        return rows

    def triple_status_and_provenance(self, s_short: str, p_short: str, o_short: str) -> tuple[str, str]:
        if (s_short, p_short, o_short) in self.explicit_triples_short:
            src = self.edge_sources.get(
                (s_short, p_short, o_short),
                "SPECTRE KG v1.1 (SEC EDGAR / yfinance / curated domain assertion)",
            )
            return "EXPLICIT", src
        inf = self.inferred_index.get((s_short, p_short, o_short))
        if inf:
            premises_txt = "; ".join(p["text"] for p in inf.get("premises", []))
            return "INFERRED", f"{inf['rule_id']} ({inf['owl_construct']}): {premises_txt}"
        return "EXPLICIT", "SPECTRE KG v1.1"

    def get_3d_graph_payload(self) -> dict[str, Any]:
        """Return clean entity-entity graph + sector clusters + EXPLICIT/INFERRED/PREDICTED edges for WebGL UI."""
        visual_classes = {
            "Company", "FinancialRisk", "SupplyChainRisk", "GeopoliticalRisk", "LiquidityRisk",
            "Sector", "Technology", "MarketEvent", "Executive", "CEO", "Portfolio",
            "RegulatoryBody", "GeographicRegion",
        }
        visual_preds = {
            "dependsOnSupplier", "isCompetitorOf", "isSubsidiaryOf",
            "isExposedToRisk", "isIndirectlyExposedToRisk",
            "belongsToSector", "usesTechnology", "triggeredBy",
            "hasExecutive", "affectedByMarketEvent", "regulatedBy",
        }

        nodes_map: dict[str, dict[str, Any]] = {}
        # Map company -> sector for 3D spatial clustering
        co_sector: dict[str, str] = {}
        for s, _, o in self.g_explicit.triples((None, SPECTRE.belongsToSector, None)):
            if isinstance(s, URIRef) and isinstance(o, URIRef):
                co_sector[short_uri(s)] = self.labels.get(short_uri(o), short_uri(o))

        co_ticker: dict[str, str] = {}
        for co, _, stk in self.g_explicit.triples((None, SPECTRE.isListedAs, None)):
            t = next(self.g_explicit.objects(stk, SPECTRE.tickerSymbol), None)
            if t:
                co_ticker[short_uri(co)] = str(t)

        co_mcap: dict[str, float] = {}
        for co, _, val in self.g_explicit.triples((None, SPECTRE.marketCap, None)):
            try:
                co_mcap[short_uri(co)] = float(val)
            except Exception:
                pass

        for ent, etype in self.entity_types.items():
            if etype not in visual_classes:
                continue
            nodes_map[ent] = {
                "id": ent,
                "label": self.labels.get(ent, ent),
                "type": etype,
                "sector": co_sector.get(ent, etype),
                "ticker": co_ticker.get(ent, ""),
                "marketCap": co_mcap.get(ent, 0.0),
            }

        edges: list[dict[str, Any]] = []
        seen_edge = set()

        # Explicit edges
        for s, p, o in self.g_explicit:
            if not (isinstance(s, URIRef) and isinstance(p, URIRef) and isinstance(o, URIRef)):
                continue
            ss, ps, os_ = short_uri(s), short_uri(p), short_uri(o)
            rel = ps.split(":")[-1]
            if rel not in visual_preds or ss not in nodes_map or os_ not in nodes_map:
                continue
            key = (ss, rel, os_)
            if key in seen_edge:
                continue
            seen_edge.add(key)
            _, prov = self.triple_status_and_provenance(ss, ps, os_)
            edges.append({
                "id": f"E_{len(edges)+1}",
                "source": ss,
                "target": os_,
                "relation": rel,
                "predicate": ps,
                "status": "EXPLICIT",
                "provenance": prov,
            })

        # Inferred edges (symbolic OWL2-RL)
        for rec in self.symbolic_data.get("inferred_facts", []):
            ss = rec["subject_short"]
            os_ = rec["object_short"]
            ps = rec["predicate_short"]
            rel = ps.split(":")[-1]
            if rel not in visual_preds or ss not in nodes_map or os_ not in nodes_map:
                continue
            key = (ss, rel, os_)
            if key in seen_edge:
                continue
            seen_edge.add(key)
            edges.append({
                "id": f"I_{len(edges)+1}",
                "source": ss,
                "target": os_,
                "relation": rel,
                "predicate": ps,
                "status": "INFERRED",
                "rule_id": rec["rule_id"],
                "provenance": f"{rec['rule_id']} ({rec['owl_construct']})",
            })

        # Top predicted edges (embedding hypotheses — explicitly marked NOT A FACT)
        for pred in self.hybrid_data.get("top_predictions_overall", [])[:20]:
            ss, os_, rel = pred["subject"], pred["object"], pred["relation"]
            if ss not in nodes_map or os_ not in nodes_map:
                continue
            key = (ss, rel, os_)
            if key in seen_edge:
                continue
            seen_edge.add(key)
            edges.append({
                "id": pred["prediction_id"],
                "source": ss,
                "target": os_,
                "relation": rel,
                "predicate": pred["predicate"],
                "status": "PREDICTED",
                "score": pred["calibrated_score"],
                "not_a_fact": True,
                "provenance": f"Predicted by {pred['model']} (score={pred['calibrated_score']:.3f}) — NOT A FACT",
            })

        return {
            "backend": self.active_backend,
            "node_count": len(nodes_map),
            "edge_count": len(edges),
            "nodes": list(nodes_map.values()),
            "edges": edges,
        }

    def get_schema_summary(self) -> dict[str, Any]:
        """Return ontology classes, object properties, datatype properties, axioms, and KG counts for Schema view."""
        g_ont = Graph()
        g_ont.parse(str(ONTOLOGY_V1_1_PATH), format="turtle")

        classes = []
        for c in sorted(g_ont.subjects(RDF.type, OWL.Class), key=str):
            if not isinstance(c, URIRef):
                continue
            sc = short_uri(c)
            parent = next(g_ont.objects(c, RDFS.subClassOf), None)
            inst_count = len(set(self.g_inferred.subjects(RDF.type, c)))
            classes.append({
                "uri": sc,
                "label": str(next(g_ont.objects(c, RDFS.label), sc)),
                "comment": str(next(g_ont.objects(c, RDFS.comment), "")),
                "parent": short_uri(parent) if isinstance(parent, URIRef) else None,
                "instance_count": inst_count,
            })

        obj_props = []
        for p in sorted(g_ont.subjects(RDF.type, OWL.ObjectProperty), key=str):
            if not isinstance(p, URIRef):
                continue
            sp = short_uri(p)
            dom = next(g_ont.objects(p, RDFS.domain), None)
            rng = next(g_ont.objects(p, RDFS.range), None)
            inv = next(g_ont.objects(p, OWL.inverseOf), None)
            is_sym = (p, RDF.type, OWL.SymmetricProperty) in g_ont
            has_chain = any(g_ont.objects(p, OWL.propertyChainAxiom))
            exp_cnt = len(list(self.g_explicit.triples((None, p, None))))
            inf_cnt = len(list(self.g_inferred.triples((None, p, None)))) - exp_cnt
            obj_props.append({
                "uri": sp,
                "label": str(next(g_ont.objects(p, RDFS.label), sp)),
                "domain": short_uri(dom) if isinstance(dom, URIRef) else None,
                "range": short_uri(rng) if isinstance(rng, URIRef) else None,
                "inverse_of": short_uri(inv) if isinstance(inv, URIRef) else None,
                "symmetric": is_sym,
                "property_chain": has_chain,
                "explicit_count": exp_cnt,
                "inferred_count": max(0, inf_cnt),
            })

        data_props = []
        for p in sorted(g_ont.subjects(RDF.type, OWL.DatatypeProperty), key=str):
            if not isinstance(p, URIRef):
                continue
            sp = short_uri(p)
            dom = next(g_ont.objects(p, RDFS.domain), None)
            rng = next(g_ont.objects(p, RDFS.range), None)
            cnt = len(list(self.g_explicit.triples((None, p, None))))
            data_props.append({
                "uri": sp,
                "label": str(next(g_ont.objects(p, RDFS.label), sp)),
                "domain": short_uri(dom) if isinstance(dom, URIRef) else None,
                "range": short_uri(rng) if isinstance(rng, URIRef) else None,
                "count": cnt,
            })

        return {
            "ontology_version": "1.1",
            "namespace": "http://spectre.kg/ontology#",
            "explicit_triples": len(self.g_explicit),
            "materialized_triples": len(self.g_inferred),
            "inferred_domain_triples": len(self.symbolic_data.get("inferred_facts", [])),
            "class_count": len(classes),
            "object_property_count": len(obj_props),
            "datatype_property_count": len(data_props),
            "classes": classes,
            "object_properties": obj_props,
            "datatype_properties": data_props,
        }
