# -*- coding: utf-8 -*-
"""
Provider-agnostic LLM client supporting:
  - gemini (Google AI Generative Language REST API v1beta)
  - openai_compat (OpenAI, Groq, OpenRouter, Together, vLLM)
  - ollama (local Ollama REST API)

Enforces identical model + temperature=0.0 across LLM-only and KG-grounded modes.
Never logs API keys. Optional transparent prompt-keyed disk cache (disabled by default).
"""

from __future__ import annotations

import hashlib
import json
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

import httpx

from app.backend.config import REPO_ROOT, Settings, get_settings

CACHE_DIR = REPO_ROOT / "app" / "backend" / ".llm_cache"


@dataclass
class LLMResponse:
    text: str
    model: str
    provider: str
    temperature: float
    latency_ms: int
    cache_hit: bool = False
    error: Optional[str] = None


class LLMClient:
    def __init__(self, settings: Optional[Settings] = None) -> None:
        self.settings = settings or get_settings()

    def _cache_key(self, system_prompt: str, user_prompt: str, max_tokens: int) -> str:
        payload = json.dumps(
            {
                "provider": self.settings.llm_provider,
                "model": self.settings.llm_model,
                "temperature": self.settings.llm_temperature,
                "max_tokens": max_tokens,
                "system": system_prompt,
                "user": user_prompt,
            },
            sort_keys=True,
        )
        return hashlib.sha256(payload.encode("utf-8")).hexdigest()

    def _read_cache(self, key: str) -> Optional[LLMResponse]:
        if not self.settings.enable_llm_cache:
            return None
        path = CACHE_DIR / f"{key}.json"
        if not path.exists():
            return None
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            return LLMResponse(
                text=data["text"],
                model=data["model"],
                provider=data["provider"],
                temperature=float(data["temperature"]),
                latency_ms=0,
                cache_hit=True,
            )
        except Exception:
            return None

    def _write_cache(self, key: str, resp: LLMResponse) -> None:
        if not self.settings.enable_llm_cache or resp.error:
            return
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        path = CACHE_DIR / f"{key}.json"
        path.write_text(
            json.dumps(
                {
                    "text": resp.text,
                    "model": resp.model,
                    "provider": resp.provider,
                    "temperature": resp.temperature,
                },
                indent=2,
            ),
            encoding="utf-8",
        )

    def generate(
        self,
        user_prompt: str,
        system_prompt: str = "",
        max_tokens: Optional[int] = None,
        timeout_sec: float = 45.0,
    ) -> LLMResponse:
        mt = max_tokens or self.settings.llm_max_tokens
        key = self._cache_key(system_prompt, user_prompt, mt)
        cached = self._read_cache(key)
        if cached is not None:
            return cached

        t0 = time.perf_counter()
        provider = self.settings.llm_provider
        try:
            if provider == "gemini":
                text = self._call_gemini(system_prompt, user_prompt, mt, timeout_sec)
            elif provider == "openai_compat":
                text = self._call_openai_compat(system_prompt, user_prompt, mt, timeout_sec)
            elif provider == "ollama":
                text = self._call_ollama(system_prompt, user_prompt, mt, timeout_sec)
            else:
                raise ValueError(f"Unsupported LLM_PROVIDER: {provider}")
            elapsed = int((time.perf_counter() - t0) * 1000)
            resp = LLMResponse(
                text=text.strip(),
                model=self.settings.llm_model,
                provider=provider,
                temperature=self.settings.llm_temperature,
                latency_ms=elapsed,
                cache_hit=False,
            )
            self._write_cache(key, resp)
            return resp
        except Exception as exc:
            elapsed = int((time.perf_counter() - t0) * 1000)
            # Sanitize error string to guarantee API keys can never leak
            err_msg = str(exc)
            for secret in (self.settings.gemini_api_key, self.settings.openai_api_key):
                if secret and secret in err_msg:
                    err_msg = err_msg.replace(secret, "[REDACTED]")
            return LLMResponse(
                text="",
                model=self.settings.llm_model,
                provider=provider,
                temperature=self.settings.llm_temperature,
                latency_ms=elapsed,
                cache_hit=False,
                error=err_msg,
            )

    def _call_gemini(self, system_prompt: str, user_prompt: str, max_tokens: int, timeout_sec: float) -> str:
        if not self.settings.gemini_api_key:
            raise RuntimeError("GEMINI_API_KEY is not configured in .env")
        # Support both Google AI Studio (AIza...) and Vertex AI Express Mode (AQ....)
        endpoints = [
            f"https://generativelanguage.googleapis.com/v1beta/models/{self.settings.llm_model}:generateContent"
        ]
        if self.settings.gemini_api_key.startswith("AQ."):
            endpoints.append(
                f"https://aiplatform.googleapis.com/v1/publishers/google/models/{self.settings.llm_model}:generateContent"
            )

        body: dict = {
            "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
            "generationConfig": {
                "temperature": self.settings.llm_temperature,
                "maxOutputTokens": max_tokens,
            },
        }
        if system_prompt:
            body["systemInstruction"] = {"parts": [{"text": system_prompt}]}

        headers = {
            "Content-Type": "application/json",
            "x-goog-api-key": self.settings.gemini_api_key,
        }

        last_err: Optional[Exception] = None
        for url in endpoints:
            for attempt in range(2):
                try:
                    with httpx.Client(timeout=timeout_sec) as client:
                        r = client.post(url, headers=headers, json=body)
                        if r.status_code in (429, 503) and attempt == 0:
                            time.sleep(2.5)
                            continue
                        r.raise_for_status()
                        data = r.json()
                        cands = data.get("candidates", [])
                        if not cands:
                            raise RuntimeError(f"Gemini returned no candidates: {data.get('promptFeedback', {})}")
                        parts = cands[0].get("content", {}).get("parts", [])
                        return "".join(p.get("text", "") for p in parts if "text" in p)
                except Exception as exc:
                    last_err = exc
                    if isinstance(exc, httpx.HTTPStatusError) and exc.response.status_code == 403:
                        break  # Try next endpoint immediately on 403
                    if attempt == 0:
                        time.sleep(2.0)
        raise RuntimeError(f"Gemini request failed: {last_err}")

    def _call_openai_compat(self, system_prompt: str, user_prompt: str, max_tokens: int, timeout_sec: float) -> str:
        if not self.settings.openai_api_key:
            raise RuntimeError("OPENAI_API_KEY is not configured in .env")
        url = f"{self.settings.openai_base_url}/chat/completions"
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": user_prompt})

        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {self.settings.openai_api_key}",
        }
        body = {
            "model": self.settings.llm_model,
            "messages": messages,
            "temperature": self.settings.llm_temperature,
            "max_tokens": max_tokens,
        }
        last_err: Optional[Exception] = None
        for attempt in range(4):
            try:
                with httpx.Client(timeout=timeout_sec) as client:
                    r = client.post(url, headers=headers, json=body)
                    if r.status_code in (429, 503) and attempt < 3:
                        retry_after = float(r.headers.get("retry-after", 4.0 * (attempt + 1)))
                        time.sleep(min(retry_after, 20.0))
                        continue
                    r.raise_for_status()
                    data = r.json()
                    return data["choices"][0]["message"]["content"]
            except Exception as exc:
                last_err = exc
                if attempt < 3:
                    time.sleep(3.0 * (attempt + 1))
        raise RuntimeError(f"OpenAI-compatible request failed: {last_err}")

    def _call_ollama(self, system_prompt: str, user_prompt: str, max_tokens: int, timeout_sec: float) -> str:
        url = f"{self.settings.ollama_base_url}/api/chat"
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": user_prompt})
        body = {
            "model": self.settings.llm_model,
            "messages": messages,
            "stream": False,
            "options": {
                "temperature": self.settings.llm_temperature,
                "num_predict": max_tokens,
            },
        }
        with httpx.Client(timeout=timeout_sec) as client:
            r = client.post(url, json=body)
            r.raise_for_status()
            data = r.json()
            return data["message"]["content"]
