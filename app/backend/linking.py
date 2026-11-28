# -*- coding: utf-8 -*-
"""
Entity Linking & Intent Classification for SPECTRE QA Pipeline.
Detects KG entities (companies, subsidiaries, executives, risks, technologies,
sectors, regions, portfolios, regulators), classifies question intent, and
identifies out-of-scope proper nouns or unsupported attribute slots.
"""

from __future__ import annotations

import difflib
import re
from dataclasses import dataclass, field
from typing import Any

from app.backend.graph_store import GraphStore

# Curated aliases for common financial names & abbreviations
EXTRA_ALIASES: dict[str, str] = {
    "apple": "co:AAPL",
    "aapl": "co:AAPL",
    "microsoft": "co:MSFT",
    "msft": "co:MSFT",
    "nvidia": "co:NVDA",
    "nvda": "co:NVDA",
    "tesla": "co:TSLA",
    "tsla": "co:TSLA",
    "amazon": "co:AMZN",
    "amzn": "co:AMZN",
    "aws": "co:AMZN",
    "alphabet": "co:GOOGL",
    "google": "co:GOOGL",
    "googl": "co:GOOGL",
    "meta": "co:META",
    "facebook": "co:META",
    "jpmorgan": "co:JPM",
    "jp morgan": "co:JPM",
    "jpm": "co:JPM",
    "bank of america": "co:BAC",
    "bofa": "co:BAC",
    "bac": "co:BAC",
    "exxon": "co:XOM",
    "exxonmobil": "co:XOM",
    "xom": "co:XOM",
    "chevron": "co:CVX",
    "cvx": "co:CVX",
    "johnson & johnson": "co:JNJ",
    "johnson and johnson": "co:JNJ",
    "jnj": "co:JNJ",
    "pfizer": "co:PFE",
    "pfe": "co:PFE",
    "intel": "co:INTC",
    "intc": "co:INTC",
    "amd": "co:AMD",
    "advanced micro devices": "co:AMD",
    "tsmc": "co:TSMC",
    "taiwan semiconductor": "co:TSMC",
    "samsung": "co:SAMSUNG",
    "ssnlf": "co:SAMSUNG",
    "ge": "co:GE",
    "ge aerospace": "co:GE",
    "general electric": "co:GE",
    "boeing": "co:BA",
    "walmart": "co:WMT",
    "wmt": "co:WMT",
    "linkedin": "co:LINKEDIN",
    "github": "co:GITHUB",
    "youtube": "co:YOUTUBE",
    "whole foods": "co:WHOLE_FOODS",
    "instagram": "co:INSTAGRAM",
    "mobileye": "co:MOBILEYE",
    # Risks
    "semiconductor shortage": "risk:RISK_SEMICONDUCTOR_SHORTAGE",
    "semiconductor supply shortage": "risk:RISK_SEMICONDUCTOR_SHORTAGE",
    "chip shortage": "risk:RISK_SEMICONDUCTOR_SHORTAGE",
    "china geopolitical": "risk:RISK_CHINA_GEOPOLITICAL",
    "china-us geopolitical": "risk:RISK_CHINA_GEOPOLITICAL",
    "china tensions": "risk:RISK_CHINA_GEOPOLITICAL",
    "geopolitical risk": "risk:RISK_CHINA_GEOPOLITICAL",
    "interest rate": "risk:RISK_INTEREST_RATE",
    "rising interest rate": "risk:RISK_INTEREST_RATE",
    "energy price": "risk:RISK_ENERGY_PRICE",
    "oil price": "risk:RISK_ENERGY_PRICE",
    "ai regulatory": "risk:RISK_REGULATORY_AI",
    "ai regulation": "risk:RISK_REGULATORY_AI",
    "ai regulatory uncertainty": "risk:RISK_REGULATORY_AI",
    "cybersecurity": "risk:RISK_CYBER_SECURITY",
    "cyber security": "risk:RISK_CYBER_SECURITY",
    "patent litigation": "risk:RISK_PATENT_LITIGATION",
    "liquidity risk": "risk:RISK_LIQUIDITY_CRUNCH",
    "market liquidity": "risk:RISK_LIQUIDITY_CRUNCH",
    # Sectors
    "technology": "sector:Technology",
    "tech sector": "sector:Technology",
    "energy sector": "sector:Energy",
    "financial services": "sector:Financial_Services",
    "healthcare": "sector:Healthcare",
    "industrials": "sector:Industrials",
    "communication services": "sector:Communication_Services",
    "consumer cyclical": "sector:Consumer_Cyclical",
    "consumer defensive": "sector:Consumer_Defensive",
    # Technologies
    "ai/ml": "tech:TECH_AI_ML",
    "artificial intelligence": "tech:TECH_AI_ML",
    "machine learning": "tech:TECH_AI_ML",
    "cloud computing": "tech:TECH_CLOUD",
    "advanced semiconductors": "tech:TECH_SEMICON",
    "electric vehicle": "tech:TECH_EV",
    "5g": "tech:TECH_5G",
    "blockchain": "tech:TECH_BLOCKCHAIN",
    "genomics": "tech:TECH_GENOMICS",
    # Portfolios
    "ai infrastructure portfolio": "portfolio:PORTFOLIO_AI_INFRA",
    "ai & semiconductor infrastructure": "portfolio:PORTFOLIO_AI_INFRA",
    "blue-chip portfolio": "portfolio:PORTFOLIO_US_BLUECHIP",
    "blue chip portfolio": "portfolio:PORTFOLIO_US_BLUECHIP",
}

# Known non-entity question/domain words that should NOT be flagged as out-of-scope proper nouns
STOP_PROPER_WORDS = {
    "which", "what", "who", "where", "when", "why", "how", "list", "show", "find", "give",
    "tell", "compare", "count", "rank", "explain", "does", "do", "are", "is", "can", "will",
    "the", "and", "for", "with", "from", "that", "this", "their", "they", "between", "through",
    "company", "companies", "stock", "stocks", "sector", "sectors", "industry", "risk", "risks",
    "financial", "supply", "chain", "supplier", "suppliers", "competitor", "competitors",
    "subsidiary", "subsidiaries", "executive", "executives", "ceo", "cfo", "event", "events",
    "market", "corporate", "technology", "technologies", "portfolio", "portfolios", "regulator",
    "revenue", "income", "assets", "liabilities", "equity", "price", "cap", "capitalization",
    "indirect", "indirectly", "direct", "directly", "exposed", "exposure", "exposures",
    "high", "medium", "low", "critical", "severity", "total", "average", "sum", "usd", "twd",
    "china", "us", "usa", "eu", "taiwan", "korea", "japan", "global", "east", "asia", "european",
    "union", "united", "states", "middle", "ai", "ml", "fed", "sec", "ftc", "fda", "faa",
    "spectre", "graph", "kg", "sparql", "owl", "inferred", "explicit", "predicted", "hop", "hops",
    "semiconductor", "shortage", "geopolitical", "tensions", "regulatory", "uncertainty",
    "interest", "rate", "energy", "price", "volatility", "cybersecurity", "patent",
    "litigation", "liquidity", "riskaffectssector",
    "billion", "million", "trillion", "q1", "q2", "q3", "q4", "fy", "2020", "2021", "2022",
    "2023", "2024", "2025", "2026", "peers", "unexposed", "downstream", "upstream", "shared",
    "share", "same", "highest", "lowest", "most", "top", "all", "any", "both", "each", "many",
    "based", "according", "triggered", "trigger", "affect", "affected", "affects", "affecting",
    "lead", "leads", "leading", "parent", "parents", "choke", "points", "cluster", "clusters",
    "correlated", "chronological", "causal", "pressure", "competitive", "symmetric", "model",
    "infrastructure", "diversified", "blue", "chip", "chips", "science", "act", "covid",
    "sanctions", "export", "restrictions", "reported", "annual", "fiscal", "year",
}

# Relations/attributes that are NOT represented in the SPECTRE KG schema
UNSUPPORTED_SLOT_PATTERNS: list[tuple[str, str]] = [
    (r"\bdividend(s|\s+yield)?\b", "dividend / dividend yield"),
    (r"\bp/e\s+ratio\b|\bprice[- ]to[- ]earnings\b", "P/E ratio"),
    (r"\bemployee(s|\s+count|\s+headcount)\b|\bheadcount\b", "employee headcount"),
    (r"\bcredit\s+rating\b|\bmoody'?s\b|\bs&p\s+rating\b|\bfitch\b", "credit rating"),
    (r"\bcfo\b|\bchief\s+financial\s+officer\b", "CFO executive data (only CEOs are populated in KG v1.1)"),
    (r"\bstock\s+split\b", "stock split history"),
    (r"\bforecast\b|\bpredict(ed|ion)?\s+stock\s+price\b|\b2027\b|\b2028\b|\b2030\b", "future price/earnings forecast"),
    (r"\besg\s+score\b|\bcarbon\s+emissions?\b", "ESG / carbon emissions"),
    (r"\bdebt[- ]to[- ]equity\b|\bfree\s+cash\s+flow\b|\bebitda\b", "EBITDA / free cash flow / debt-to-equity"),
    (r"\bboard\s+of\s+directors\b|\bboard\s+member\b", "board of directors membership"),
    (r"\bquarterly\s+earnings\s+for\s+2025\b|\bq[1-4]\s+202[56]\b", "2025/2026 quarterly earnings breakdown"),
]


@dataclass
class LinkResult:
    linked_entities: list[dict[str, str]] = field(default_factory=list)
    intent: str = "general"
    suspected_out_of_scope: list[str] = field(default_factory=list)
    unsupported_slots: list[str] = field(default_factory=list)
    asks_for_predictions: bool = False
    asks_for_ceo: bool = False
    asks_for_price_or_mcap: bool = False


class EntityLinker:
    def __init__(self, store: GraphStore) -> None:
        self.store = store
        self.alias_to_uri: dict[str, str] = {}
        self._build_index()

    def _build_index(self) -> None:
        # 1. Exact labels from KG
        for uri, lbl in self.store.labels.items():
            if uri.startswith("metric:") or uri.startswith("stock:"):
                continue
            low = lbl.strip().lower()
            if len(low) >= 2:
                self.alias_to_uri[low] = uri
            # Strip Inc., Corp., Corporation, LLC, etc.
            short_lbl = re.sub(
                r",?\s*\b(inc\.?|corp\.?|corporation|co\.?,?\s*ltd\.?|llc|limited|company|platforms|holdings)\b",
                "",
                low,
            ).strip(" .,")
            if len(short_lbl) >= 2 and short_lbl not in self.alias_to_uri:
                self.alias_to_uri[short_lbl] = uri
            # Also add local URI name for companies/execs
            local = uri.split(":")[-1].replace("_", " ").lower()
            if uri.startswith("co:") and len(local) >= 2:
                self.alias_to_uri[local] = uri

        # 2. Curated aliases (highest reliability)
        for alias, uri in EXTRA_ALIASES.items():
            if uri in self.store.entity_types or uri in self.store.labels:
                self.alias_to_uri[alias.lower()] = uri

    def link(self, question: str) -> LinkResult:
        q_low = question.lower()
        found: dict[str, dict[str, str]] = {}

        # Match longest aliases first with word boundaries
        for alias in sorted(self.alias_to_uri.keys(), key=len, reverse=True):
            # Avoid matching 2-letter ticker "ba" or "ge" inside words
            pattern = r"(?<![a-z0-9])" + re.escape(alias) + r"(?![a-z0-9])"
            if re.search(pattern, q_low):
                uri = self.alias_to_uri[alias]
                if uri not in found:
                    found[uri] = {
                        "uri": uri,
                        "label": self.store.labels.get(uri, uri),
                        "type": self.store.entity_types.get(uri, "Entity"),
                        "matched_text": alias,
                    }

        # Check unsupported attribute slots
        unsupported_slots: list[str] = []
        for pat, desc in UNSUPPORTED_SLOT_PATTERNS:
            if re.search(pat, q_low):
                unsupported_slots.append(desc)

        # Detect suspected out-of-scope proper nouns / tickers
        matched_tokens = set()
        for info in found.values():
            for tok in re.findall(r"[a-z0-9]+", info["matched_text"].lower()):
                matched_tokens.add(tok)
            for tok in re.findall(r"[a-z0-9]+", info["label"].lower()):
                matched_tokens.add(tok)

        suspected_oos: list[str] = []
        # Capitalized tokens (excluding sentence-initial common question words) or uppercase ticker-like tokens
        words = re.findall(r"\b[A-Za-z][A-Za-z0-9&\.-]*\b", question)
        for idx, w in enumerate(words):
            wl = w.lower().strip(".")
            subparts = [sp for sp in re.split(r"[-&/]+", wl) if sp]
            if (
                wl in STOP_PROPER_WORDS
                or wl in matched_tokens
                or (subparts and all(sp in STOP_PROPER_WORDS or sp in matched_tokens for sp in subparts))
                or len(wl) <= 1
            ):
                continue
            is_upper_ticker = w.isupper() and 2 <= len(w) <= 5 and wl not in STOP_PROPER_WORDS
            is_mid_proper = idx > 0 and w[0].isupper() and any(c.islower() for c in w)
            is_camel_brand = any(c.isupper() for c in w[1:])  # e.g., SpaceX, OpenAI, ByteDance, iPhone
            if is_upper_ticker or is_mid_proper or is_camel_brand:
                if w not in suspected_oos:
                    suspected_oos.append(w)

        intent = self._classify_intent(q_low, found)
        asks_pred = bool(re.search(r"\b(predict|predicted|likely|potential|unstated|missing\s+link|hypothesis|embedding)\b", q_low))
        asks_ceo = bool(re.search(r"\b(ceo|chief\s+executive|executive|leads|who\s+runs)\b", q_low))
        asks_price = bool(re.search(r"\b(stock\s+price|share\s+price|market\s+cap|market\s+capitalization)\b", q_low))

        return LinkResult(
            linked_entities=list(found.values()),
            intent=intent,
            suspected_out_of_scope=suspected_oos,
            unsupported_slots=unsupported_slots,
            asks_for_predictions=asks_pred,
            asks_for_ceo=asks_ceo,
            asks_for_price_or_mcap=asks_price,
        )

    def _classify_intent(self, q_low: str, found: dict[str, dict[str, str]]) -> str:
        if any(k in q_low for k in ("portfolio", "choke point", "choke-point", "correlated indirect risk cluster", "break the cluster")):
            return "cq14_portfolio"
        if ("average market cap" in q_low or ("avg" in q_low and "market cap" in q_low)) or ("exposed" in q_low and "unexposed" in q_low and "market cap" in q_low):
            return "cq10_avg_mcap"
        if ("total" in q_low or "sum" in q_low) and "revenue" in q_low:
            return "cq15_sum_revenue"
        if any(k in q_low for k in ("highest number of risk", "most risk", "ranked by count", "rank companies by", "total risk exposures", "how many financial risks")):
            return "cq9_risk_ranking"
        if any(k in q_low for k in ("how many hops", "hop count", "intermediate entities", "supply chain path", "downstream")):
            return "cq5_hop_count"
        if any(k in q_low for k in ("share indirect exposure", "same supplier", "both depend on", "common supplier")):
            return "cq2_shared_supplier"
        if any(k in q_low for k in ("executive", "ceo", "leads", "lead")) and any(k in q_low for k in ("market event", "triggered", "trigger", "risk")):
            return "cq3_exec_risk_event"
        if any(k in q_low for k in ("technologies", "technology", "tech stack")) and any(k in q_low for k in ("risk", "exposed", "regulatory")):
            return "cq4_tech_risk"
        if any(k in q_low for k in ("causal chain", "chronological", "corporate event", "stock decline", "timeline")):
            return "cq13_causal_chain"
        if any(k in q_low for k in ("unstated relationship", "without explicit competitor", "no explicit competitor", "candidate competitor", "predicted link")):
            return "cq12_unstated_candidates"
        if any(k in q_low for k in ("competitor", "competitive", "symmetric")) and any(k in q_low for k in ("risk", "pressure", "exposed")):
            return "cq7_competitor_risk"
        if any(k in q_low for k in ("sector broadly affected", "riskaffectssector", "sector-wide", "sector affected")):
            return "cq8_sector_risk"
        if "high-severity" in q_low or "high severity" in q_low:
            return "cq11_high_severity"
        if any(k in q_low for k in ("indirectly exposed", "indirect exposure", "no direct exposure", "supplier's risk", "subsidiary")):
            if any(u.startswith("risk:") for u in found) and not any(u.startswith("co:") for u in found):
                return "cq6_indirect_risk"
            return "cq1_indirect_chain"
        if any(k in q_low for k in ("competitor", "compete")):
            return "entity_competitors"
        if any(k in q_low for k in ("supplier", "supply chain", "depends on")):
            return "entity_suppliers"
        return "entity_neighborhood"

    def nearest_known_entities(self, query_terms: list[str], top_n: int = 6) -> list[dict[str, str]]:
        """Find nearest entities that DO exist in the SPECTRE KG for honest insufficient-evidence responses."""
        all_companies = [
            {"uri": u, "label": self.store.labels.get(u, u), "type": t}
            for u, t in self.store.entity_types.items()
            if t == "Company"
        ]
        if not query_terms:
            return sorted(all_companies, key=lambda x: x["uri"])[:top_n]

        candidates = [
            (u, self.store.labels.get(u, u), t)
            for u, t in self.store.entity_types.items()
            if t in ("Company", "FinancialRisk", "SupplyChainRisk", "GeopoliticalRisk", "Technology", "Sector", "Executive", "Portfolio")
        ]
        scored: list[tuple[float, dict[str, str]]] = []
        for u, lbl, t in candidates:
            best = max(
                difflib.SequenceMatcher(None, term.lower(), lbl.lower()).ratio()
                for term in query_terms
            )
            scored.append((best, {"uri": u, "label": lbl, "type": t}))
        scored.sort(key=lambda x: x[0], reverse=True)
        return [item for _, item in scored[:top_n]]
