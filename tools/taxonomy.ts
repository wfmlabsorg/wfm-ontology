// Derives the taxonomy from ontology/: every term placed once in a tree of broader and narrower terms.
// Nothing here is authored. The tree is read from statements the ontology already makes:
//   is part of (time components, counts, duration totals), is a variant of (measures),
//   skos:broader (channels) and rdfs:subClassOf (kinds of thing).
// Usage: bun tools/taxonomy.ts          writes docs/taxonomy.md, dist/taxonomy.ttl, dist/taxonomy.json
//        bun tools/taxonomy.ts --check  exits 1 if a term is misplaced or docs/taxonomy.md is out of date
import { Writer, DataFactory } from "n3";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { load, WFM, SKOS, RDF_TYPE } from "./model";

const { namedNode: nn, literal, quad } = DataFactory;
const RDFS_SUB = "http://www.w3.org/2000/01/rdf-schema#subClassOf";
const m = load();
const id = (s: string) => s.replace(WFM, "");

// A branch is one kind of term and the statement that orders it. `up` gives a term's broader term, if any.
type Branch = { key: string; title: string; note: string; members: string[]; up: (t: string) => string | undefined };
const first = (t: string, p: string) => m.refs(t, p)[0];
const branches: Branch[] = [
  { key: "time", title: "Time components", note: "Ordered by \"is part of\": each term is a share of the one above it, and the parts of a term add up to it.", members: m.components, up: t => m.parent.get(t) },
  { key: "counts", title: "Counts", note: "Ordered by \"is part of\": each count is a share of the one above it.", members: m.counts, up: t => m.parent.get(t) },
  { key: "durations", title: "Duration totals", note: "Time added up over contacts or over a second cut of agent time.", members: m.durations, up: t => m.parent.get(t) },
  { key: "parameters", title: "Parameters", note: "Settings a measure's result depends on. They have no order among themselves.", members: m.ofType("Parameter"), up: () => undefined },
  { key: "channels", title: "Channels", note: "Ordered by \"is a kind of\".", members: m.ofType("Channel"), up: t => first(t, SKOS + "broader") },
  { key: "things", title: "Kinds of thing", note: "Ordered by \"is a kind of\": the narrower kind takes part in every relationship of the broader one.", members: m.ofType("EntityType"), up: t => first(t, RDFS_SUB) },
  { key: "relationships", title: "Relationships", note: "The named links between kinds of thing. They have no order among themselves.", members: m.ofType("Relationship"), up: () => undefined },
  { key: "measures", title: "Measures", note: "Each measure, with its variants beneath it: a variant is one exact way of working the measure out.", members: [...m.ofType("Measure"), ...m.ofType("MeasureVariant")], up: t => first(t, WFM + "variantOf") },
];

type Node = { id: string; label: string; recommended?: true; children: Node[] };
const problems: string[] = [...m.problems];
const placed = new Map<string, string>();
let deepest = 0;
const trees = branches.map(b => {
  const inBranch = new Set(b.members), kids = new Map<string, string[]>(), roots: string[] = [];
  for (const t of b.members) {
    if (placed.has(t)) problems.push(`${id(t)}: placed in both ${placed.get(t)} and ${b.title}`);
    placed.set(t, b.title);
    const p = b.up(t);
    if (p && !inBranch.has(p)) problems.push(`${id(t)}: its broader term ${id(p)} is not one of the ${b.title.toLowerCase()}`);
    if (p && inBranch.has(p)) kids.set(p, [...(kids.get(p) ?? []), t]); else roots.push(t);
  }
  const seen = new Set<string>();
  const build = (t: string, depth: number): Node => {
    seen.add(t); deepest = Math.max(deepest, depth);
    const n: Node = { id: id(t), label: m.label(t), children: (kids.get(t) ?? []).sort().filter(k => !seen.has(k)).map(k => build(k, depth + 1)) };
    if (m.store.getQuads(t, WFM + "recommended", null, null).length && m.isTrue(t, WFM + "recommended")) n.recommended = true;
    return n;
  };
  const children = roots.sort().map(r => build(r, 1));
  for (const t of b.members) if (!seen.has(t)) problems.push(`${id(t)}: not reachable from the top of ${b.title}; its broader terms form a loop`);
  return { key: b.key, title: b.title, note: b.note, terms: b.members.length, children };
});
// Every numbered term must have a place. A new kind of term that no branch covers is reported here.
const numbered = new Set(m.store.getSubjects(RDF_TYPE, null, null).map(s => s.value).filter(s => /WFM-\d{4}$/.test(s) && !m.store.getQuads(s, RDF_TYPE, WFM + "PublishedDefinition", null).length));
for (const t of [...numbered].sort()) if (!placed.has(t)) problems.push(`${id(t)}: has no place in the taxonomy; its kind is not covered by any branch`);
if (problems.length) { for (const p of problems) console.error("✗ " + p); process.exit(1); }

const out: string[] = ["# Taxonomy", "", "Generated from `ontology/` by `bun tools/taxonomy.ts`. Do not edit by hand.", "",
  `Every term has one place in a tree of broader and narrower terms: ${placed.size} terms in ${trees.length} branches, at most ${deepest} levels deep. The tree is not written by anyone. It is read from statements the ontology already makes, so it cannot drift from the ontology.`, "",
  "The taxonomy answers one question: where does a term sit, and what is beside it? It says nothing about how a measure is worked out, what it divides by, or how it rolls up. Those are in [terms.md](terms.md).", "",
  "| Branch | Terms |", "|---|---|", ...trees.map(t => `| [${t.title}](#${t.title.toLowerCase().replace(/ /g, "-")}) | ${t.terms} |`), ""];
const walk = (n: Node, depth: number) => {
  out.push(`${"  ".repeat(depth)}- [${n.label}](terms.md#${n.id.toLowerCase()}) \`${n.id}\`${n.recommended ? " (recommended)" : ""}`);
  for (const c of n.children) walk(c, depth + 1);
};
for (const t of trees) { out.push(`## ${t.title}`, "", t.note, ""); for (const n of t.children) walk(n, 0); out.push(""); }
const md = out.join("\n");

if (process.argv.includes("--check")) {
  const cur = existsSync("docs/taxonomy.md") ? readFileSync("docs/taxonomy.md", "utf8") : "";
  if (cur !== md) { console.error("docs/taxonomy.md is out of date. Run: bun run taxonomy"); process.exit(1); }
  console.log(`✓ taxonomy: ${placed.size} terms, each placed once · docs/taxonomy.md is up to date`);
} else {
  writeFileSync("docs/taxonomy.md", md);
  mkdirSync("dist", { recursive: true });
  writeFileSync("dist/taxonomy.json", JSON.stringify({ terms: placed.size, depth: deepest, branches: trees }, null, 1) + "\n");
  // Plain SKOS, so any taxonomy tool can read it without knowing this ontology's own properties.
  const scheme = nn(WFM + "taxonomy"), S = (l: string) => nn(SKOS + l);
  const w = new Writer({ prefixes: { wfm: WFM, skos: SKOS } });
  w.addQuad(quad(scheme, nn(RDF_TYPE), S("ConceptScheme")));
  w.addQuad(quad(scheme, S("prefLabel"), literal("WFM Ontology taxonomy", "en")));
  const emit = (n: Node, parent: ReturnType<typeof nn>) => {
    const c = nn(WFM + n.id);
    w.addQuad(quad(c, nn(RDF_TYPE), S("Concept"))); w.addQuad(quad(c, S("inScheme"), scheme));
    w.addQuad(quad(c, S("prefLabel"), literal(n.label, "en")));
    for (const a of m.values(c.value, SKOS + "altLabel").sort()) w.addQuad(quad(c, S("altLabel"), literal(a, "en")));
    const d = m.values(c.value, SKOS + "definition")[0]; if (d) w.addQuad(quad(c, S("definition"), literal(d, "en")));
    w.addQuad(quad(c, S("broader"), parent)); w.addQuad(quad(parent, S("narrower"), c));
    for (const k of n.children) emit(k, c);
  };
  for (const t of trees) {
    const top = nn(`${WFM}taxonomy/${t.key}`);
    w.addQuad(quad(top, nn(RDF_TYPE), S("Concept"))); w.addQuad(quad(top, S("inScheme"), scheme));
    w.addQuad(quad(top, S("prefLabel"), literal(t.title, "en"))); w.addQuad(quad(top, S("scopeNote"), literal(t.note, "en")));
    w.addQuad(quad(top, S("topConceptOf"), scheme)); w.addQuad(quad(scheme, S("hasTopConcept"), top));
    for (const n of t.children) emit(n, top);
  }
  w.end((_e, ttl) => writeFileSync("dist/taxonomy.ttl", ttl));
  console.log(`✓ docs/taxonomy.md · dist/taxonomy.ttl · dist/taxonomy.json (${placed.size} terms, ${trees.length} branches, ${deepest} levels)`);
}
