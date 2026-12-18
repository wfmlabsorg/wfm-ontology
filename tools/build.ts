// Builds the readable term index and the distribution files from ontology/.
// Usage: bun tools/build.ts          writes docs/terms.md, dist/wfm-ontology.ttl, dist/wfm-ontology.jsonld
//        bun tools/build.ts --check  exits 1 if docs/terms.md is out of date
import { Writer } from "n3";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { load, sides, short, WFM, SKOS } from "./model";

const m = load();
const id = (s: string) => s.replace(WFM, "");
const one = (s: string, p: string) => m.values(s, p)[0] ?? "";
const alt = (s: string) => m.values(s, SKOS + "altLabel").sort();
const link = (s: string) => `[${m.label(s)}](#${id(s).toLowerCase()})`;
const head = (s: string, level = "###") => `${level} <a id="${id(s).toLowerCase()}"></a><a id="${id(s)}"></a>${m.label(s)} \`${id(s)}\``;
const body = (s: string) => {
  const l = [one(s, SKOS + "definition")];
  if (alt(s).length) l.push(`Also called: ${alt(s).join(", ")}.`);
  for (const n of m.values(s, SKOS + "scopeNote")) l.push(`Note: ${n}`);
  return l;
};
const defs = m.ofType("PublishedDefinition");
const backing = (v: string) => {
  const n = (p: string) => defs.filter(d => m.refs(d, WFM + p).includes(v)).length;
  const e = n("matchesExactly"), c = n("matchesClosely"), k = n("candidate");
  return e + c + k ? `Published definitions: ${e} exact, ${c} close, ${k} possible.` : "Published definitions: none recorded.";
};

const out: string[] = ["# Terms", "", "Generated from `ontology/` by `bun tools/build.ts`. Do not edit by hand.", "",
  "Every term is draft until the first release. Identifiers are permanent once released.", ""];

const tree = (title: string, kind: "time" | "count" | "duration") => {
  out.push(`## ${title}`, "");
  const roots = m.quantities.filter(q => m.kind(q) === kind && !m.parent.has(q));
  const order: string[] = [];
  const walk = (q: string, depth: number) => {
    order.push(q);
    const plan = m.refs(q, WFM + "planningClass").map(short).join("").replace("wfm:", "").toLowerCase();
    out.push(`${"  ".repeat(depth)}- ${link(q)} \`${id(q)}\`${plan ? ` (${plan})` : ""}`);
    for (const k of (m.children.get(q) ?? []).sort()) walk(k, depth + 1);
  };
  for (const r of roots.sort()) walk(r, 0);
  out.push("");
  for (const q of order) {
    out.push(head(q), "", ...body(q));
    const p = m.parent.get(q); if (p) out.push(`Part of: ${link(p)}.`);
    const cw = kind === "count" ? m.countsWhat(q) : undefined; if (cw) out.push(`Counts: ${link(cw)}.`);
    const over = m.refs(q, WFM + "totalOver"); if (over.length) out.push(`A total over: ${link(over[0])}.`);
    const tb = m.refs(q, WFM + "timeBasis"); if (tb.length) out.push(`Time basis: ${m.label(tb[0]).toLowerCase()}.`);
    const qc = m.refs(q, WFM + "channel"); if (qc.length) out.push(`Channel: ${link(qc[0])}.`);
    const dep = m.refs(q, WFM + "dependsOn"); if (dep.length) out.push(`Depends on: ${dep.map(link).join(", ")}.`);
    out.push("");
  }
};
tree("Time components", "time");
tree("Counts", "count");
tree("Duration totals", "duration");

const SCHEMA = "https://schema.org/";
const rels = m.ofType("Relationship"), ends = (r: string, p: string) => m.refs(r, SCHEMA + p);
const cls = (t: string) => (t.startsWith(WFM + "WFM-") ? link(t) : t === WFM + "Channel" ? "a channel" : "a time component");
out.push("## Things", "");
for (const t of m.ofType("EntityType")) {
  out.push(head(t), "", ...body(t));
  // Kinds of thing nested with rdfs:subClassOf: the narrower kind takes part in every relationship of the broader one.
  const up = m.refs(t, "http://www.w3.org/2000/01/rdf-schema#subClassOf"), down = m.ofType("EntityType").filter(s => m.refs(s, "http://www.w3.org/2000/01/rdf-schema#subClassOf").includes(t));
  if (up.length) out.push(`A kind of: ${link(up[0])}, so it takes part in every relationship of ${m.label(up[0]).toLowerCase()}.`);
  if (down.length) out.push(`Kinds: ${down.map(link).join(", ")}.`);
  for (const r of rels.filter(r => ends(r, "domainIncludes").includes(t))) out.push(`${m.label(t)} ${m.label(r)}: ${ends(r, "rangeIncludes").map(cls).join(" or ")} \`${id(r)}\`.`);
  const into = rels.filter(r => ends(r, "rangeIncludes").includes(t));
  if (into.length) out.push(`Linked from: ${into.map(r => `${ends(r, "domainIncludes").map(link).join(" or ")} (${link(r)})`).join("; ")}.`);
  out.push("");
}
out.push("## Relationships", "");
for (const r of rels) out.push(head(r), "", ...body(r), `From: ${ends(r, "domainIncludes").map(cls).join(" or ")}.`, `To: ${ends(r, "rangeIncludes").map(cls).join(" or ")}.`, "");

out.push("## Channels", "");
for (const c of m.ofType("Channel")) {
  out.push(head(c), "", ...body(c));
  const b = m.refs(c, SKOS + "broader"); if (b.length) out.push(`A kind of: ${link(b[0])}.`);
  out.push("");
}

out.push("## Parameters", "");
for (const p of m.ofType("Parameter")) out.push(head(p), "", ...body(p), "");

out.push("## Measures", "");
const list = (inc: string[], exc: string[]) => inc.map(link).join(" + ") + (exc.length ? " less " + exc.map(link).join(", ") : "");
for (const me of m.ofType("Measure")) {
  out.push(head(me), "", ...body(me), `Direction: ${m.label(m.direction(me)!).toLowerCase()}. Basis: ${m.sources(me, WFM + "directionBasis").map((u, i) => `[${i + 1}](${u})`).join(", ")}.`, "");
  for (const v of m.ofType("MeasureVariant").filter(v => m.refs(v, WFM + "variantOf").includes(me))) {
    const s = sides(m, v);
    const rec = m.isTrue(v, WFM + "recommended");
    out.push(head(v, "####") + (rec ? " (recommended)" : ""), "", ...body(v));
    if (rec) out.push(`Recommended because: ${m.values(v, WFM + "recommendedReason")[0]} Basis: ${m.sources(v, WFM + "recommendedBasis").map((u, i) => `[${i + 1}](${u})`).join(", ")}.`);
    if (s.formula.length) out.push(`Formula: ${s.formula[0]}.`);
    else out.push(`Numerator: ${list(s.num.inc, s.num.exc)}.`, `Denominator: ${list(s.den.inc, s.den.exc)}.`);
    const ch = m.refs(v, WFM + "channel"), own = m.refs(v, WFM + "direction");
    if (ch.length) out.push(`Channel: ${link(ch[0])}.`);
    out.push(`Unit: ${m.label(m.refs(v, WFM + "unit")[0]).toLowerCase()}.`);
    const lo = one(v, WFM + "minValue"), hi = one(v, WFM + "maxValue");
    if (lo || hi) out.push(`Range: ${lo && hi ? `from ${lo} to ${hi}` : lo ? `at least ${lo}, no upper limit` : `at most ${hi}, no lower limit`}.`);
    const ownBasis = m.store.getObjects(v, WFM + "directionBasis", null).filter(o => o.termType === "NamedNode").map((o, i) => `[${i + 1}](${o.value})`);
    if (own.length) out.push(`Direction: ${m.label(own[0]).toLowerCase()}.${ownBasis.length ? ` Basis: ${ownBasis.join(", ")}.` : ""}`);
    const roll = m.refs(v, WFM + "rollUp"), cr = m.refs(v, WFM + "countingRule");
    if (roll.length) out.push(`Roll-up: ${m.label(roll[0])}.`);
    if (cr.length) out.push(`Counting rule: ${m.label(cr[0])}.`);
    if (s.params.size) out.push(`Depends on: ${[...s.params].map(link).join(", ")}.`);
    out.push(backing(v), "");
  }
}
// One statement per line, so each reads as its own paragraph on GitHub.
const md = out.map(l => (l && !l.startsWith("#") && !l.startsWith("-") && !l.startsWith("  ") ? l + "  " : l)).join("\n").replace(/[ ]+\n\n/g, "\n\n") + "\n";

if (process.argv.includes("--check")) {
  const cur = existsSync("docs/terms.md") ? readFileSync("docs/terms.md", "utf8") : "";
  if (cur !== md) { console.error("docs/terms.md is out of date. Run: bun run build"); process.exit(1); }
  console.log("✓ docs/terms.md is up to date");
} else {
  writeFileSync("docs/terms.md", md);
  mkdirSync("dist", { recursive: true });
  const prefixes = { wfm: WFM, skos: SKOS, rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#", rdfs: "http://www.w3.org/2000/01/rdf-schema#", dct: "http://purl.org/dc/terms/", xsd: "http://www.w3.org/2001/XMLSchema#", schema: "https://schema.org/", org: "http://www.w3.org/ns/org#", time: "http://www.w3.org/2006/time#" };
  const w = new Writer({ prefixes });
  w.addQuads(m.store.getQuads(null, null, null, null));
  w.end((_e, ttl) => writeFileSync("dist/wfm-ontology.ttl", ttl));
  // JSON-LD, expanded form: one node per subject.
  const nodes = new Map<string, any>();
  for (const q of m.store.getQuads(null, null, null, null)) {
    const ref = (t: any) => (t.termType === "BlankNode" ? "_:" + t.value : t.value);
    const n = nodes.get(ref(q.subject)) ?? { "@id": ref(q.subject) }; nodes.set(ref(q.subject), n);
    const o: any = q.object.termType !== "Literal" ? { "@id": ref(q.object) }
      : { "@value": q.object.value, ...((q.object as any).language ? { "@language": (q.object as any).language } : (q.object as any).datatype?.value && !(q.object as any).datatype.value.endsWith("#string") ? { "@type": (q.object as any).datatype.value } : {}) };
    if (q.predicate.value.endsWith("#type")) (n["@type"] ??= []).push(q.object.value);
    else (n[q.predicate.value] ??= []).push(o);
  }
  writeFileSync("dist/wfm-ontology.jsonld", JSON.stringify([...nodes.values()], null, 1) + "\n");
  console.log(`✓ docs/terms.md (${md.split("\n").length} lines) · dist/wfm-ontology.ttl · dist/wfm-ontology.jsonld (${nodes.size} nodes)`);
}
