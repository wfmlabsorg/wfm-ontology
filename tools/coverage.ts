// Shows, for each measure, which published definitions correspond to which variant.
// Usage: bun tools/coverage.ts [WFM-nnnn]
import { load, short, iri, WFM } from "./model";

const m = load();
const only = process.argv[2] ? iri(process.argv[2]) : null;
const defs = m.ofType("PublishedDefinition");
const who = (d: string) => `${m.values(d, WFM + "publisher")[0]} (${short(d).replace("wfm:", "")})`;
const by = (p: string, v: string) => defs.filter(d => m.refs(d, WFM + p).includes(v)).map(who);

for (const me of m.ofType("Measure")) {
  if (only && me !== only) continue;
  const mine = defs.filter(d => m.refs(d, WFM + "defines").includes(me));
  console.log(`${m.label(me)}  [${short(me)}]  ${mine.length} published definition(s)`);
  for (const v of m.ofType("MeasureVariant").filter(v => m.refs(v, WFM + "variantOf").includes(me))) {
    const rec = m.values(v, WFM + "recommended").includes("true") ? "  (recommended)" : "";
    console.log(`  ${short(v)}  ${m.label(v)}${rec}`);
    for (const [p, word] of [["matchesExactly", "exactly"], ["matchesClosely", "closely"], ["candidate", "possibly"]] as const) {
      const l = by(p, v); if (l.length) console.log(`      ${word}: ${l.join("; ")}`);
    }
  }
  const un = mine.filter(d => m.values(d, WFM + "unmatched").includes("true"));
  for (const d of un) {
    const ar = m.refs(d, WFM + "arithmeticOf");
    console.log(`  matches no variant: ${who(d)}${ar.length ? `, which computes ${ar.map(short).join(", ")} (${ar.map(x => m.label(x)).join(", ")})` : ""}`);
  }
  console.log();
}
