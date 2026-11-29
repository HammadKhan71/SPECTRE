# SPECTRE Iteration 2 — One-Command Runner (Windows PowerShell)
param(
    [switch]$RebuildFrontend,
    [switch]$RebuildKG
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

$Py = Join-Path $Root ".venv\Scripts\python.exe"
if (-not (Test-Path $Py)) {
    Write-Error "Virtual environment not found at $Py. Run: python -m venv .venv && .\.venv\Scripts\pip install -r requirements.txt"
}

if ($RebuildKG) {
    Write-Host "[SPECTRE] Rebuilding KG v1.1 + Symbolic Materialization..."
    & $Py -m kg.build_kg_v1_1
    & $Py -m reasoning.symbolic
}

if ($RebuildFrontend -or -not (Test-Path (Join-Path $Root "app\frontend\dist\index.html"))) {
    Write-Host "[SPECTRE] Building Vite frontend bundle..."
    Push-Location (Join-Path $Root "app\frontend")
    npm.cmd run build
    Pop-Location
}

Write-Host "[SPECTRE] Launching single-process FastAPI + Case File UI at http://127.0.0.1:8000 ..."
& $Py -m uvicorn app.backend.main:app --host 127.0.0.1 --port 8000
