# -*- coding: utf-8 -*-
"""Centralized configuration for SPECTRE backend. Never logs secrets."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

REPO_ROOT = Path(__file__).resolve().parent.parent.parent
load_dotenv(REPO_ROOT / ".env", override=False)


@dataclass(frozen=True)
class Settings:
    llm_provider: str = os.getenv("LLM_PROVIDER", "gemini").strip().lower()
    llm_model: str = os.getenv("LLM_MODEL", "gemini-2.5-flash").strip()
    llm_temperature: float = float(os.getenv("LLM_TEMPERATURE", "0.0"))
    llm_max_tokens: int = int(os.getenv("LLM_MAX_TOKENS", "1200"))

    gemini_api_key: str = os.getenv("GEMINI_API_KEY", "").strip()
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "").strip()
    openai_base_url: str = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").strip().rstrip("/")
    ollama_base_url: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").strip().rstrip("/")

    graphdb_url: str = os.getenv("GRAPHDB_URL", "http://localhost:7200").strip().rstrip("/")
    graphdb_repo: str = os.getenv("GRAPHDB_REPO", "spectre").strip()
    graph_backend: str = os.getenv("GRAPH_BACKEND", "auto").strip().lower()

    enable_llm_cache: bool = os.getenv("ENABLE_LLM_CACHE", "false").strip().lower() in ("1", "true", "yes")

    host: str = os.getenv("HOST", "127.0.0.1").strip()
    port: int = int(os.getenv("PORT", "8000"))

    def safe_dict(self) -> dict:
        """Return non-sensitive settings for health/glass-box endpoints."""
        return {
            "llm_provider": self.llm_provider,
            "llm_model": self.llm_model,
            "llm_temperature": self.llm_temperature,
            "llm_max_tokens": self.llm_max_tokens,
            "api_key_configured": bool(
                self.gemini_api_key if self.llm_provider == "gemini"
                else self.openai_api_key if self.llm_provider == "openai_compat"
                else True
            ),
            "graphdb_url": self.graphdb_url,
            "graphdb_repo": self.graphdb_repo,
            "graph_backend": self.graph_backend,
            "enable_llm_cache": self.enable_llm_cache,
        }


def get_settings() -> Settings:
    load_dotenv(REPO_ROOT / ".env", override=False)
    return Settings(
        llm_provider=os.getenv("LLM_PROVIDER", "gemini").strip().lower(),
        llm_model=os.getenv("LLM_MODEL", "gemini-2.5-flash").strip(),
        llm_temperature=float(os.getenv("LLM_TEMPERATURE", "0.0")),
        llm_max_tokens=int(os.getenv("LLM_MAX_TOKENS", "1200")),
        gemini_api_key=os.getenv("GEMINI_API_KEY", "").strip(),
        openai_api_key=os.getenv("OPENAI_API_KEY", "").strip(),
        openai_base_url=os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").strip().rstrip("/"),
        ollama_base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").strip().rstrip("/"),
        graphdb_url=os.getenv("GRAPHDB_URL", "http://localhost:7200").strip().rstrip("/"),
        graphdb_repo=os.getenv("GRAPHDB_REPO", "spectre").strip(),
        graph_backend=os.getenv("GRAPH_BACKEND", "auto").strip().lower(),
        enable_llm_cache=os.getenv("ENABLE_LLM_CACHE", "false").strip().lower() in ("1", "true", "yes"),
        host=os.getenv("HOST", "127.0.0.1").strip(),
        port=int(os.getenv("PORT", "8000")),
    )
