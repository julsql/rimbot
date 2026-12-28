# Rimbot database

PostgreSQL 18 image of [Rimbot](../README.md). On first start it creates the schema and loads the
seed (`init/`).

## Prerequisites

Docker with Docker Compose, and the [`.env` file](../README.md#quick-start-docker) at the repository
root. Python 3 for the scripts.

## Run

From the repository root:

```bash
docker compose up -d db   # localhost:5435
```

The init scripts only run on an empty volume.

## Tests

From the repository root:

```bash
python3 -m unittest db/scripts/test_compute_syllabes.py
```

The seed scripts are documented in the
[root README](../README.md#regenerating-the-seed-from-the-original-sqlite-database).
