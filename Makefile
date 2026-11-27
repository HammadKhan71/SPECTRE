# SPECTRE Iteration 2 — Makefile
PY := .venv/Scripts/python.exe

.PHONY: kg reasoning test eval explain build-ui run

kg:
	$(PY) -m kg.build_kg_v1_1
	$(PY) -m reasoning.symbolic
	$(PY) -m sparql.run_sparql_suite

reasoning:
	$(PY) -m reasoning.run_reasoning

test:
	$(PY) -m pytest -v tests/

eval:
	$(PY) -m eval.run_eval

explain:
	$(PY) -m explain.generate_examples

build-ui:
	cd app/frontend && npm run build

run:
	$(PY) -m uvicorn app.backend.main:app --host 127.0.0.1 --port 8000
