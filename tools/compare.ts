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
  const fa = A.formula[0], fb = B.formula[0];
  if (fa || fb) {
    if (fa !== fb) out.push(`  formula: ${fa ?? "a ratio of quantities"}\n       against: ${fb ?? "a ratio of quantities"}`);
  } else {
    part("numerator", A.numLeaves, B.numLeaves);
    part("denominator", A.denLeaves, B.denLeaves);
  }
  const ca = m.refs(a, WFM + "channel")[0], cb = m.refs(b, WFM + "channel")[0];
  if (ca && !cb || cb && !ca) out.push(`  channel: ${ca ? m.label(ca) : "any channel"} against ${cb ? m.label(cb) : "any channel"}`);
  if (ca && cb && ca !== cb) {
    console.log(`${short(a)}  ${m.label(a)}\n${short(b)}  ${m.label(b)}`);
    console.log(`Different channels: ${ca ? m.label(ca) : "any channel"} against ${cb ? m.label(cb) : "any channel"}. These are the same measure on different work, not rival definitions; the figures are not comparable.\n`);
    return;
  }
  const ua = m.refs(a, WFM + "unit").map(short).join(), ub = m.refs(b, WFM + "unit").map(short).join();
  if (ua !== ub) out.push(`  unit: ${ua} against ${ub}`);
  for (const [p, what] of [["rollUp", "roll-up rule"], ["countingRule", "counting rule"]] as const) {
    const x = m.refs(a, WFM + p).map(short).join() || "not stated", y = m.refs(b, WFM + p).map(short).join() || "not stated";
    if (x !== y) out.push(`  ${what}: ${x} against ${y}`);
  }
  console.log(`${short(a)}  ${m.label(a)}\n${short(b)}  ${m.label(b)}`);
  const unstated = !m.refs(a, WFM + "countingRule").length && !m.refs(b, WFM + "countingRule").length;
  console.log(out.length ? `Not comparable:\n${out.join("\n")}`
    : unstated ? "Same arithmetic. Neither states a counting rule, so comparability is not confirmed."
    : "Comparable: same arithmetic and same rules.");
  const params = new Set([...A.params, ...B.params]);
  if (params.size) console.log(`Depends on: ${names(params)}. Figures compare only where these are set the same.`);
  console.log();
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
