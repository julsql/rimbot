# Rimbot API

Flask API of [Rimbot](../README.md): generates French poems from the PostgreSQL
[database](../db/README.md).

## Features

- Poem generation and preview, list of rhyme sounds, health check, Swagger UI

## Getting started

### Prerequisites

Python 3.15, and a seeded database (`docker compose up -d db` from the repository root, with the
[`.env` file](../README.md#configuration)).

### Installation

From `backend/`:

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
```

### Run

```bash
export DATABASE_URL="postgresql://<user>:<password>@localhost:5435/<database>"
python wsgi.py    # http://localhost:5000
```

## Configuration

| Variable | Default | Role |
| --- | --- | --- |
| `DATABASE_URL` | local database (`app/config.py`) | PostgreSQL connection |
| `CORS_ORIGINS` | `*` | Allowed origins, comma-separated |
| `FLASK_DEBUG` | off | Debug mode |

## Usage

Routes and request body: [root README](../README.md#usage). Swagger UI on `/api/docs/`.

## Tests

```bash
pytest -m "not integration"   # no database needed
DATABASE_URL=postgresql://<user>:<password>@localhost:5435/<database> pytest -m integration
```
