# Seed data

## Regenerating the seed

The seed is versioned in `db/init/seed/*.csv`. To regenerate it from `PoemeDB.sqlite3`:

```bash
python3 db/scripts/export_from_sqlite.py path/to/PoemeDB.sqlite3 db/init/seed
```

## Syllable counts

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
