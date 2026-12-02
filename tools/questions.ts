// Runs the competency questions in docs/competency-questions.md against the ontology.
// Each question is answered from the data for a concrete case and the answer is checked.
// Usage: bun tools/questions.ts     exits 1 if an answerable question fails or a question has no entry
import { readFileSync } from "node:fs";
import { load, sides, short, WFM, SKOS } from "./model";

const m = load();
const W = (n: string) => WFM + "WFM-" + n;
const variants = m.ofType("MeasureVariant"), measures = m.ofType("Measure"), defs = m.ofType("PublishedDefinition");
const allTerms = [...m.quantities, ...measures, ...variants, ...m.ofType("Parameter"), ...m.ofType("Channel"), ...m.ofType("EntityType"), ...m.ofType("Relationship")];
const SCHEMA = "https://schema.org/", rels = m.ofType("Relationship"), things = m.ofType("EntityType");
const from = (r: string) => m.refs(r, SCHEMA + "domainIncludes"), to = (r: string) => m.refs(r, SCHEMA + "rangeIncludes");
// Shortest chain of relationships joining two kinds of thing, followed in either direction.
const path = (a: string, b: string): string[] | null => {
  const seen = new Set([a]); let frontier: [string, string[]][] = [[a, []]];
  while (frontier.length) { const next: [string, string[]][] = [];
    for (const [n, p] of frontier) { if (n === b) return p;
      for (const r of rels) for (const [x, y] of [[from(r), to(r)], [to(r), from(r)]]) if (x.includes(n)) for (const t of y) if (!seen.has(t)) { seen.add(t); next.push([t, [...p, r]]); } }
    frontier = next; }
  return null; };
const labels = (t: string) => [...m.values(t, SKOS + "prefLabel"), ...m.values(t, SKOS + "altLabel")].map(l => l.toLowerCase());
const byName = (name: string) => allTerms.filter(t => labels(t).includes(name.toLowerCase()));
const variantsOf = (me: string) => variants.filter(v => m.refs(v, WFM + "variantOf").includes(me));
const has = (set: Set<string>, id: string) => m.leaves(W(id)).every(l => set.has(l));
const under = (c: string, top: string) => m.within(c, top);
const leavesOf = (id: string) => new Set(m.leaves(W(id)));
const eq = (a: Set<string>, b: Set<string>) => a.size === b.size && [...a].every(x => b.has(x));
// Which variants compute a given numerator over a given denominator?
const identify = (num: Set<string>, den: Set<string>) => variants.filter(v => { const s = sides(m, v); return !s.formula.length && eq(s.numLeaves, num) && eq(s.denLeaves, den); });
const differ = (a: string, b: string) => { const A = sides(m, a), B = sides(m, b);
  return { num: [...A.numLeaves].filter(x => !B.numLeaves.has(x)).concat([...B.numLeaves].filter(x => !A.numLeaves.has(x))), den: [...A.denLeaves].filter(x => !B.denLeaves.has(x)).concat([...B.denLeaves].filter(x => !A.denLeaves.has(x))) }; };
const ok = (cond: boolean, msg: string) => { if (!cond) throw new Error(msg); };

type Q = { status: "answered" | "partial" | "open"; why?: string; test?: () => string };
const Q: Record<number, Q> = {
  1: { status: "answered", test: () => { const t = W("0031"); ok(m.label(t) === "After-contact work" && labels(t).includes("wrap-up"), "labels of WFM-0031"); return `${m.label(t)}; also ${m.values(t, SKOS + "altLabel").length} other names`; } },
  2: { status: "answered", test: () => { const me = byName("utilization"); ok(me.length === 1, "utilization should name one measure"); const n = variantsOf(me[0]).length; ok(n === 8, `expected 8 utilization variants, found ${n}`); return `one measure, ${n} variants`; } },
  3: { status: "answered", test: () => { const a = byName("wrap-up"), b = byName("after-call work"), c = byName("after-contact work"); ok(a.length === 1 && a[0] === b[0] && b[0] === c[0], "three names, one term"); return `all three name ${short(a[0])}`; } },
  4: { status: "answered", test: () => { const k = m.children.get(W("0008")) ?? []; ok(k.length === 3, "parts of scheduled-not-logged time"); return k.map(m.label).join(", "); } },
  5: { status: "answered", test: () => { const dep = allTerms.filter(t => m.values(t, WFM + "status")[0] === "deprecated"); ok(dep.every(t => m.refs(t, WFM + "replacedBy").length === 1), "every deprecated term names a replacement"); return `${dep.length} deprecated terms; each must name a replacement`; } },
  6: { status: "answered", test: () => { const l = m.leaves(W("0001")); ok(l.length === 24 && new Set(l).size === 24 && m.components.every(c => m.within(c, W("0001"))), "paid time splits into 24 distinct leaves and nothing lies outside it"); return "24 leaves, each counted once"; } },
  7: { status: "answered", test: () => { const s = sides(m, W("0046")).numLeaves; ok(s.has(W("0016")) && !s.has(W("0029")), "break is shrinkage on paid time; talk time is not"); return `${s.size} leaf components count as shrinkage on paid time`; } },
  8: { status: "answered", test: () => { const cls = (id: string) => m.refs(W(id), WFM + "planningClass")[0]?.replace(WFM, ""); ok(cls("0016") === "Planned" && cls("0010") === "Unplanned", "break planned, late start unplanned"); const n = m.components.filter(c => m.refs(c, WFM + "planningClass").length).length; return `${n} leaves classified`; } },
  9: { status: "answered", test: () => { ok(under(W("0016"), W("0007")) && !under(W("0003"), W("0007")), "break is inside scheduled time; paid leave is outside"); return "decided by whether the component lies inside scheduled time"; } },
  10: { status: "answered", test: () => { const a = sides(m, W("0046")).numLeaves.has(W("0019")), b = sides(m, W("0049")).numLeaves.has(W("0019")); ok(a && !b, "coaching is shrinkage in WFM-0046 and not in WFM-0049"); return "it depends on the variant: shrinkage in one, not in the other"; } },
  11: { status: "answered", test: () => { const d1 = [...leavesOf("0007")].filter(x => !leavesOf("0012").has(x)), d2 = [...leavesOf("0012")].filter(x => !leavesOf("0025").has(x)); ok(d1.length === 3 && d2.length === 10, `scheduled less logged-in is 3 leaves (${d1.length}); logged-in less productive is 10 (${d2.length})`); return "scheduled − logged-in = 3 leaves; logged-in − productive = 10 leaves"; } },
  12: { status: "answered", test: () => { const v = variantsOf(W("0050")); ok(v.length === 4 && has(sides(m, W("0051")).numLeaves, "0030"), "four handle-time variants; voice includes hold"); const ch = v.map(x => m.refs(x, WFM + "channel")[0]); ok(new Set(ch).size === 3 && ch.every(Boolean) && ch.filter(c => c === W("0100")).length === 2 && m.channelOf(W("0030")) === W("0099"), "each handle-time variant states a channel, chat has two (work time and session length), and hold time is voice time"); return v.map(x => [...sides(m, x).numLeaves].map(m.label).join(" + ")).join(" | "); } },
  13: { status: "answered", test: () => { const v = variantsOf(W("0035")); ok(v.length === 4, "four occupancy variants"); const d = differ(W("0036"), W("0092")); ok(d.num.length === 0 && d.den.length === 10, "the two main occupancies differ only in the denominator"); return `${v.length} variants; over productive and over logged-in time differ by ${d.den.length} denominator leaves`; } },
  14: { status: "answered", test: () => { ok(sides(m, W("0036")).numLeaves.has(W("0030")) && !sides(m, W("0037")).numLeaves.has(W("0030")), "hold is in WFM-0036 and not in WFM-0037"); return "WFM-0036 yes, WFM-0037 no"; } },
  15: { status: "answered", test: () => { const dens = variantsOf(W("0038")).map(v => m.refs(v, WFM + "denominatorIncludes").map(m.label).join("+")); ok(new Set(dens).size === 2, "utilization uses two denominators"); return [...new Set(dens)].join("; ") + " (some less exclusions)"; } },
  16: { status: "answered", test: () => { const s = sides(m, W("0051")).numLeaves; ok(s.has(W("0030")) && s.has(W("0031")), "voice handle time includes hold and after-contact work"); return "WFM-0051 includes both"; } },
  17: { status: "answered", test: () => { const d = (id: string) => m.label(m.refs(W(id), WFM + "denominatorIncludes")[0]); ok(d("0046") === "Paid time" && d("0047") === "Scheduled time" && d("0048") === "Logged-in time", "three shrinkage bases"); return "paid, scheduled and logged-in, one variant each"; } },
  18: { status: "answered", test: () => {
    const picks = measures.map(me => [me, variantsOf(me).filter(v => m.isTrue(v, WFM + "recommended"))] as const);
    for (const [me, vs] of picks) {
      ok(vs.length <= 1, `${short(me)} has more than one recommended variant`);
      for (const v of vs) ok(m.values(v, WFM + "recommendedReason").length === 1 && m.refs(v, WFM + "recommendedBasis").length >= 1, `${short(v)} is recommended without a reason and linked guidance`);
      if (!vs.length) ok(m.values(me, SKOS + "scopeNote").some(n => n.includes("No variant is recommended")), `${short(me)} has no recommended variant and does not say why`);
    }
    ok(picks.find(([me]) => me === W("0064"))![1][0] === W("0067"), "service level should recommend WFM-0067");
    const n = picks.filter(([, vs]) => vs.length).length;
    return `${n} of ${measures.length} measures have a recommended variant, each with a reason and linked guidance; the other ${measures.length - n} say why they have none`; } },
  19: { status: "answered", test: () => { const r = variants.filter(v => { const s = sides(m, v); return s.numLeaves.has(W("0030")) || s.denLeaves.has(W("0030")); }); ok(r.includes(W("0036")) && !r.includes(W("0037")), "hold time is read by WFM-0036 and not WFM-0037"); return `${r.length} variants read hold time`; } },
  20: { status: "answered", test: () => { const d = (id: string) => short(m.direction(W(id)) ?? ""), u = (id: string) => short(m.refs(W(id), WFM + "unit")[0] ?? ""); ok(variants.every(v => m.refs(v, WFM + "unit").length === 1 && m.direction(v)), "every variant has a unit and a direction"); const bare = measures.filter(me => !m.refs(me, WFM + "directionBasis").length); ok(!bare.length, `no published basis for the direction of ${bare.map(short).join(", ")}`); ok(u("0051") === "wfm:TimePerContact" && d("0051") === "wfm:NoPreferredDirection" && d("0036") === "wfm:BestInRange" && d("0065") === "wfm:BestInRange" && d("0081") === "wfm:HigherIsBetter" && d("0083") === "wfm:LowerIsBetter" && d("0088") === "wfm:BestNearZero", "handle time, occupancy, absolute error and bias"); return `${variants.length} variants each have a unit and a direction; every measure links the guidance its direction rests on`; } },
  21: { status: "answered", test: () => { const st = variants.filter(v => !sides(m, v).formula.length); ok(st.every(v => m.refs(v, WFM + "rollUp").length === 1), "every structured variant has a roll-up rule"); return `${st.length} structured variants, each with a roll-up rule`; } },
  22: { status: "partial", why: "The counting rule is modelled, but few variants state one because few sources do.", test: () => `${variants.filter(v => m.refs(v, WFM + "countingRule").length).length} of ${variants.length} variants state a counting rule` },
  23: { status: "open", why: "Adherence is held as a text formula and the time unit is not fixed." },
  24: { status: "partial", why: "They are separate measures with separate definitions, but their formulas are text, so the difference cannot be computed.", test: () => { ok(W("0077") !== W("0079") && variantsOf(W("0077")).length === 2 && variantsOf(W("0079")).length === 3, "two measures"); return "two measures, 2 and 3 variants"; } },
  25: { status: "answered", test: () => { const den = (id: string) => sides(m, W(id)).denLeaves; ok(den("0065").has(W("0061")) && !den("0066").has(W("0061")) && !den("0095").has(W("0059")) && sides(m, W("0095")).params.has(W("0063")), "abandons in the denominator of WFM-0065, not WFM-0066; WFM-0095 leaves out short abandons and depends on that threshold"); return "decided per variant, with the short-abandon threshold as a parameter where used"; } },
  26: { status: "answered", test: () => { const d = differ(W("0039"), W("0042")); ok(d.num.length === 0 && d.den.length === 6, "financial and operational utilization differ by six denominator leaves"); return "for variants stated as quantities; formula variants compare as text only"; } },
  27: { status: "answered", test: () => { const mapped = defs.filter(d => ["matchesExactly", "matchesClosely", "candidate"].some(p => m.refs(d, WFM + p).length)); ok(mapped.length > 0, "mapped definitions exist"); return `${mapped.length} published definitions map to one or more variants`; } },
  28: { status: "answered", test: () => { const un = defs.filter(d => m.isTrue(d, WFM + "unmatched")); ok(un.every(d => m.values(d, SKOS + "note").length > 0), "each unmatched definition says what it computes"); return `${un.length} published definitions match no variant`; } },
  29: { status: "answered", test: () => { const hit = identify(leavesOf("0027"), leavesOf("0012")); ok(hit.length === 1 && hit[0] === W("0092"), "in-work over logged-in time is WFM-0092"); const amb = identify(sides(m, W("0076")).numLeaves, sides(m, W("0076")).denLeaves); return `in-work over logged-in time is ${short(hit[0])}; ${amb.length} match for attrition's first form`; } },
  31: { status: "answered", test: () => { ok(things.length === 17 && things.every(t => rels.some(r => from(r).includes(t) || to(r).includes(t)) || m.counts.some(c => m.countsWhat(c) === t)), "seventeen kinds of thing, none standing alone"); return `${things.length} kinds of thing, ${rels.length} relationships`; } },
  32: { status: "answered", test: () => { const p = path(W("0104"), W("0108")); ok(!!p && p.length === 2 && p.includes(W("0120")) && p.includes(W("0121")), "an agent reaches a queue through a skill"); return p!.map(m.label).join(", then "); } },
  33: { status: "answered", test: () => { const act = rels.filter(r => from(r).includes(W("0111")) && to(r).includes(WFM + "TimeComponent")), st = rels.filter(r => from(r).includes(W("0112")) && to(r).includes(WFM + "TimeComponent")); ok(act.length === 1 && st.length === 1, "a scheduled activity and an agent state each map to a time component by one relationship"); return `scheduled activity ${m.label(act[0])} a time component; agent state ${m.label(st[0])} one`; } },
  34: { status: "answered", test: () => { ok(m.countsWhat(W("0034")) === W("0109") && m.countsWhat(W("0059")) === W("0109"), "handled contacts and short abandons both count contacts"); const n = m.counts.filter(c => m.countsWhat(c)).length; return `${n} of ${m.counts.length} counts say what they count; the workforce counts do not yet`; } },
  35: { status: "answered", test: () => { const f = rels.filter(r => from(r).includes(W("0116"))).flatMap(to).map(m.label).sort(); ok(f.join() === "Interval,Queue", "a forecast is made for a queue and covers intervals"); const sr = path(W("0117"), W("0116")); ok(!!sr && sr.length === 1, "a staffing requirement is worked out from a forecast"); return "a forecast is for a queue and an interval; a staffing requirement is worked out from it"; } },
  36: { status: "open", why: "Which things a measure can be reported by is not modelled; the roll-up rule says how to combine, not what may be combined." },
  30: { status: "answered", test: () => { const r = Bun.spawnSync(["bun", "tools/check.ts"]); ok(r.exitCode === 0, "bun tools/check.ts reports problems"); return "the full structural check passes"; } },
};

const text = readFileSync("docs/competency-questions.md", "utf8");
const asked = [...text.matchAll(/^(\d+)\. (.+)$/gm)].map(x => [Number(x[1]), x[2]] as const);
let failed = 0; const tally = { answered: 0, partial: 0, open: 0 };
for (const [n, q] of asked) {
  const e = Q[n];
  if (!e) { console.log(`✗ ${n}. no entry for: ${q}`); failed++; continue; }
  let out = "";
  try { out = e.test ? e.test() : ""; } catch (err: any) { console.log(`✗ ${n}. FAILED: ${err.message}`); failed++; continue; }
  tally[e.status]++;
  const mark = e.status === "answered" ? "✓" : e.status === "partial" ? "◐" : "○";
  console.log(`${mark} ${String(n).padStart(2)}. ${q}\n      ${[e.why, out].filter(Boolean).join(" ")}`);
}
for (const n of Object.keys(Q).map(Number)) if (!asked.some(a => a[0] === n)) { console.log(`✗ entry ${n} has no question in the document`); failed++; }
console.log(`\n${tally.answered} answered · ${tally.partial} partly · ${tally.open} not yet · ${failed} failed`);
if (failed) process.exit(1);
