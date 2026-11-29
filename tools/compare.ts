// Says whether two measure variants are comparable and, if not, exactly what differs.
// Usage: bun tools/compare.ts WFM-0036 WFM-0037
//        bun tools/compare.ts --measure WFM-0038     (every pair of that measure's variants)
import { load, sides, short, iri, WFM } from "./model";

const m = load();
const names = (ls: Iterable<string>) => [...ls].map(l => m.label(l)).sort().join(", ") || "nothing";
const diff = (a: Set<string>, b: Set<string>) => [...a].filter(x => !b.has(x));

function compare(a: string, b: string) {
  const A = sides(m, a), B = sides(m, b), out: string[] = [];
  const part = (name: string, x: Set<string>, y: Set<string>) => {
    const onlyA = diff(x, y), onlyB = diff(y, x);
    if (onlyA.length) out.push(`  ${name}: only the first counts ${names(onlyA)}`);
    if (onlyB.length) out.push(`  ${name}: only the second counts ${names(onlyB)}`);
  };
  part("numerator", A.numLeaves, B.numLeaves);
  if (A.count.join() !== B.count.join()) out.push(`  denominator: ${A.count.length ? names(A.count) : "time"} against ${B.count.length ? names(B.count) : "time"}`);
  else part("denominator", A.denLeaves, B.denLeaves);
  for (const [p, what] of [["rollUp", "roll-up rule"], ["countingRule", "counting rule"]] as const) {
    const x = m.refs(a, WFM + p).map(short).join() || "not stated", y = m.refs(b, WFM + p).map(short).join() || "not stated";
    if (x !== y) out.push(`  ${what}: ${x} against ${y}`);
  }
  console.log(`${short(a)}  ${m.label(a)}\n${short(b)}  ${m.label(b)}`);
  const unstated = !m.refs(a, WFM + "countingRule").length && !m.refs(b, WFM + "countingRule").length;
  console.log(out.length ? `Not comparable:\n${out.join("\n")}\n`
    : unstated ? "Same components and roll-up rule. Neither states a counting rule, so comparability is not confirmed.\n"
    : "Comparable: same components and same rules.\n");
}

const args = process.argv.slice(2);
const isVariant = new Set(m.ofType("MeasureVariant")), isMeasure = new Set(m.ofType("Measure"));
const need = (id: string, set: Set<string>, kind: string) => { if (!set.has(iri(id))) { console.error(`${id} is not a ${kind} in the ontology`); process.exit(2); } return iri(id); };
if (args[0] === "--measure" && args[1]) {
  const me = need(args[1], isMeasure, "measure");
  const vs = m.ofType("MeasureVariant").filter(v => m.refs(v, WFM + "variantOf").includes(me));
  for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) compare(vs[i], vs[j]);
} else if (args.length === 2) compare(need(args[0], isVariant, "measure variant"), need(args[1], isVariant, "measure variant"));
else { console.error("Usage: bun tools/compare.ts <id> <id>  |  --measure <id>"); process.exit(2); }
