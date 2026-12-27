# Rimbot

Random French poem generator. A monorepo made of a **Flask API**, a seeded **PostgreSQL** database and a **React (Vite)** front end, fully dockerised and tested in CI (unit, integration and end-to-end tests).

Live: [rimbot.julsql.fr](http://rimbot.julsql.fr)

## Screenshots

<p align="center">
  <img src="docs/screenshots/generator.jpg" alt="Generator form" width="49%">
  <img src="docs/screenshots/poem.jpg" alt="Generated haiku" width="49%">
</p>

## Table of contents

- [Features](#features)
- [Stack](#stack)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick start (Docker)](#quick-start-docker)
- [Configuration](#configuration)
- [Local development](#local-development)
- [Tests](#tests)
- [CI / CD](#ci--cd)
- [API](#api)
- [Regenerating the seed from the original SQLite database](#regenerating-the-seed-from-the-original-sqlite-database)
- [Recomputing sentence syllable counts](#recomputing-sentence-syllable-counts)
- [Author](#author)

## Features

- Generates French poems from a rhyme scheme (for example `ABBA CDDC EEF GGF`).
- Optional constraints on the number of syllables and on the rhyme sounds.
- Preview of the requested form and constraints before generating.
- Help page listing the sounds that can be used as rhymes.
- REST API documented with OpenAPI and Swagger UI.

## Stack

- **Backend:** Python 3.15, Flask, psycopg 3
- **Frontend:** React 19, React Router, Vite, axios, served by nginx in production
- **Database:** PostgreSQL 18
- **Tests:** pytest, Vitest + Testing Library, Cypress
- **Delivery:** Docker, GitHub Actions, GitHub Container Registry

## Project structure

```
.
├── backend/              # Flask API (Python 3.15) + generator
│   ├── app/
│   │   ├── routes/       # HTTP blueprints (poem, help, health, docs)
│   │   ├── services/     # Generation algorithm
│   │   ├── db.py         # psycopg pool
│   │   └── config.py
│   ├── tests/            # pytest
│   └── Dockerfile
├── frontend/             # React SPA (Vite) + nginx in production
│   ├── src/
│   │   ├── pages/        # HomePage, HelpPage
│   │   ├── components/   # PoemForm, PoemDisplay
│   │   ├── api/          # axios client
│   │   └── __tests__/    # Vitest + Testing Library
│   ├── cypress/e2e/      # Cypress end-to-end tests
│   └── Dockerfile
├── db/                   # Postgres image with automatic seeding
│   ├── init/             # 01_schema.sql + 02_seed.sql + CSV files
│   ├── scripts/          # export_from_sqlite.py, compute_syllabes.py
│   └── Dockerfile
├── poeme/                # Former Django app, kept temporarily for reference
├── docker-compose.yml
└── .github/workflows/    # CI/CD
```

## Prerequisites

- Docker with Docker Compose v2
- For local development: Python 3.15 and Node.js 26 (the versions used by CI)

## Quick start (Docker)

Create a `.env` file at the repository root (it is required by `docker-compose.yml` and is not versioned):

```dotenv
POSTGRES_USER=rimbot
POSTGRES_PASSWORD=rimbot
POSTGRES_DB=rimbot
DATABASE_URL=postgresql://rimbot:rimbot@db:5432/rimbot
```

These values are meant for local use only. Then:

```bash
docker compose up --build
```

- Front end: http://localhost:8004
- API: http://localhost:5001/api/health
- Database: `localhost:5435`

The first start takes longer: Postgres runs the init scripts and loads about 143,000 rows with `\copy`.

## Configuration

| Variable | Used by | Description |
|----------|---------|-------------|
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | database | Credentials and database name created on first start. |
| `DATABASE_URL` | backend | PostgreSQL connection string. Defaults to `postgresql://rimbot:rimbot@localhost:5432/rimbot`. |
| `CORS_ORIGINS` | backend | Comma-separated allowed origins (default `*`). |
| `FLASK_DEBUG` | backend | Enables debug mode (default off). |
| `VITE_API_PROXY` | front-end dev server | Target of the `/api` proxy (default `http://localhost:5000`). |

## Local development

Start the database first (needs the `.env` file above):

```bash
docker compose up -d db
```

### Backend

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
export DATABASE_URL="postgresql://rimbot:rimbot@localhost:5435/rimbot"
python wsgi.py    # Flask dev server on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173 (proxies /api to :5000)
```

## Tests

### Backend (pytest)

Unit tests (no database, fake connection pool):

```bash
cd backend
pip install -r requirements-dev.txt
pytest -m "not integration"
```

Integration tests (real seeded Postgres, for instance the Compose one):

```bash
cd backend
DATABASE_URL=postgresql://rimbot:rimbot@localhost:5435/rimbot \
  pytest -m integration
```

### Frontend (Vitest)

```bash
cd frontend
npm install
npm test
```

Based on Testing Library and jsdom. API calls are mocked.

### End-to-end (Cypress)

Requires the running stack (`docker compose up`):

```bash
cd frontend
npm install
npm run test:e2e    # targets http://localhost:8004; override with CYPRESS_BASE_URL
```

### Syllable script

From the repository root:

```bash
python3 -m unittest db/scripts/test_compute_syllabes.py
```

## CI / CD

Five GitHub Actions workflows:

- **`backend.yml`**: unit and integration pytest runs (with a seeded Postgres service) and a Docker build.
- **`frontend.yml`**: Vitest, `npm run build` and a Docker build.
- **`e2e.yml`**: starts the stack with Docker Compose and runs Cypress against the real front end.
- **`release.yml`**: on a `v*.*.*` tag (or manual run), builds and pushes the three images (`backend`, `frontend`, `db`) to GHCR (`ghcr.io/<owner>/rimbot-*`).
- **`docker.yml`**: on push to `main` (or manual run), builds and pushes the same three images to GHCR. Deployment is automatic: after the push, CI notifies the server (Keel webhook), which updates its pods. No SSH and no manual `kubectl`.

## API

All routes are prefixed with `/api`.

| Method | Route                 | Description                                |
|--------|-----------------------|--------------------------------------------|
| GET    | `/api/health`         | Checks the database pool.                  |
| GET    | `/api/help/syllables` | List of sounds usable as rhymes.           |
| POST   | `/api/poem/preview`   | Preview of the form and constraints.       |
| POST   | `/api/poem/generate`  | Generates the full poem.                   |
| GET    | `/api/docs/`          | Swagger UI.                                |
| GET    | `/api/openapi.json`   | OpenAPI specification.                     |

JSON body for `preview` / `generate`:

```json
{
  "forme": "ABBA CDDC EEF GGF",
  "sylla": "1=12",
  "phone": "A=t@t,B=se"
}
```

`generate` response:

```json
{ "poem": ["Vers 1.", "Vers 2.", "..."], "err1": "", "err2": "" }
```

## Regenerating the seed from the original SQLite database

The seed is versioned in `db/init/seed/*.csv`. To regenerate it from `PoemeDB.sqlite3`:

```bash
python3 db/scripts/export_from_sqlite.py path/to/PoemeDB.sqlite3 db/init/seed
```

## Recomputing sentence syllable counts

When adding or editing entries in `db/init/seed/phrases.csv`, the `nbsyllabe` field can be left at `0`: `db/scripts/compute_syllabes.py` recomputes it from `mots.csv` by summing the `nbsyll` of every word in the sentence.

```bash
# Preview: prints differences between stored and computed values,
# without modifying the file.
python3 db/scripts/compute_syllabes.py --check

# Rewrites phrases.csv in place with the computed values.
python3 db/scripts/compute_syllabes.py
```

Rules applied:

- Tokenisation on spaces; hyphenated compounds (`là-bas`, `peut-être`, `vois-tu`) are first looked up as is in `mots.csv`, then split as a fallback if the compound entry is missing.
- Apostrophes that belong to a word are kept (`Aujourd'hui`).
- Elision particles written on their own, following the seed convention (`L hiver`, `j aime`, `qu il`…), namely `l`, `d`, `n`, `s`, `j`, `t`, `c`, `m`, `qu`, `jusqu`, `lorsqu`, `puisqu`, `presqu`, `quoiqu`, count as **0 syllables**, since they merge phonetically with the next word.
- Words unknown to the dictionary are reported on stderr (with the id and the sentence, to locate them) and count as 0 syllables; fix the spelling in the sentence, add the word to `mots.csv`, or add it to the extra dictionary `EXTRA_DICT` at the top of the script (useful for proper nouns: poets, singers, places).

> Note: the resulting count follows standard pronunciation (the mute `e` does not count), not classical French poetic metre, where a mute `e` before a consonant inside a line counts as a syllable. Verlaine's 9-syllable lines therefore show up as 8 in `phrases.csv`. This is expected: the generation engine relies on the same dictionary.

## Author

- JulSql
