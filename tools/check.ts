// Checks every file in ontology/ against the project's rules. Exits 1 on any failure.
// Usage: bun tools/check.ts
import { Parser, Store } from "n3";
import { readdirSync, readFileSync } from "node:fs";

const WFM = "https://wfmlabs.org/ontology/";
const SKOS = "http://www.w3.org/2004/02/skos/core#";
const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";
const ID = /^WFM-\d{4}$/;

const store = new Store();
for (const f of readdirSync("ontology").filter(f => f.endsWith(".ttl")).sort())
  store.addQuads(new Parser({ baseIRI: WFM }).parse(readFileSync(`ontology/${f}`, "utf8")));

const errors: string[] = [];
const short = (iri: string) => iri.replace(WFM, "wfm:");
const values = (s: string, p: string) => store.getObjects(s, p, null).map(o => o.value);
const fail = (s: string, msg: string) => errors.push(`${short(s)}: ${msg}`);
// References must be IRIs. A literal that merely spells an IRI is reported, not accepted.
const refs = (s: string, p: string) => store.getObjects(s, p, null).filter(o => {
  if (o.termType === "NamedNode") return true;
  fail(s, `${short(p)} must point to a term, not the text "${o.value}"`);
  return false;
}).map(o => o.value);

const components = store.getSubjects(RDF_TYPE, WFM + "TimeComponent", null).map(s => s.value).sort();
const set = new Set(components);

// Identifiers, labels, definitions, status.
const labelOwner = new Map<string, string>();
for (const c of components) {
  if (!ID.test(c.replace(WFM, ""))) fail(c, "identifier is not of the form WFM-nnnn");
  const pref = values(c, SKOS + "prefLabel");
  if (pref.length !== 1) fail(c, `has ${pref.length} preferred labels; exactly one is required`);
  if (values(c, SKOS + "definition").length !== 1) fail(c, "needs exactly one definition");
  if (!["draft", "stable", "deprecated"].includes(values(c, WFM + "status")[0] ?? "")) fail(c, "status must be draft, stable or deprecated");
  for (const l of [...pref, ...values(c, SKOS + "altLabel")]) {
    const key = l.trim().toLowerCase();
    const other = labelOwner.get(key);
    if (other && other !== c) fail(c, `label "${l}" is also used by ${short(other)}; one name must not point to two components`);
    labelOwner.set(key, c);
  }
}

// Structure: one root, every parent exists, no cycles.
const parent = new Map<string, string>();
for (const c of components) {
  const p = refs(c, WFM + "partOf");
  if (p.length > 1) fail(c, "is part of more than one component; the partition requires one parent");
  if (p.length === 1) { if (set.has(p[0])) parent.set(c, p[0]); else fail(c, `is part of ${short(p[0])}, which is not a time component`); }
}
const roots = components.filter(c => !parent.has(c));
if (roots.length !== 1) errors.push(`expected one root component, found ${roots.length}: ${roots.map(short).join(", ")}`);
// Ancestors of a component, nearest first. Stops at a cycle, so every later walk terminates.
const ancestors = (c: string): { path: string[]; cyclic: boolean } => {
  const path: string[] = [], seen = new Set([c]);
  for (let n = parent.get(c); n; n = parent.get(n)) { if (seen.has(n)) return { path, cyclic: true }; seen.add(n); path.push(n); }
  return { path, cyclic: false };
};
for (const c of components) if (ancestors(c).cyclic) fail(c, "is in a part-of cycle");

// Partition: a component with parts has at least two, or it is not a split.
const children = new Map<string, string[]>();
for (const [c, p] of parent) children.set(p, [...(children.get(p) ?? []), c]);
for (const [p, kids] of children) if (kids.length === 1) fail(p, `has a single part (${short(kids[0])}); a partition needs at least two`);

// Tiers: 1 to 6, each used once, and each tier nested inside the one before.
const tierOf = new Map<number, string>();
for (const c of components) for (const t of values(c, WFM + "tier")) {
  const n = Number(t);
  if (!Number.isInteger(n) || n < 1 || n > 6) fail(c, `tier ${t} is not between 1 and 6`);
  else if (tierOf.has(n)) fail(c, `tier ${n} is already held by ${short(tierOf.get(n)!)}`);
  else tierOf.set(n, c);
}
for (let n = 1; n <= 6; n++) if (!tierOf.has(n)) errors.push(`no component holds tier ${n}`);
for (let n = 2; n <= 6; n++) {
  const c = tierOf.get(n), up = tierOf.get(n - 1);
  if (!c || !up) continue;
  if (!ancestors(c).path.includes(up)) fail(c, `tier ${n} is not inside tier ${n - 1} (${short(up)})`);
}

// Shrinkage on a paid basis is everything outside productive time (tier 5).
// Every leaf out there must say whether it is planned or unplanned; nothing inside productive time may.
const productive = tierOf.get(5);
const inside = (c: string) => c === productive || (!!productive && ancestors(c).path.includes(productive));
for (const c of components) {
  const leaf = !children.has(c), cls = refs(c, WFM + "planningClass");
  if (cls.some(v => ![WFM + "Planned", WFM + "Unplanned"].includes(v))) fail(c, "planning class must be wfm:Planned or wfm:Unplanned");
  if (leaf && !inside(c) && cls.length !== 1) fail(c, "is a leaf outside productive time and needs exactly one planning class");
  if (inside(c) && cls.length) fail(c, "is inside productive time and must not carry a planning class");
}

const leaves = components.filter(c => !children.has(c)).length;
if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`✓ ${store.size} statements · ${components.length} time components · ${leaves} leaves · ${labelOwner.size} distinct labels · 0 problems`);
