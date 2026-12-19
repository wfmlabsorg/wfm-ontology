# Contributing

These are the rules the ontology is built by. They apply to people and to software agents alike. `bun run check` enforces the ones marked (checked).

## What belongs here

- Generic knowledge about contact-centre workforce management, from public sources.
- Nothing from an employer, a client or a vendor's confidential material. If you cannot link to it publicly, it does not go in.

## Identifiers

- Every term has an identifier of the form `WFM-0001` (checked). Take the next free number. Numbers carry no meaning.
- Published definitions use `DEF-0001` (checked).
- Until the first release, identifiers may still change. After it, an identifier is never reused and never changes meaning. A term that is replaced is marked `deprecated` and points to what replaces it. It is not deleted.

## Every term

- One preferred label, one definition, a status (checked).
- No name, preferred or alternative, may point to two terms (checked). If practitioners use one name for two things, give it to neither and say so in a note on each.
- Definitions are written for this project in plain words. Do not copy a source's definition as ours.

## Time components and counts

- Parts of one parent do not overlap and together make up all of it. Each part has one parent (checked).
- Write each definition so that no minute, and no contact, could fit two siblings. Where two could apply, say in a note which one takes it.
- A leaf of paid time outside productive time says whether it is planned or unplanned (checked).
- Time that is not a part of an agent's paid time is a duration total, not a time component: time measured on contacts (queue wait, ring time) and agent time cut a second way (time in adherence). Each says what it is a total over (checked). A side of a variant is all time components, all counts or all duration totals (checked).
- A count that does not add up across periods states its time basis: at a moment, or not additive (checked). Without one, a count is taken to add up.

## Measures and variants

- A measure is the name people use. It has no formula. Every distinct computation is a variant.
- A new variant is justified by a source that computes it that way. Give the source (checked).
- State the numerator and denominator as quantities wherever possible, so the arithmetic can be compared by software. Use a text formula only when the computation is not one sum over another.
- Two variants of one measure may not have the same arithmetic and rules (checked).
- State what a result depends on: thresholds as parameters, the roll-up rule, and the counting rule where the source gives one.
- Give every variant a unit. Where the variant is one sum of quantities over another, the unit must agree with them (checked).
- A proportion given by a formula states the lowest value, the highest value, or both, that its arithmetic guarantees (checked). A variant given as a numerator over a denominator states neither: its range follows from them.
- Give every measure a direction. A variant states its own only where it differs. Link the published guidance the direction rests on (checked). Judge by what is best for the operation as a whole: a figure that can be over-achieved at a cost elsewhere is best within a range, not higher or lower.
- A kind of thing needs a source and at least one relationship or count that links it to the rest (checked). A relationship says which kinds of thing it runs from and to.
- Borrow before inventing: where a standard vocabulary already has the idea, link to it with a SKOS match instead of redefining it.
- A variant whose numerator is time on one channel states that channel (checked). Variants of one measure on different channels are not rivals.
- A deprecated term names the term that replaces it (checked).
- At most one variant of a measure is recommended (checked). Recommending is the maintainer's decision. It needs a reason in our own words, with any dissent among sources, and a link to the published guidance it rests on (checked). Sources may disagree and a variant still be recommended, so long as the dissent is recorded. Where no variant has clear support, recommend none and say why on the measure (checked).

## Published definitions

- Record what a source says: publisher, the term it uses, a reading of what it computes, the link, the date read (checked).
- Do not reproduce a source's wording, however short (checked). Write the reading in your own words; the link leads the reader to the original.
- Read the page itself. Never rely on a search result or a summary.
- Map it one way (checked): exactly, closely, as one of several candidates, or to none.
  - **Exactly** means the source states both parts and they are the variant's. Any filter, boundary or scope the source adds makes it close, not exact.
  - **Closely** needs a note saying what is unstated or different.
  - **Candidates** are for a source that does not say enough to choose. List every variant it could mean.
  - **Unmatched** means no variant has this computation. Say what it is. If several sources share it, add the variant.
- A published definition is evidence of usage. It never changes what a variant means.

## Making a change

1. Branch from `main`. Never commit to `main`.
2. Edit the Turtle files in `ontology/`.
3. Run `bun run check` and `bun run questions`, then `bun run build` to refresh `docs/terms.md` and `bun run taxonomy` to refresh `docs/taxonomy.md`.
4. Open a pull request. Say what you added, what you read, and which calls were judgement.
5. Both checks must pass. A maintainer merges.

## Competency questions

`docs/competency-questions.md` lists what the ontology must be able to answer. A change that makes one of them answerable should say so. A release is ready when they all are.
