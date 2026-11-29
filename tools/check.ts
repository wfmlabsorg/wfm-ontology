// Checks every file in ontology/ against the project's rules. Exits 1 on any failure.
// Usage: bun tools/check.ts
import { load, sides, short, WFM, SKOS } from "./model";

const m = load();
const { fail, values, refs, components, parent, children, ancestors, within } = m;
const ID = /^WFM-\d{4}$/;
const errors = m.problems;

const measures = m.ofType("Measure"), variants = m.ofType("MeasureVariant"), counts = m.ofType("Count");
const terms = [...components, ...measures, ...variants, ...counts];

// Every content term: identifier, one preferred label, one definition, a status, and names that are its own.
const labelOwner = new Map<string, string>();
const typesOf = new Map<string, number>();
for (const t of terms) typesOf.set(t, (typesOf.get(t) ?? 0) + 1);
for (const t of new Set(terms)) {
  if (typesOf.get(t)! > 1) fail(t, "is declared as more than one kind of thing");
  if (!ID.test(t.replace(WFM, ""))) fail(t, "identifier is not of the form WFM-nnnn");
  const pref = values(t, SKOS + "prefLabel");
  if (pref.length !== 1) fail(t, `has ${pref.length} preferred labels; exactly one is required`);
  if (values(t, SKOS + "definition").length !== 1) fail(t, "needs exactly one definition");
  if (!["draft", "stable", "deprecated"].includes(values(t, WFM + "status")[0] ?? "")) fail(t, "status must be draft, stable or deprecated");
  for (const l of [...pref, ...values(t, SKOS + "altLabel")]) {
    const key = l.trim().toLowerCase(), other = labelOwner.get(key);
    if (other && other !== t) fail(t, `label "${l}" is also used by ${short(other)}; one name must not point to two terms`);
    labelOwner.set(key, t);
  }
}

// Time components: one root, no cycles, real splits.
const roots = components.filter(c => !parent.has(c));
if (roots.length !== 1) errors.push(`expected one root component, found ${roots.length}: ${roots.map(short).join(", ")}`);
for (const c of components) if (ancestors(c).cyclic) fail(c, "is in a part-of cycle");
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
  if (c && up && !ancestors(c).path.includes(up)) fail(c, `tier ${n} is not inside tier ${n - 1} (${short(up)})`);
}

// Every leaf outside productive time says whether it is planned or unplanned; nothing inside it may.
const productive = tierOf.get(5);
const inside = (c: string) => !!productive && within(c, productive);
for (const c of components) {
  const leaf = !children.has(c), cls = refs(c, WFM + "planningClass");
  if (cls.some(v => ![WFM + "Planned", WFM + "Unplanned"].includes(v))) fail(c, "planning class must be wfm:Planned or wfm:Unplanned");
  if (leaf && !inside(c) && cls.length !== 1) fail(c, "is a leaf outside productive time and needs exactly one planning class");
  if (inside(c) && cls.length) fail(c, "is inside productive time and must not carry a planning class");
}

// Measure variants.
const isMeasure = new Set(measures), isCount = new Set(counts);
const rollUpRules = new Set(m.ofType("RollUpRule")), countingRules = new Set(m.ofType("CountingRule"));
const recommended = new Map<string, string[]>(), variantCount = new Map<string, number>();
const signature = new Map<string, string>();
for (const v of variants) {
  const of = refs(v, WFM + "variantOf");
  if (of.length !== 1 || !isMeasure.has(of[0])) { fail(v, "must be a variant of exactly one measure"); continue; }
  variantCount.set(of[0], (variantCount.get(of[0]) ?? 0) + 1);
  if (values(v, WFM + "recommended").includes("true")) recommended.set(of[0], [...(recommended.get(of[0]) ?? []), v]);
  const roll = refs(v, WFM + "rollUp"), counting = refs(v, WFM + "countingRule");
  if (roll.length !== 1) fail(v, "needs exactly one roll-up rule");
  if (counting.length > 1) fail(v, "has more than one counting rule");
  for (const r of roll) if (!rollUpRules.has(r)) fail(v, `roll-up rule ${short(r)} is not a roll-up rule`);
  for (const r of counting) if (!countingRules.has(r)) fail(v, `counting rule ${short(r)} is not a counting rule`);
  if (!m.store.getObjects(v, "http://purl.org/dc/terms/source", null).length) fail(v, "needs at least one source");

  const s = sides(m, v);
  const side = (name: string, inc: string[], exc: string[]) => {
    for (const c of [...inc, ...exc]) if (!m.isComponent.has(c)) fail(v, `${name} refers to ${short(c)}, which is not a time component`);
    for (const a of inc) for (const b of inc) if (a !== b && within(a, b)) fail(v, `${name} includes ${short(a)} and ${short(b)}, which overlap`);
    for (const e of exc) if (!inc.some(i => e !== i && within(e, i))) fail(v, `${name} excludes ${short(e)}, which is not inside anything it includes`);
  };
  side("numerator", s.num.inc, s.num.exc);
  side("denominator", s.den.inc, s.den.exc);
  if (!s.numLeaves.size) fail(v, "numerator is empty");
  if (s.count.length && s.den.inc.length) fail(v, "has both a time denominator and a count denominator");
  if (s.count.length > 1 || s.count.some(c => !isCount.has(c))) fail(v, "denominator count must be exactly one count");
  if (!s.count.length) {
    if (!s.denLeaves.size) fail(v, "has no denominator");
    // A share of time cannot exceed one: everything in the numerator must also be in the denominator.
    const outside = [...s.numLeaves].filter(l => !s.denLeaves.has(l));
    if (outside.length) fail(v, `numerator holds time that is not in the denominator: ${outside.map(short).join(", ")}`);
  }
  // Two variants of one measure with the same arithmetic and the same rules are one variant.
  const key = [of[0], [...s.numLeaves].sort().join(" "), s.count.join(" ") || [...s.denLeaves].sort().join(" "), roll.sort().join(" "), counting.sort().join(" ")].join(" | ");
  if (signature.has(key)) fail(v, `computes the same thing as ${short(signature.get(key)!)}`);
  signature.set(key, v);
}
for (const me of measures) {
  if (!variantCount.get(me)) fail(me, "has no variants");
  if ((recommended.get(me)?.length ?? 0) > 1) fail(me, `has more than one recommended variant: ${recommended.get(me)!.map(short).join(", ")}`);
}

const leafCount = components.filter(c => !children.has(c)).length;
if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`✓ ${m.store.size} statements · ${components.length} time components (${leafCount} leaves) · ${measures.length} measures · ${variants.length} variants · ${counts.length} counts · ${labelOwner.size} distinct labels · 0 problems`);
