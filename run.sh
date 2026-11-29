#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

PY="${ROOT}/.venv/bin/python"
if [ ! -x "$PY" ]; then
  PY="${ROOT}/.venv/Scripts/python.exe"
fi
if [ ! -x "$PY" ]; then
  PY="python3"
fi

if [ ! -f "app/frontend/dist/index.html" ]; then
  echo "[SPECTRE] Building Vite frontend bundle..."
  (cd app/frontend && npm run build)
fi

echo "[SPECTRE] Starting single-process server at http://127.0.0.1:8000 ..."
exec "$PY" -m uvicorn app.backend.main:app --host 127.0.0.1 --port 8000
