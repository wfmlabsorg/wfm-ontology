# WFM Ontology

An open ontology for contact-centre workforce management, maintained by [WFM Labs](https://wfmlabs.org).

The profession uses terms such as average handle time, occupancy, utilization and shrinkage as if each had one meaning. Each has several. Two operations can report "occupancy" computed on different denominators and never notice. This project gives every term, every time component and every distinct way of computing a measure a permanent identifier, so that people and software can say exactly which one they mean and tell whether two figures are comparable.

**Status: pre-release.** Nothing here is stable yet. Version 0.1 is in progress.

## What it will hold

| Layer | Contents |
|---|---|
| Vocabulary | Each concept with a preferred label, alternative names and a plain definition |
| Time components | The partition of paid time, with shrinkage categories as a hierarchy inside it |
| Things | Agent, queue, skill, interval, schedule, forecast, activity code |
| Measures | Each distinct formula as its own variant: numerator, denominator, unit, channel, counting rule, roll-up rule |
| Mappings | How published glossaries and standards relate to each variant: same, close, or related |
| Checks | Validation rules, and the competency questions the ontology must answer |

The ontology does not pick one winning definition per term. It records the variants in use, recommends one, and says why.

## Principles

- **Permanent identifiers.** Terms are identified as `WFM-0001` and so on, under `https://wfmlabs.org/ontology/`. An identifier is never reused. A term that is replaced is deprecated, not deleted. Each address forwards to the term on its WFM Ontology page on [wiki.wfmlabs.org](https://wiki.wfmlabs.org/wiki/WFM_Ontology), through the map in [`docs/addresses.json`](docs/addresses.json), which is generated with the pages. The forward is not live yet.
- **Generic only.** No employer, client or vendor-confidential material. Sources are public.
- **Tested.** [Competency questions](docs/competency-questions.md) are the acceptance test for every release.
- **Small core first.** Version 0.1 targets 100 to 150 concepts and about 25 measures.

## Layout

| Path | What |
|---|---|
| `ontology/` | The ontology, as Turtle files. `schema.ttl` holds the kinds of thing and relationships; `time.ttl` holds the time components; `channels.ttl` the channels; `things.ttl` the things measures are taken on (agent, queue, skill, shift and so on) and the relationships between them; `measures.ttl` the measures built on them; `contacts.ttl` the contact counts with service level and abandonment; `workforce.ttl` attrition, adherence, conformance and forecast accuracy; `mappings.ttl` the published definitions and how each maps: to one variant, to several candidates, or to none |
| `docs/` | `terms.md`, the readable index of every term (generated); `taxonomy.md`, every term's place in a tree of broader and narrower terms (generated); the competency questions |
| `harvest/` | Raw material gathered from public sources. Not the ontology |
| `tools/` | Scripts, run with [bun](https://bun.sh) |

## Reading it

[docs/terms.md](docs/terms.md) lists every term with its definition, its other names and, for each measure variant, its numerator, denominator and how many published definitions back it. `bun run build` regenerates it and writes the whole ontology as one Turtle file and one JSON-LD file in `dist/`.

[docs/taxonomy.md](docs/taxonomy.md) places every term once in a tree of broader and narrower terms. It is derived, not written: `bun run taxonomy` reads the tree from the ontology's own statements (is part of, is a variant of, is a kind of) and also writes it as plain SKOS in `dist/taxonomy.ttl`, which any taxonomy tool can read, and as a tree in `dist/taxonomy.json`. The check fails if a term has no place or has two.

The rules for adding or changing terms are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Checking

`bun install`, then `bun run check`. The check runs on every pull request. It confirms that each term has one identifier, one preferred label and one definition, that no name points to two terms, and that the time components form a single nested partition of paid time. For measures it confirms that each variant has a source and a roll-up rule, that its parts do not overlap, that a share of time cannot exceed one, and that no two variants of a measure compute the same thing.

## Testing it against the questions

`bun tools/questions.ts` runs the [competency questions](docs/competency-questions.md) against the ontology and reports which are answered, partly answered, or not yet answerable. Each question is tested on one concrete case, and the run fails if that case stops working. It runs on every pull request.

## Wiki pages

`bun run wiki` generates the reading pages for the WFM Labs wiki into `dist/wiki/`: a hub page, `WFM Ontology`, one page per measure and one per layer, all under `WFM Ontology/`. Each page says it is generated and links back here; nothing is edited on the wiki. The pages are kept apart from the wiki's articles, and the harvest script skips them, so the ontology never cites itself. The script does not publish; publishing is a separate step. `dist/` is not committed, so the pages are always generated fresh from the ontology; CI confirms they generate.

## Comparing two variants

`bun tools/compare.ts WFM-0036 WFM-0037` says whether two variants are comparable and, if not, which time components or rules differ. `bun tools/compare.ts --measure WFM-0038` compares every pair of one measure's variants.

## Seeing what sources say

`bun tools/coverage.ts` lists, for each measure, the published definitions that match each variant exactly, closely or possibly, and those that match none. `bun tools/coverage.ts WFM-0035` shows one measure. A published definition is evidence of how a source uses a term. Each is given as this project's reading of the source, with a link and the date it was read. The source's wording is not reproduced, and a reading is not a ruling.

## Licence

[Creative Commons Attribution 4.0 International](LICENSE). Use it, adapt it, build products on it; credit WFM Labs.
