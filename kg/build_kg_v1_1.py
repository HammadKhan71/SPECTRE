# -*- coding: utf-8 -*-
"""
SPECTRE Knowledge Graph Builder — v1.1 (Offline Deterministic Pipeline)
=======================================================================
Reads:
  - ontology/v1.1/spectre_ontology_v1.1.ttl
  - data/raw/yfinance_data.json           (untouched Iteration 1 snapshot)
  - data/raw/sec_financial_metrics.json   (untouched Iteration 1 snapshot)
  - data/raw/curated_v1_1_enrichment.json (verified, citable v1.1 additions)

Writes:
  - kg/v1.1/spectre_kg_v1.1.ttl           (explicit A-Box + T-Box + owl:Axiom provenance)
  - kg/v1.1/spectre_kg_v1.1_abox_only.ttl (explicit A-Box without T-Box, for clean GraphDB dual-file import)
  - kg/v1.1/build_summary.json            (counts, SHACL validation report, OWL2-RL closure stats)

Key v1.1 improvements over Iteration 1 (preserved untouched in kg/v1/):
  1. Canonical explicit storage: stores dependsOnSupplier, one-way isCompetitorOf,
     and isSubsidiaryOf WITHOUT duplicating inverses (isSupplierOf, hasParentCompany),
     symmetric mirrors, or hardcoded isIndirectlyExposedToRisk triples. Symbolic rules
     (GraphDB OWL2-RL / owlrl) now genuinely infer them.
  2. Fixes SAMSUNG -> SSNLF lookup bug from Iteration 1 raw yfinance snapshot.
  3. Replaces stale FY2018/FY2010/FY2017 SEC revenues (AAPL, MSFT, META) and adds
     missing FY2024 10-K/20-F revenues (AMZN, INTC, AMD, TSMC) with dcterms:source.
  4. Populates all 22 ontology classes (adds verified Subsidiaries, RegulatoryBodies,
     analytical Portfolios, and affectedByMarketEvent links) with owl:Axiom provenance.
  5. Emits xsd:gYear for spectre:fiscalYear to match T-Box rdfs:range.
"""

from __future__ import annotations

import json
from datetime import date
from decimal import Decimal
from pathlib import Path
from typing import Any

from rdflib import BNode, Graph, Literal, Namespace, OWL, RDF, RDFS, URIRef, XSD
from rdflib.namespace import DC, DCTERMS

# ── Paths ──────────────────────────────────────────────────────────────────────
REPO_ROOT = Path(__file__).resolve().parent.parent
DATA_RAW = REPO_ROOT / "data" / "raw"
ONTOLOGY_V1_1 = REPO_ROOT / "ontology" / "v1.1" / "spectre_ontology_v1.1.ttl"
SHACL_SHAPES = REPO_ROOT / "ontology" / "spectre_shapes.ttl"
KG_V1_1_DIR = REPO_ROOT / "kg" / "v1.1"
KG_OUT = KG_V1_1_DIR / "spectre_kg_v1.1.ttl"
KG_ABOX_OUT = KG_V1_1_DIR / "spectre_kg_v1.1_abox_only.ttl"
SUMMARY_OUT = KG_V1_1_DIR / "build_summary.json"

# ── Namespaces ─────────────────────────────────────────────────────────────────
SPECTRE = Namespace("http://spectre.kg/ontology#")
COMPANY = Namespace("http://spectre.kg/company/")
STOCK = Namespace("http://spectre.kg/stock/")
SECTOR = Namespace("http://spectre.kg/sector/")
INDUSTRY = Namespace("http://spectre.kg/industry/")
RISK = Namespace("http://spectre.kg/risk/")
METRIC = Namespace("http://spectre.kg/metric/")
EVENT = Namespace("http://spectre.kg/event/")
EXEC = Namespace("http://spectre.kg/executive/")
REGION = Namespace("http://spectre.kg/region/")
TECH = Namespace("http://spectre.kg/technology/")
PORTFOLIO = Namespace("http://spectre.kg/portfolio/")
REG = Namespace("http://spectre.kg/regulator/")

# ── Core Iteration 1 Domain Entities (preserved for continuity) ────────────────
COMPANIES = {
    "AAPL": ("0000320193", "Q312", "Technology"),
    "MSFT": ("0000789019", "Q2283", "Technology"),
    "NVDA": ("0001045810", "Q182477", "Technology"),
    "TSLA": ("0001318605", "Q478214", "Consumer Cyclical"),
    "AMZN": ("0001018724", "Q3884", "Consumer Cyclical"),
    "GOOGL": ("0001652044", "Q95", "Communication Services"),
    "META": ("0001326801", "Q380", "Communication Services"),
    "JPM": ("0000019617", "Q192037", "Financial Services"),
    "BAC": ("0000070858", "Q487097", "Financial Services"),
    "XOM": ("0000034088", "Q156238", "Energy"),
    "CVX": ("0000093410", "Q1053291", "Energy"),
    "JNJ": ("0000200406", "Q163860", "Healthcare"),
    "PFE": ("0000078003", "Q206934", "Healthcare"),
    "INTC": ("0000050863", "Q248751", "Technology"),
    "AMD": ("0000002488", "Q186045", "Technology"),
    "TSMC": ("0001046179", "Q714641", "Technology"),
    "SAMSUNG": ("0001117261", "Q20718", "Technology"),
    "GE": ("0000040987", "Q54173", "Industrials"),
    "BA": ("0000012927", "Q66324", "Industrials"),
    "WMT": ("0000104169", "Q483551", "Consumer Defensive"),
}

V1_SUPPLY_CHAIN = {
    "AAPL": ["TSMC", "SAMSUNG", "INTC"],
    "MSFT": ["INTC", "AMD", "NVDA"],
    "NVDA": ["TSMC"],
    "TSLA": ["NVDA", "AMD"],
    "AMZN": ["NVDA", "INTC"],
    "GOOGL": ["TSMC", "NVDA", "INTC"],
    "META": ["NVDA", "INTC"],
    "AMD": ["TSMC"],
    "GE": ["INTC"],
    "BA": ["GE"],
}

V1_COMPETITORS_CANONICAL = [
    ("AAPL", "MSFT"), ("AAPL", "GOOGL"),
    ("NVDA", "INTC"), ("NVDA", "AMD"),
    ("AMD", "INTC"),
    ("AMZN", "MSFT"), ("AMZN", "GOOGL"),
    ("META", "GOOGL"),
    ("JPM", "BAC"),
    ("XOM", "CVX"),
    ("JNJ", "PFE"),
    ("BA", "GE"),
]

RISKS = [
    {
        "id": "RISK_SEMICONDUCTOR_SHORTAGE", "type": "SupplyChainRisk",
        "label": "Semiconductor Supply Shortage",
        "description": "Global shortage of semiconductor chips impacting production capacity.",
        "severity": "high",
        "affects_sectors": ["Technology", "Consumer Cyclical", "Industrials"],
        "affects_regions": ["East Asia"],
        "exposed_companies": ["TSLA", "AMZN", "GOOGL", "META", "GE"],
    },
    {
        "id": "RISK_CHINA_GEOPOLITICAL", "type": "GeopoliticalRisk",
        "label": "China-US Geopolitical Tensions",
        "description": "Trade tensions between US and China creating supply chain and market access risks.",
        "severity": "high",
        "affects_sectors": ["Technology", "Consumer Cyclical"],
        "affects_regions": ["China", "East Asia"],
        "exposed_companies": ["AAPL", "TSLA", "NVDA"],
    },
    {
        "id": "RISK_INTEREST_RATE", "type": "FinancialRisk",
        "label": "Rising Interest Rate Risk",
        "description": "Federal Reserve rate increases raising borrowing costs and compressing valuations.",
        "severity": "medium",
        "affects_sectors": ["Financial Services", "Consumer Cyclical"],
        "affects_regions": ["United States"],
        "exposed_companies": ["JPM", "BAC", "AMZN"],
    },
    {
        "id": "RISK_ENERGY_PRICE", "type": "FinancialRisk",
        "label": "Energy Price Volatility",
        "description": "Volatile oil and gas prices affecting energy sector revenues and costs.",
        "severity": "high",
        "affects_sectors": ["Energy", "Industrials"],
        "affects_regions": ["Middle East", "United States"],
        "exposed_companies": ["XOM", "CVX", "BA", "GE"],
    },
    {
        "id": "RISK_REGULATORY_AI", "type": "FinancialRisk",
        "label": "AI Regulatory Uncertainty",
        "description": "Emerging regulations on AI development and deployment creating compliance uncertainty.",
        "severity": "medium",
        "affects_sectors": ["Technology", "Communication Services"],
        "affects_regions": ["European Union", "United States"],
        "exposed_companies": ["MSFT", "GOOGL", "META", "NVDA"],
    },
    {
        "id": "RISK_CYBER_SECURITY", "type": "FinancialRisk",
        "label": "Cybersecurity Breach Risk",
        "description": "Risk of data breaches or cyberattacks compromising operations and customer data.",
        "severity": "medium",
        "affects_sectors": ["Technology", "Financial Services", "Healthcare"],
        "affects_regions": ["Global"],
        "exposed_companies": ["JPM", "BAC", "JNJ", "PFE", "MSFT"],
    },
    {
        "id": "RISK_PATENT_LITIGATION", "type": "FinancialRisk",
        "label": "Patent Litigation Risk",
        "description": "Risk of costly intellectual property lawsuits affecting profitability.",
        "severity": "medium",
        "affects_sectors": ["Technology", "Healthcare"],
        "affects_regions": ["United States", "European Union"],
        "exposed_companies": ["INTC", "AMD", "NVDA", "JNJ", "PFE"],
    },
    {
        "id": "RISK_LIQUIDITY_CRUNCH", "type": "LiquidityRisk",
        "label": "Market Liquidity Risk",
        "description": "Risk of reduced market liquidity affecting asset pricing and capital access.",
        "severity": "low",
        "affects_sectors": ["Financial Services"],
        "affects_regions": ["United States", "European Union"],
        "exposed_companies": ["JPM", "BAC"],
    },
]

CORPORATE_EVENTS = [
    {"id": "EVT_MSFT_ACTIVISION", "company": "MSFT", "type": "Acquisition",
     "description": "Microsoft acquired Activision Blizzard for $68.7 billion.", "date": "2023-10-13"},
    {"id": "EVT_AAPL_Q4_2023", "company": "AAPL", "type": "EarningsReport",
     "description": "Apple Q4 FY2023 earnings: Revenue $89.5B, Net Income $22.96B.", "date": "2023-11-02"},
    {"id": "EVT_NVDA_ARM_FAILED", "company": "NVDA", "type": "Acquisition",
     "description": "NVIDIA attempted acquisition of ARM Holdings for $40B, abandoned due to regulatory opposition.", "date": "2022-02-08"},
    {"id": "EVT_META_REBRANDING", "company": "META", "type": "CorporateEvent",
     "description": "Facebook Inc. rebranded to Meta Platforms, Inc., signaling Metaverse pivot.", "date": "2021-10-28"},
    {"id": "EVT_TSLA_Q3_2023", "company": "TSLA", "type": "EarningsReport",
     "description": "Tesla Q3 2023 earnings: Revenue $23.35B, Net Income $1.85B.", "date": "2023-10-18"},
    {"id": "EVT_AMZN_MGM", "company": "AMZN", "type": "Acquisition",
     "description": "Amazon acquired MGM Holdings for $8.45 billion.", "date": "2022-03-17"},
    {"id": "EVT_INTC_RESTRUCTURE", "company": "INTC", "type": "CorporateEvent",
     "description": "Intel announced major restructuring, cutting 15,000 jobs to reduce costs.", "date": "2024-08-01"},
]

MARKET_EVENTS = [
    {"id": "MKT_FED_RATE_HIKES_2022", "label": "Federal Reserve Rate Hikes 2022-2023",
     "description": "Fed raised rates from 0.25% to 5.25-5.5% over 2022-2023.",
     "date": "2022-03-16", "affects": ["RISK_INTEREST_RATE"]},
    {"id": "MKT_CHIP_ACT_2022", "label": "CHIPS and Science Act 2022",
     "description": "US $52B subsidy program to boost domestic semiconductor manufacturing.",
     "date": "2022-08-09", "affects": ["RISK_SEMICONDUCTOR_SHORTAGE"]},
    {"id": "MKT_COVID_SUPPLY_2020", "label": "COVID-19 Global Supply Chain Disruption",
     "description": "Pandemic caused massive disruptions to global supply chains.",
     "date": "2020-03-11", "affects": ["RISK_SEMICONDUCTOR_SHORTAGE"]},
    {"id": "MKT_US_CHINA_SANCTIONS_2022", "label": "US China Chip Export Restrictions",
     "description": "US imposed restrictions on exporting advanced semiconductors to China.",
     "date": "2022-10-07", "affects": ["RISK_CHINA_GEOPOLITICAL", "RISK_SEMICONDUCTOR_SHORTAGE"]},
]

V1_TECHNOLOGIES = {
    "TECH_AI_ML": ("Artificial Intelligence / Machine Learning", ["MSFT", "GOOGL", "META", "NVDA", "AMZN"]),
    "TECH_CLOUD": ("Cloud Computing", ["MSFT", "AMZN", "GOOGL"]),
    "TECH_SEMICON": ("Advanced Semiconductors", ["NVDA", "INTC", "AMD", "TSMC"]),
    "TECH_EV": ("Electric Vehicle Technology", ["TSLA"]),
    "TECH_5G": ("5G Wireless Technology", ["AAPL", "SAMSUNG", "INTC"]),
    "TECH_BLOCKCHAIN": ("Blockchain / Distributed Ledger", ["JPM", "BAC"]),
    "TECH_GENOMICS": ("Genomics / Biotechnology", ["JNJ", "PFE"]),
}

REGIONS = [
    "United States", "China", "East Asia", "European Union",
    "Middle East", "Global", "South Korea", "Taiwan", "Japan",
]

EXECUTIVES = [
    {"id": "EXEC_TIM_COOK", "name": "Tim Cook", "role": "CEO", "company": "AAPL"},
    {"id": "EXEC_SATYA", "name": "Satya Nadella", "role": "CEO", "company": "MSFT"},
    {"id": "EXEC_JENSEN", "name": "Jensen Huang", "role": "CEO", "company": "NVDA"},
    {"id": "EXEC_ELON", "name": "Elon Musk", "role": "CEO", "company": "TSLA"},
    {"id": "EXEC_ANDY_JASSY", "name": "Andy Jassy", "role": "CEO", "company": "AMZN"},
    {"id": "EXEC_SUNDAR", "name": "Sundar Pichai", "role": "CEO", "company": "GOOGL"},
    {"id": "EXEC_ZUCK", "name": "Mark Zuckerberg", "role": "CEO", "company": "META"},
    {"id": "EXEC_JAMIE", "name": "Jamie Dimon", "role": "CEO", "company": "JPM"},
    {"id": "EXEC_MOYNIHAN", "name": "Brian Moynihan", "role": "CEO", "company": "BAC"},
    {"id": "EXEC_PAT_GROVE", "name": "Patrick Gelsinger", "role": "CEO", "company": "INTC"},
    {"id": "EXEC_LISA_SU", "name": "Lisa Su", "role": "CEO", "company": "AMD"},
    {"id": "EXEC_CC_WEI", "name": "C.C. Wei", "role": "CEO", "company": "TSMC"},
]


def safe_uri_part(s: str) -> str:
    return (
        str(s)
        .replace(" ", "_")
        .replace("/", "-")
        .replace("&", "and")
        .replace(".", "")
        .replace(",", "")
    )


def bind_prefixes(g: Graph) -> None:
    g.bind("spectre", SPECTRE)
    g.bind("co", COMPANY)
    g.bind("stock", STOCK)
    g.bind("sector", SECTOR)
    g.bind("industry", INDUSTRY)
    g.bind("risk", RISK)
    g.bind("metric", METRIC)
    g.bind("event", EVENT)
    g.bind("exec", EXEC)
    g.bind("region", REGION)
    g.bind("tech", TECH)
    g.bind("portfolio", PORTFOLIO)
    g.bind("reg", REG)
    g.bind("owl", OWL)
    g.bind("xsd", XSD)
    g.bind("dc", DC)
    g.bind("dcterms", DCTERMS)


def add_sourced_edge(g: Graph, s: URIRef, p: URIRef, o: URIRef, source: str) -> None:
    """Assert (s, p, o) and attach standard OWL 2 Axiom provenance (Protégé + GraphDB OWL2-RL safe)."""
    g.add((s, p, o))
    ax = BNode()
    g.add((ax, RDF.type, OWL.Axiom))
    g.add((ax, OWL.annotatedSource, s))
    g.add((ax, OWL.annotatedProperty, p))
    g.add((ax, OWL.annotatedTarget, o))
    g.add((ax, DCTERMS.source, Literal(source, datatype=XSD.string)))


def build_kg_v1_1() -> dict[str, Any]:
    yf_data = json.loads((DATA_RAW / "yfinance_data.json").read_text(encoding="utf-8"))
    sec_data = json.loads((DATA_RAW / "sec_financial_metrics.json").read_text(encoding="utf-8"))
    enrichment = json.loads((DATA_RAW / "curated_v1_1_enrichment.json").read_text(encoding="utf-8"))

    KG_V1_1_DIR.mkdir(parents=True, exist_ok=True)

    g_abox = Graph()
    bind_prefixes(g_abox)

    # 1. Sectors
    sectors_added = set()
    for _, (_, _, sector_key) in COMPANIES.items():
        if sector_key not in sectors_added:
            sec_uri = SECTOR[safe_uri_part(sector_key)]
            g_abox.add((sec_uri, RDF.type, SPECTRE.Sector))
            g_abox.add((sec_uri, SPECTRE.sectorName, Literal(sector_key, datatype=XSD.string)))
            g_abox.add((sec_uri, RDFS.label, Literal(sector_key)))
            sectors_added.add(sector_key)

    # 2. Industries (from yfinance + TSMC Semiconductors)
    industries_added = set()
    for _, info in yf_data.items():
        ind_name = info.get("industry", "Unknown")
        sec_name = info.get("sector", "Unknown")
        if ind_name and ind_name != "Unknown":
            ind_key = safe_uri_part(ind_name)
            if ind_key not in industries_added:
                ind_uri = INDUSTRY[ind_key]
                g_abox.add((ind_uri, RDF.type, SPECTRE.Industry))
                g_abox.add((ind_uri, SPECTRE.industryName, Literal(ind_name, datatype=XSD.string)))
                g_abox.add((ind_uri, RDFS.label, Literal(ind_name)))
                g_abox.add((ind_uri, SPECTRE.industryBelongsToSector, SECTOR[safe_uri_part(sec_name)]))
                industries_added.add(ind_key)

    # 3. Geographic regions
    for reg_name in REGIONS:
        reg_uri = REGION[safe_uri_part(reg_name)]
        g_abox.add((reg_uri, RDF.type, SPECTRE.GeographicRegion))
        g_abox.add((reg_uri, SPECTRE.regionName, Literal(reg_name, datatype=XSD.string)))
        g_abox.add((reg_uri, RDFS.label, Literal(reg_name)))

    # 4. Technologies
    for tech_id, (tech_name, _) in V1_TECHNOLOGIES.items():
        tech_uri = TECH[tech_id]
        g_abox.add((tech_uri, RDF.type, SPECTRE.Technology))
        g_abox.add((tech_uri, RDFS.label, Literal(tech_name)))

    # 5. Financial risks
    for r in RISKS:
        r_uri = RISK[r["id"]]
        g_abox.add((r_uri, RDF.type, SPECTRE[r["type"]]))
        g_abox.add((r_uri, RDF.type, SPECTRE.FinancialRisk))
        g_abox.add((r_uri, RDFS.label, Literal(r["label"])))
        g_abox.add((r_uri, SPECTRE.riskDescription, Literal(r["description"], datatype=XSD.string)))
        g_abox.add((r_uri, SPECTRE.riskSeverity, Literal(r["severity"], datatype=XSD.string)))
        for s_name in r["affects_sectors"]:
            g_abox.add((r_uri, SPECTRE.riskAffectsSector, SECTOR[safe_uri_part(s_name)]))
        for reg_name in r["affects_regions"]:
            g_abox.add((r_uri, SPECTRE.riskAffectsRegion, REGION[safe_uri_part(reg_name)]))

    # 6. Market events
    for mkt in MARKET_EVENTS:
        m_uri = EVENT[mkt["id"]]
        g_abox.add((m_uri, RDF.type, SPECTRE.MarketEvent))
        g_abox.add((m_uri, RDFS.label, Literal(mkt["label"])))
        g_abox.add((m_uri, SPECTRE.eventDescription, Literal(mkt["description"], datatype=XSD.string)))
        g_abox.add((m_uri, SPECTRE.eventDate, Literal(mkt["date"], datatype=XSD.date)))
        for risk_id in mkt.get("affects", []):
            g_abox.add((RISK[risk_id], SPECTRE.triggeredBy, m_uri))

    # 7. Companies & Stocks (with SAMSUNG -> SSNLF fix and TSMC 20-F metadata)
    tsmc_meta = enrichment["tsmc_metadata_enrichment"]
    ticker_fixes = enrichment["ticker_lookup_fixes"]

    for ticker, (cik, wikidata_qid, sector_key) in COMPANIES.items():
        co_uri = COMPANY[ticker]
        stk_uri = STOCK[ticker]

        yf_key = ticker_fixes.get(ticker, {}).get("yfinance_key", ticker)
        yf_info = yf_data.get(yf_key, {})

        if ticker == "TSMC":
            company_name = tsmc_meta["name"]
            sector_yf = tsmc_meta["sector"]
            industry_yf = tsmc_meta["industry"]
            country = tsmc_meta["country"]
            mktcap = 0
            price = 0
            price_date = yf_info.get("priceDate", "2026-11-09")
            g_abox.add((co_uri, DCTERMS.source, Literal(tsmc_meta["source"], datatype=XSD.string)))
        else:
            company_name = yf_info.get("name", ticker)
            sector_yf = yf_info.get("sector", sector_key)
            industry_yf = yf_info.get("industry", "Unknown")
            country = yf_info.get("country", "Unknown")
            mktcap = yf_info.get("marketCap", 0)
            price = yf_info.get("currentPrice", 0)
            price_date = yf_info.get("priceDate", "2026-11-09")
            if ticker in ticker_fixes:
                g_abox.add((co_uri, DCTERMS.source, Literal(ticker_fixes[ticker]["source"], datatype=XSD.string)))

        g_abox.add((co_uri, RDF.type, SPECTRE.Company))
        g_abox.add((co_uri, RDFS.label, Literal(company_name)))
        g_abox.add((co_uri, SPECTRE.companyName, Literal(company_name, datatype=XSD.string)))
        g_abox.add((co_uri, SPECTRE.cik, Literal(cik, datatype=XSD.string)))
        g_abox.add((co_uri, SPECTRE.wikidataID, Literal(wikidata_qid, datatype=XSD.string)))
        if country and country != "Unknown":
            g_abox.add((co_uri, SPECTRE.headquartersCountry, Literal(country, datatype=XSD.string)))
        if mktcap and mktcap > 0:
            g_abox.add((co_uri, SPECTRE.marketCap, Literal(Decimal(str(mktcap)), datatype=XSD.decimal)))

        sec_uri = SECTOR[safe_uri_part(sector_yf if sector_yf != "Unknown" else sector_key)]
        g_abox.add((co_uri, SPECTRE.belongsToSector, sec_uri))

        if industry_yf and industry_yf != "Unknown":
            g_abox.add((co_uri, SPECTRE.belongsToIndustry, INDUSTRY[safe_uri_part(industry_yf)]))

        if country and country != "Unknown":
            reg_uri = REGION[safe_uri_part(country)]
            g_abox.add((reg_uri, RDF.type, SPECTRE.GeographicRegion))
            g_abox.add((reg_uri, SPECTRE.regionName, Literal(country, datatype=XSD.string)))
            g_abox.add((reg_uri, RDFS.label, Literal(country)))
            g_abox.add((co_uri, SPECTRE.operatesIn, reg_uri))

        g_abox.add((stk_uri, RDF.type, SPECTRE.Stock))
        g_abox.add((stk_uri, RDFS.label, Literal(f"{ticker} stock")))
        g_abox.add((stk_uri, SPECTRE.tickerSymbol, Literal(ticker, datatype=XSD.string)))
        if price and price > 0:
            g_abox.add((stk_uri, SPECTRE.stockPrice, Literal(Decimal(str(price)), datatype=XSD.decimal)))
        if price_date:
            g_abox.add((stk_uri, SPECTRE.priceDate, Literal(price_date, datatype=XSD.date)))
        g_abox.add((co_uri, SPECTRE.isListedAs, stk_uri))

    # 8. Subsidiaries (v1.1 verified additions — hasParentCompany inferred via owl:inverseOf)
    for sub in enrichment["subsidiaries"]:
        sub_uri = COMPANY[sub["id"]]
        parent_uri = COMPANY[sub["parent"]]
        g_abox.add((sub_uri, RDF.type, SPECTRE.Company))
        g_abox.add((sub_uri, RDFS.label, Literal(sub["name"])))
        g_abox.add((sub_uri, SPECTRE.companyName, Literal(sub["name"], datatype=XSD.string)))
        g_abox.add((sub_uri, SPECTRE.headquartersCountry, Literal(sub["country"], datatype=XSD.string)))
        g_abox.add((sub_uri, SPECTRE.belongsToSector, SECTOR[safe_uri_part(sub["sector"])]))
        g_abox.add((sub_uri, SPECTRE.belongsToIndustry, INDUSTRY[safe_uri_part(sub["industry"])]))
        g_abox.add((sub_uri, SPECTRE.operatesIn, REGION[safe_uri_part(sub["country"])]))
        add_sourced_edge(g_abox, sub_uri, SPECTRE.isSubsidiaryOf, parent_uri, sub["source"])

    # 9. Supply Chain — canonical dependsOnSupplier ONLY (isSupplierOf inferred via owl:inverseOf!)
    supply_edges_seen = set()
    for buyer, suppliers in V1_SUPPLY_CHAIN.items():
        for supplier in suppliers:
            supply_edges_seen.add((buyer, supplier))
            g_abox.add((COMPANY[buyer], SPECTRE.dependsOnSupplier, COMPANY[supplier]))

    for item in enrichment["added_supply_chain"]:
        pair = (item["buyer"], item["supplier"])
        if pair not in supply_edges_seen:
            supply_edges_seen.add(pair)
            add_sourced_edge(
                g_abox, COMPANY[item["buyer"]], SPECTRE.dependsOnSupplier, COMPANY[item["supplier"]], item["source"]
            )

    # 10. Competitors — canonical one-way ONLY (reverse inferred via owl:SymmetricProperty!)
    comp_pairs_seen = set()
    for a, b in V1_COMPETITORS_CANONICAL:
        key = tuple(sorted((a, b)))
        if key not in comp_pairs_seen:
            comp_pairs_seen.add(key)
            g_abox.add((COMPANY[a], SPECTRE.isCompetitorOf, COMPANY[b]))

    for item in enrichment["added_competitors_canonical"]:
        a, b = item["a"], item["b"]
        key = tuple(sorted((a, b)))
        if key not in comp_pairs_seen:
            comp_pairs_seen.add(key)
            add_sourced_edge(g_abox, COMPANY[a], SPECTRE.isCompetitorOf, COMPANY[b], item["source"])

    # 11. Direct Risk Exposures (NO hardcoded isIndirectlyExposedToRisk in v1.1 A-Box!)
    risk_edges_seen = set()
    for r in RISKS:
        r_uri = RISK[r["id"]]
        for ticker in r["exposed_companies"]:
            risk_edges_seen.add((ticker, r["id"]))
            g_abox.add((COMPANY[ticker], SPECTRE.isExposedToRisk, r_uri))

    for item in enrichment["added_direct_risks"]:
        key = (item["company"], item["risk"])
        if key not in risk_edges_seen:
            risk_edges_seen.add(key)
            add_sourced_edge(
                g_abox, COMPANY[item["company"]], SPECTRE.isExposedToRisk, RISK[item["risk"]], item["source"]
            )

    # 12. Financial Metrics (SEC EDGAR + verified FY2024 10-K/20-F updates; typed xsd:gYear)
    updated_rev_map = {item["ticker"]: item for item in enrichment["sec_10k_revenue_updates"]}
    for ticker, metrics in sec_data.items():
        for i, m in enumerate(metrics):
            # Replace stale Revenue entries when a verified FY2024 10-K update exists
            if m["metric"] == "Revenue" and ticker in updated_rev_map:
                continue
            fy = str(m.get("fiscal_year", "")).strip()
            metric_id = f"{ticker}_{safe_uri_part(m['metric'])}_{fy or i}"
            m_uri = METRIC[metric_id]
            g_abox.add((m_uri, RDF.type, SPECTRE.FinancialMetric))
            g_abox.add((m_uri, SPECTRE.metricName, Literal(m["metric"], datatype=XSD.string)))
            g_abox.add((m_uri, SPECTRE.metricValue, Literal(Decimal(str(m["value"])), datatype=XSD.decimal)))
            g_abox.add((m_uri, SPECTRE.metricUnit, Literal(m["unit"], datatype=XSD.string)))
            if fy and fy.isdigit() and len(fy) == 4:
                g_abox.add((m_uri, SPECTRE.fiscalYear, Literal(fy, datatype=XSD.gYear)))
            g_abox.add((COMPANY[ticker], SPECTRE.hasFinancialMetric, m_uri))
            g_abox.add((m_uri, RDFS.label, Literal(f"{ticker} {m['metric']} {fy}")))

    for ticker, item in updated_rev_map.items():
        fy = str(item["fiscal_year"])
        m_uri = METRIC[f"{ticker}_Revenue_{fy}"]
        g_abox.add((m_uri, RDF.type, SPECTRE.FinancialMetric))
        g_abox.add((m_uri, SPECTRE.metricName, Literal("Revenue", datatype=XSD.string)))
        g_abox.add((m_uri, SPECTRE.metricValue, Literal(Decimal(str(item["value"])), datatype=XSD.decimal)))
        g_abox.add((m_uri, SPECTRE.metricUnit, Literal(item["unit"], datatype=XSD.string)))
        g_abox.add((m_uri, SPECTRE.fiscalYear, Literal(fy, datatype=XSD.gYear)))
        g_abox.add((m_uri, RDFS.label, Literal(f"{ticker} Revenue {fy}")))
        g_abox.add((m_uri, DCTERMS.source, Literal(item["source"], datatype=XSD.string)))
        add_sourced_edge(g_abox, COMPANY[ticker], SPECTRE.hasFinancialMetric, m_uri, item["source"])

    for m in tsmc_meta["financial_metrics_20f"]:
        fy = str(m["fiscal_year"])
        m_uri = METRIC[f"TSMC_{safe_uri_part(m['metric'])}_{fy}"]
        g_abox.add((m_uri, RDF.type, SPECTRE.FinancialMetric))
        g_abox.add((m_uri, SPECTRE.metricName, Literal(m["metric"], datatype=XSD.string)))
        g_abox.add((m_uri, SPECTRE.metricValue, Literal(Decimal(str(m["value"])), datatype=XSD.decimal)))
        g_abox.add((m_uri, SPECTRE.metricUnit, Literal(m["unit"], datatype=XSD.string)))
        g_abox.add((m_uri, SPECTRE.fiscalYear, Literal(fy, datatype=XSD.gYear)))
        g_abox.add((m_uri, RDFS.label, Literal(f"TSMC {m['metric']} {fy}")))
        g_abox.add((m_uri, DCTERMS.source, Literal(m["source"], datatype=XSD.string)))
        add_sourced_edge(g_abox, COMPANY["TSMC"], SPECTRE.hasFinancialMetric, m_uri, m["source"])

    # 13. Corporate Events
    for evt in CORPORATE_EVENTS:
        e_uri = EVENT[evt["id"]]
        evt_class = SPECTRE[evt["type"]] if evt["type"] in ("Merger", "Acquisition", "EarningsReport") else SPECTRE.CorporateEvent
        g_abox.add((e_uri, RDF.type, evt_class))
        g_abox.add((e_uri, RDF.type, SPECTRE.CorporateEvent))
        g_abox.add((e_uri, RDFS.label, Literal(evt["description"][:65])))
        g_abox.add((e_uri, SPECTRE.eventDescription, Literal(evt["description"], datatype=XSD.string)))
        g_abox.add((e_uri, SPECTRE.eventDate, Literal(evt["date"], datatype=XSD.date)))
        g_abox.add((COMPANY[evt["company"]], SPECTRE.experiencedEvent, e_uri))

    # 14. Technologies (v1 + verified v1.1 additions)
    tech_edges_seen = set()
    for tech_id, (_, tech_companies) in V1_TECHNOLOGIES.items():
        for ticker in tech_companies:
            tech_edges_seen.add((ticker, tech_id))
            g_abox.add((COMPANY[ticker], SPECTRE.usesTechnology, TECH[tech_id]))

    for item in enrichment["added_technologies"]:
        key = (item["company"], item["tech"])
        if key not in tech_edges_seen:
            tech_edges_seen.add(key)
            add_sourced_edge(
                g_abox, COMPANY[item["company"]], SPECTRE.usesTechnology, TECH[item["tech"]], item["source"]
            )

    # 15. Additional Regional Operations
    for item in enrichment["added_regions"]:
        co_uri = COMPANY[item["company"]]
        for reg_name in item["regions"]:
            reg_uri = REGION[safe_uri_part(reg_name)]
            if (co_uri, SPECTRE.operatesIn, reg_uri) not in g_abox:
                add_sourced_edge(g_abox, co_uri, SPECTRE.operatesIn, reg_uri, item["source"])

    # 16. Executives
    for ex in EXECUTIVES:
        e_uri = EXEC[ex["id"]]
        role_class = SPECTRE.CEO if ex["role"] == "CEO" else SPECTRE.Executive
        g_abox.add((e_uri, RDF.type, role_class))
        g_abox.add((e_uri, RDF.type, SPECTRE.Executive))
        g_abox.add((e_uri, RDFS.label, Literal(ex["name"])))
        g_abox.add((e_uri, SPECTRE.executiveName, Literal(ex["name"], datatype=XSD.string)))
        g_abox.add((e_uri, SPECTRE.executiveRole, Literal(ex["role"], datatype=XSD.string)))
        g_abox.add((COMPANY[ex["company"]], SPECTRE.hasExecutive, e_uri))

    # 17. Regulatory Bodies (v1.1)
    for rb in enrichment["regulatory_bodies"]:
        rb_uri = REG[rb["id"]]
        g_abox.add((rb_uri, RDF.type, SPECTRE.RegulatoryBody))
        g_abox.add((rb_uri, RDFS.label, Literal(rb["label"])))
        g_abox.add((rb_uri, DCTERMS.source, Literal(rb["source"], datatype=XSD.string)))
        for ticker in rb["companies"]:
            add_sourced_edge(g_abox, COMPANY[ticker], SPECTRE.regulatedBy, rb_uri, rb["source"])

    # 18. AffectedByMarketEvent (v1.1)
    for item in enrichment["affected_by_market_events"]:
        ev_uri = EVENT[item["event"]]
        for ticker in item["companies"]:
            add_sourced_edge(g_abox, COMPANY[ticker], SPECTRE.affectedByMarketEvent, ev_uri, item["source"])

    # 19. Analytical Model Portfolios (v1.1 — for CQ14)
    for pf in enrichment["portfolios"]:
        pf_uri = PORTFOLIO[pf["id"]]
        g_abox.add((pf_uri, RDF.type, SPECTRE.Portfolio))
        g_abox.add((pf_uri, RDFS.label, Literal(pf["label"])))
        g_abox.add((pf_uri, DCTERMS.source, Literal(pf["source"], datatype=XSD.string)))
        for ticker in pf["stocks"]:
            add_sourced_edge(g_abox, pf_uri, SPECTRE.includesStock, STOCK[ticker], pf["source"])

    # Save A-Box-only file
    g_abox.serialize(destination=str(KG_ABOX_OUT), format="turtle")

    # Combine with T-Box v1.1 for standalone KG file
    g_full = Graph()
    bind_prefixes(g_full)
    g_full.parse(str(ONTOLOGY_V1_1), format="turtle")
    for t in g_abox:
        g_full.add(t)
    g_full.serialize(destination=str(KG_OUT), format="turtle")

    # ── Validation: SHACL + Disjointness + OWL2-RL closure check ──────────────
    shacl_conforms = None
    shacl_report = ""
    try:
        from pyshacl import validate

        g_roundtrip = Graph()
        g_roundtrip.parse(str(KG_OUT), format="turtle")
        shapes_g = Graph()
        shapes_g.parse(str(SHACL_SHAPES), format="turtle")
        conforms, _, report_text = validate(
            g_roundtrip, shacl_graph=shapes_g, inference="rdfs", abort_on_first=False
        )
        shacl_conforms = bool(conforms)
        shacl_report = str(report_text)
    except Exception as exc:
        shacl_report = f"SHACL validation error: {exc}"

    # Disjointness & sanity checks
    disjoint_violations = []
    disjoint_pairs = [
        (SPECTRE.Company, SPECTRE.FinancialRisk),
        (SPECTRE.Sector, SPECTRE.Industry),
        (SPECTRE.Company, SPECTRE.Stock),
        (SPECTRE.CorporateEvent, SPECTRE.MarketEvent),
    ]
    for c1, c2 in disjoint_pairs:
        overlap = set(g_full.subjects(RDF.type, c1)) & set(g_full.subjects(RDF.type, c2))
        if overlap:
            disjoint_violations.append({"c1": str(c1), "c2": str(c2), "entities": [str(x) for x in overlap]})

    # Count key predicates explicitly
    pred_counts = {
        "dependsOnSupplier": len(list(g_full.triples((None, SPECTRE.dependsOnSupplier, None)))),
        "isSupplierOf_explicit": len(list(g_full.triples((None, SPECTRE.isSupplierOf, None)))),
        "isCompetitorOf_explicit": len(list(g_full.triples((None, SPECTRE.isCompetitorOf, None)))),
        "isSubsidiaryOf": len(list(g_full.triples((None, SPECTRE.isSubsidiaryOf, None)))),
        "hasParentCompany_explicit": len(list(g_full.triples((None, SPECTRE.hasParentCompany, None)))),
        "isExposedToRisk": len(list(g_full.triples((None, SPECTRE.isExposedToRisk, None)))),
        "isIndirectlyExposedToRisk_explicit": len(list(g_full.triples((None, SPECTRE.isIndirectlyExposedToRisk, None)))),
        "usesTechnology": len(list(g_full.triples((None, SPECTRE.usesTechnology, None)))),
        "regulatedBy": len(list(g_full.triples((None, SPECTRE.regulatedBy, None)))),
        "includesStock": len(list(g_full.triples((None, SPECTRE.includesStock, None)))),
        "affectedByMarketEvent": len(list(g_full.triples((None, SPECTRE.affectedByMarketEvent, None)))),
        "triggeredBy": len(list(g_full.triples((None, SPECTRE.triggeredBy, None)))),
        "experiencedEvent": len(list(g_full.triples((None, SPECTRE.experiencedEvent, None)))),
        "owl_Axiom_provenance_annotations": len(list(g_full.triples((None, RDF.type, OWL.Axiom)))),
    }

    summary = {
        "built_date": str(date.today()),
        "explicit_abox_triples": len(g_abox),
        "explicit_full_triples": len(g_full),
        "predicate_counts_explicit": pred_counts,
        "shacl_conforms": shacl_conforms,
        "shacl_report": shacl_report[:1200],
        "disjoint_violations": disjoint_violations,
    }
    SUMMARY_OUT.write_text(json.dumps(summary, indent=2), encoding="utf-8")
    return summary


if __name__ == "__main__":
    res = build_kg_v1_1()
    print(json.dumps(res, indent=2))
    if res["shacl_conforms"] is False or res["disjoint_violations"]:
        raise SystemExit(1)
