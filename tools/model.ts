// Loads every Turtle file in ontology/ and exposes the time tree and the measure variants.
import { Parser, Store } from "n3";
import { readdirSync, readFileSync } from "node:fs";

export const WFM = "https://wfmlabs.org/ontology/";
export const SKOS = "http://www.w3.org/2004/02/skos/core#";
export const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";
export const short = (iri: string) => iri.replace(WFM, "wfm:");
export const iri = (id: string) => (id.startsWith("http") ? id : WFM + id.replace(/^wfm:/, ""));

export function load(dir = "ontology") {
  const store = new Store();
  for (const f of readdirSync(dir).filter(f => f.endsWith(".ttl")).sort())
    store.addQuads(new Parser({ baseIRI: WFM }).parse(readFileSync(`${dir}/${f}`, "utf8")));

  const problems: string[] = [];
  const fail = (s: string, msg: string) => problems.push(`${short(s)}: ${msg}`);
  const values = (s: string, p: string) => store.getObjects(s, p, null).map(o => o.value);
  // References must be IRIs. A literal that merely spells an IRI is reported, not accepted.
  const refs = (s: string, p: string) => store.getObjects(s, p, null).filter(o => {
    if (o.termType === "NamedNode") return true;
    fail(s, `${short(p)} must point to a term, not the text "${o.value}"`);
    return false;
  }).map(o => o.value);
  const ofType = (t: string) => store.getSubjects(RDF_TYPE, WFM + t, null).map(s => s.value).sort();
  const label = (s: string) => values(s, SKOS + "prefLabel")[0] ?? short(s);

  const components = ofType("TimeComponent");
  const isComponent = new Set(components);
  const parent = new Map<string, string>();
  for (const c of components) {
    const p = refs(c, WFM + "partOf");
    if (p.length > 1) fail(c, "is part of more than one component; the partition requires one parent");
    if (p.length === 1) { if (isComponent.has(p[0])) parent.set(c, p[0]); else fail(c, `is part of ${short(p[0])}, which is not a time component`); }
  }
  const children = new Map<string, string[]>();
  for (const [c, p] of parent) children.set(p, [...(children.get(p) ?? []), c]);

  // Ancestors of a component, nearest first. Stops at a cycle, so every walk terminates.
  const ancestors = (c: string): { path: string[]; cyclic: boolean } => {
    const path: string[] = [], seen = new Set([c]);
    for (let n = parent.get(c); n; n = parent.get(n)) { if (seen.has(n)) return { path, cyclic: true }; seen.add(n); path.push(n); }
    return { path, cyclic: false };
  };
  const within = (c: string, top: string) => c === top || ancestors(c).path.includes(top);
  // The leaf components under a component. Guarded against cycles.
  const leaves = (c: string, seen = new Set<string>()): string[] => {
    if (seen.has(c)) return []; seen.add(c);
    const kids = children.get(c);
    return kids ? kids.flatMap(k => leaves(k, seen)) : [c];
  };
  // A quantity is the included components less the excluded ones, as a set of leaves.
  const quantity = (inc: string[], exc: string[]) => {
    const out = new Set(inc.flatMap(c => leaves(c)));
    for (const l of exc.flatMap(c => leaves(c))) out.delete(l);
    return out;
  };

  return { store, problems, fail, values, refs, ofType, label, components, isComponent, parent, children, ancestors, within, leaves, quantity };
}
export type Model = ReturnType<typeof load>;

// The two sides of a variant, resolved to leaf time components.
export function sides(m: Model, v: string) {
  const g = (p: string) => m.refs(v, WFM + p);
  const num = { inc: g("numeratorIncludes"), exc: g("numeratorExcludes") };
  const den = { inc: g("denominatorIncludes"), exc: g("denominatorExcludes") };
  return { num, den, count: g("denominatorCount"), numLeaves: m.quantity(num.inc, num.exc), denLeaves: m.quantity(den.inc, den.exc) };
}
