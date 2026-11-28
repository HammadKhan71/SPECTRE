# -*- coding: utf-8 -*-
"""
Strict SPARQL 1.1 Validator for LLM-generated queries.
Enforces:
  1. Read-only SELECT / ASK queries only (blocks UPDATE/INSERT/DELETE/LOAD/CLEAR/DROP/CREATE/SERVICE)
  2. Valid SPARQL 1.1 syntax verified via rdflib parser
  3. Prefix verification (fixes/rejects unknown namespaces or v1 broken tech: URI)
  4. Mandatory row LIMIT cap (<= 50) when not an aggregate-only query
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field

from rdflib.plugins.sparql.parser import parseQuery

STANDARD_PREFIXES = {
    "spectre": "http://spectre.kg/ontology#",
    "co": "http://spectre.kg/company/",
    "stock": "http://spectre.kg/stock/",
    "sector": "http://spectre.kg/sector/",
    "industry": "http://spectre.kg/industry/",
    "risk": "http://spectre.kg/risk/",
    "metric": "http://spectre.kg/metric/",
    "event": "http://spectre.kg/event/",
    "exec": "http://spectre.kg/executive/",
    "region": "http://spectre.kg/region/",
    "tech": "http://spectre.kg/technology/",
    "portfolio": "http://spectre.kg/portfolio/",
    "reg": "http://spectre.kg/regulator/",
    "rdf": "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
    "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
    "owl": "http://www.w3.org/2002/07/owl#",
    "xsd": "http://www.w3.org/2001/XMLSchema#",
    "dcterms": "http://purl.org/dc/terms/",
}

FORBIDDEN_KEYWORDS = re.compile(
    r"\b(INSERT|DELETE|LOAD|CLEAR|DROP|CREATE|COPY|MOVE|ADD|SERVICE|CONSTRUCT|DESCRIBE)\b",
    re.IGNORECASE,
)


@dataclass
class ValidationResult:
    valid: bool
    query: str
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)


def strip_markdown_fences(raw: str) -> str:
    text = raw.strip()
    if text.startswith("```"):
        text = re.sub(r"^```[a-zA-Z]*\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    return text.strip()


def validate_sparql(raw_query: str, max_limit: int = 50) -> ValidationResult:
    errors: list[str] = []
    warnings: list[str] = []
    q = strip_markdown_fences(raw_query)

    if not q:
        return ValidationResult(False, "", ["Empty SPARQL query."])

    # 1. Read-only check
    forbidden = FORBIDDEN_KEYWORDS.findall(q)
    if forbidden:
        errors.append(f"Forbidden non-SELECT SPARQL keyword(s): {sorted(set(k.upper() for k in forbidden))}")
        return ValidationResult(False, q, errors)

    if not re.search(r"\b(SELECT|ASK)\b", q, re.IGNORECASE):
        errors.append("Query must be a read-only SELECT or ASK query.")
        return ValidationResult(False, q, errors)

    # 2. Check for broken v1 tech: prefix
    if "<http://spectre.kg/tech/>" in q:
        q = q.replace("<http://spectre.kg/tech/>", "<http://spectre.kg/technology/>")
        warnings.append("Auto-corrected legacy tech: prefix to <http://spectre.kg/technology/>.")

    # 3. Ensure all used prefixes are declared with canonical SPECTRE IRIs
    declared = {
        m.group(1): m.group(2)
        for m in re.finditer(r"PREFIX\s+([A-Za-z0-9_-]+):\s*<([^>]+)>", q, re.IGNORECASE)
    }
    for pref, iri in declared.items():
        if pref in STANDARD_PREFIXES and iri != STANDARD_PREFIXES[pref]:
            errors.append(f"Prefix '{pref}:' points to unexpected IRI <{iri}> (expected <{STANDARD_PREFIXES[pref]}>).")

    # Detect undeclared prefixes referenced in query body
    body_no_prefixes = re.sub(r"(?im)^\s*PREFIX\s+[A-Za-z0-9_-]+:\s*<[^>]+>\s*$", "", q)
    # Remove string literals & IRIs before scanning prefixed names
    cleaned_body = re.sub(r"<[^>]*>", "", body_no_prefixes)
    cleaned_body = re.sub(r'"(?:\\.|[^"\\])*"', "", cleaned_body)
    used_prefixes = set(re.findall(r"\b([a-zA-Z][a-zA-Z0-9_-]*):[A-Za-z0-9_]", cleaned_body))
    missing_decls = []
    for pref in sorted(used_prefixes):
        if pref not in declared:
            if pref in STANDARD_PREFIXES:
                missing_decls.append(f"PREFIX {pref}: <{STANDARD_PREFIXES[pref]}>")
                warnings.append(f"Injected missing standard PREFIX {pref}:.")
            else:
                errors.append(f"Unknown undeclared prefix '{pref}:'.")

    if errors:
        return ValidationResult(False, q, errors, warnings)

    if missing_decls:
        q = "\n".join(missing_decls) + "\n" + q

    # 4. Enforce LIMIT on SELECT queries
    if re.search(r"\bSELECT\b", q, re.IGNORECASE):
        lim_match = re.search(r"\bLIMIT\s+(\d+)\b", q, re.IGNORECASE)
        if lim_match:
            val = int(lim_match.group(1))
            if val > max_limit:
                q = re.sub(r"\bLIMIT\s+\d+\b", f"LIMIT {max_limit}", q, flags=re.IGNORECASE)
                warnings.append(f"Capped LIMIT from {val} to {max_limit}.")
        else:
            q = q.rstrip().rstrip(";") + f"\nLIMIT {max_limit}"
            warnings.append(f"Appended mandatory LIMIT {max_limit}.")

    # 5. Parse with rdflib SPARQL 1.1 parser
    try:
        parseQuery(q)
    except Exception as exc:
        errors.append(f"SPARQL syntax error: {exc}")
        return ValidationResult(False, q, errors, warnings)

    return ValidationResult(True, q, errors, warnings)
