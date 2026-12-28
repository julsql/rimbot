# Rimbot database

PostgreSQL image of [Rimbot](../README.md): creates the schema and loads the French words and sentences
on first start.

## Features

- Automatic seeding (about 143,000 rows)
- Scripts to regenerate the seed and recompute syllable counts

## Getting started

### Prerequisites

Docker with Docker Compose and the [`.env` file](../README.md#configuration) at the repository root;
Python 3 for the scripts.

### Run

From the repository root:

```bash
docker compose up -d db   # localhost:5435
```

The init scripts only run on an empty volume.

## Usage

```bash
python3 db/scripts/export_from_sqlite.py path/to/PoemeDB.sqlite3 db/init/seed   # regenerate the seed
python3 db/scripts/compute_syllabes.py --check   # show syllable count differences
python3 db/scripts/compute_syllabes.py           # rewrite phrases.csv
```

Counts follow spoken French (mute `e` not counted), not classical metre: this is expected.

Counting rules: [seed data](../docs/seed-data.md).

## Tests

```bash
python3 -m unittest db/scripts/test_compute_syllabes.py
```
