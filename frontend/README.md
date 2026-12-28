# Rimbot web app

React app of [Rimbot](../README.md), built with Vite and served by nginx in production.

## Features

- Poem form with preview, help page listing the rhyme sounds

## Getting started

### Prerequisites

Node.js 26, and the [API](../backend/README.md) running.

### Installation

From `frontend/`:

```bash
npm install
```

### Run

```bash
npm run dev       # http://localhost:5173, proxies /api to http://localhost:5000
npm run build     # production build with pre-rendered pages
npm run preview   # http://localhost:4173
```

## Configuration

| Variable | Default | Role |
| --- | --- | --- |
| `VITE_API_PROXY` | `http://localhost:5000` | Target of the `/api` proxy (development) |
| `CYPRESS_BASE_URL` | `http://localhost:8004` | Target of the end-to-end tests |

## Tests

```bash
npm test            # unit tests (API mocked)
npm run test:e2e    # Cypress, needs the running stack (docker compose up)
```
