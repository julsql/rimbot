# Rimbot

Random French poem generator: Flask API, seeded PostgreSQL database and React front end.

> [rimbot.julsql.fr](http://rimbot.julsql.fr)

<p align="center">
  <img src="docs/screenshots/generator.jpg" alt="Generator form" width="49%">
  <img src="docs/screenshots/poem.jpg" alt="Generated haiku" width="49%">
</p>

## Features

- Poems generated from a rhyme scheme (for example `ABBA CDDC EEF GGF`)
- Optional constraints on syllable counts and rhyme sounds, with a preview
- REST API documented with OpenAPI

## Components

- [`backend/`](backend/README.md) — Flask API and poem generator
- [`frontend/`](frontend/README.md) — React app, served by nginx in production
- [`db/`](db/README.md) — PostgreSQL image with automatic seeding
- `poeme/` — Former Django app, kept for reference only

## Getting started

### Prerequisites

Docker with Docker Compose. For local development: Python 3.15 and Node.js 26.

### Installation

```bash
git clone https://github.com/julsql/rimbot.git
cd rimbot
```

Then create the root `.env` (see [Configuration](#configuration)).

### Run

```bash
docker compose up --build
```

Front end on http://localhost:8004, API on http://localhost:5001/api/health, database on port 5435.
The first start is longer (seed loading).

## Configuration

`.env` is required by `docker-compose.yml` and not versioned:

```dotenv
POSTGRES_USER=<user>
POSTGRES_PASSWORD=<password>
POSTGRES_DB=<database>
DATABASE_URL=postgresql://<user>:<password>@db:5432/<database>
```

## Usage

Swagger UI on `/api/docs/`. Routes: `GET /api/health`, `GET /api/help/syllables`,
`POST /api/poem/preview`, `POST /api/poem/generate`, with the body:

```json
{ "forme": "ABBA CDDC EEF GGF", "sylla": "1=12", "phone": "A=t@t,B=se" }
```

Routes and responses: [docs/api.md](docs/api.md).

## Tests

See [backend](backend/README.md#tests), [frontend](frontend/README.md#tests) and
[database](db/README.md#tests).

## Deployment

A push to `main` pushes the three images to GHCR and **redeploys production**. A `v*.*.*` tag also
builds and publishes them.
