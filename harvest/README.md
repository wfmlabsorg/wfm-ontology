# Harvest

Raw material for the ontology, gathered from public sources. Nothing here is a ruling on what a term means.

## From the WFM Labs wiki

Produced by `bun tools/harvest-wiki.ts` from [wiki.wfmlabs.org](https://wiki.wfmlabs.org). First run 29 November 2026: 812 articles, 47 seed pages, 245 redirects, 72 glossary terms, 6 time tiers.

| File | Contents |
|---|---|
| `seed-pages.csv` | The articles whose titles name a measure, a time concept or a definitions tool. These are read first |
| `glossary-terms.csv` | Every term on the WFM Glossary page with its definition as published |
| `redirects.csv` | Every redirect and the page it points to |
| `time-tiers.csv` | The six tiers of the Agent Time Accounting Model |

**Limits.** The redirects are a weak source of alternative names. Most are longer or older page titles, not the words practitioners use in place of a term. Alternative names will mostly have to come from reading the seed pages and from other public glossaries. The seed list is chosen by a pattern on page titles and will miss relevant pages with unrelated titles.

## From outside sources

`external-definitions.json` holds 90 definitions of ten terms from 14 public sources, collected on 29 November 2026: platform documentation, vendor glossaries and practitioner references. Each entry has the source's own wording, the link, and a reading of its numerator and denominator. Every quote was checked against the page text fetched that day. `external-sources-skipped.json` lists the sources that could not be read and why.

The quotes are short extracts kept as evidence of usage. They belong to their publishers and are not covered by this project's licence.

The mapping of each entry to a variant is in `ontology/mappings.ttl`. Six entries are about whether after-call work and wrap-up are the same thing; they are evidence for alternative names and are not mapped.

## Disagreements already visible in the source

These were found by reading four pages. They are the kind of thing the ontology exists to make explicit.

| Term | What the pages say |
|---|---|
| Occupancy | The glossary says handle time over available time. The time accounting model says in-work time over productive time, where productive time is available plus in-work |
| Utilization | The time accounting model uses in-work time over paid time and notes that another page uses productive time over paid time |
| Shrinkage | The denominator is recorded as an open choice between paid, scheduled and logged time |
| Idle time | The glossary calls it the inverse of occupancy, which holds only under one of the occupancy definitions |
