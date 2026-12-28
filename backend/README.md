# Rimbot API

Flask API of [Rimbot](../README.md): generates the poems from the PostgreSQL [database](../db/README.md).
The routes are listed in the [root README](../README.md#api).

## Prerequisites

Python 3.15 and a seeded database (`docker compose up -d db` from the repository root, with the
[`.env` file](../README.md#quick-start-docker)).

## Run

From `backend/`:

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
export DATABASE_URL="postgresql://rimbot:rimbot@localhost:5435/rimbot"
python wsgi.py    # http://localhost:5000
```

`CORS_ORIGINS` (default `*`) and `FLASK_DEBUG` (default off) are optional.

## Tests

```bash
pytest -m "not integration"   # no database needed
DATABASE_URL=postgresql://rimbot:rimbot@localhost:5435/rimbot pytest -m integration
```
