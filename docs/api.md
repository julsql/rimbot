# API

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
