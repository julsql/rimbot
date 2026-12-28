# Rimbot web app

React single-page application of [Rimbot](../README.md), built with Vite and served by nginx in
production.

## Prerequisites

Node.js 26, and the [API](../backend/README.md) running.

## Run

From `frontend/`:

```bash
npm install
npm run dev       # http://localhost:5173, proxies /api to http://localhost:5000
npm run build     # production build with pre-rendered pages
npm run preview   # http://localhost:4173
```

`VITE_API_PROXY` changes the target of the `/api` proxy.

## Tests

```bash
npm test            # Vitest + Testing Library, API calls mocked
npm run test:e2e    # Cypress, needs the running stack (docker compose up)
```

Cypress targets http://localhost:8004; override it with `CYPRESS_BASE_URL`.
