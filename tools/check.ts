// Checks every file in ontology/ against the project's rules. Exits 1 on any failure.
// Usage: bun tools/check.ts
import { load, sides, short, WFM, SKOS } from "./model";

const m = load();
const { fail, values, refs, components, counts, durations, quantities, parent, children, ancestors, within } = m;
const ID = /^WFM-\d{4}$/;
const errors = m.problems;

const measures = m.ofType("Measure"), variants = m.ofType("MeasureVariant"), parameters = m.ofType("Parameter");
const channels = m.ofType("Channel");
const things = m.ofType("EntityType"), relationships = m.ofType("Relationship");
const terms = [...components, ...measures, ...variants, ...counts, ...durations, ...parameters, ...channels, ...things, ...relationships];
const isParameter = new Set(parameters);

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

// A deprecated term says what replaces it; only a deprecated term may.
for (const t of new Set(terms)) {
  const rb = refs(t, WFM + "replacedBy"), dep = values(t, WFM + "status")[0] === "deprecated";
  if (dep && rb.length !== 1) fail(t, "is deprecated and must name exactly one replacement");
  if (!dep && rb.length) fail(t, "names a replacement but is not deprecated");
  for (const r of rb) if (!typesOf.has(r) || r === t) fail(t, `is replaced by ${short(r)}, which is not another term`);
}

// Time components: one root, no cycles, real splits.
const roots = components.filter(c => !parent.has(c));
if (roots.length !== 1) errors.push(`expected one root component, found ${roots.length}: ${roots.map(short).join(", ")}`);
for (const c of quantities) if (ancestors(c).cyclic) fail(c, "is in a part-of cycle");
for (const t of new Set(terms)) for (const d of refs(t, WFM + "dependsOn")) if (!isParameter.has(d)) fail(t, `depends on ${short(d)}, which is not a parameter`);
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

// Channels: a broader channel must be a channel; only time components and variants are tagged with one.
const isChannel = new Set(channels), isVariant = new Set(variants);
for (const c of channels) {
  const seen = new Set([c]);
  for (let n = refs(c, SKOS + "broader")[0]; n; n = refs(n, SKOS + "broader")[0]) {
    if (!isChannel.has(n)) { fail(c, `is narrower than ${short(n)}, which is not a channel`); break; }
    if (seen.has(n)) { fail(c, "is in a broader-channel cycle"); break; }
    seen.add(n);
  }
  if (refs(c, SKOS + "broader").length > 1) fail(c, "has more than one broader channel");
  if (!m.store.getObjects(c, "http://purl.org/dc/terms/source", null).length) fail(c, "needs at least one source");
}
for (const q of m.store.getQuads(null, WFM + "channel", null, null)) {
  const t = q.subject.value;
  if (!m.isComponent.has(t) && !isVariant.has(t)) fail(t, "carries a channel, but only a time component or a measure variant may");
  if (q.object.termType === "NamedNode" && !isChannel.has(q.object.value)) fail(t, `channel ${short(q.object.value)} is not a channel`);
}
for (const c of components) {
  const own = refs(c, WFM + "channel"), up = ancestors(c).path.filter(a => refs(a, WFM + "channel").length);
  if (own.length > 1) fail(c, "has more than one channel");
  if (own.length && up.length) fail(c, `states a channel but already lies inside ${short(up[0])}, which states one; a channel is stated once, on the outermost component it applies to`);
}

// Things and relationships: each sourced; a relationship runs from kinds of thing to kinds of thing,
// to channels or to time components; no kind of thing stands alone.
const isThing = new Set(things), SCHEMA = "https://schema.org/", DCT_SOURCE = "http://purl.org/dc/terms/source";
const endClasses = new Set([WFM + "Channel", WFM + "TimeComponent"]);
const linked = new Set<string>();
for (const t of [...things, ...relationships]) if (!m.store.getObjects(t, DCT_SOURCE, null).length) fail(t, "needs at least one source");
for (const rel of relationships) {
  const from = refs(rel, SCHEMA + "domainIncludes"), to = refs(rel, SCHEMA + "rangeIncludes");
  if (!from.length) fail(rel, "must say which kind of thing it starts from");
  if (!to.length) fail(rel, "must say which kind of thing it ends at");
  for (const f of from) { if (!isThing.has(f)) fail(rel, `starts from ${short(f)}, which is not a kind of thing`); linked.add(f); }
  for (const t of to) { if (!isThing.has(t) && !endClasses.has(t)) fail(rel, `ends at ${short(t)}, which is not a kind of thing, wfm:Channel or wfm:TimeComponent`); linked.add(t); }
}
for (const c of new Set(m.store.getSubjects(WFM + "counts", null, null).map(s => s.value))) {
  const what = refs(c, WFM + "counts");
  if (!m.isCount.has(c)) fail(c, "says what it counts, but is not a count");
  else if (parent.has(c)) fail(c, "says what it counts but is part of another count; state it on the whole count only");
  if (what.length > 1) fail(c, "counts more than one kind of thing");
  for (const t of what) { if (!isThing.has(t)) fail(c, `counts ${short(t)}, which is not a kind of thing`); else linked.add(t); }
}
// Duration totals: each says what it is a total over, a kind of thing or the time component it cuts a second way.
for (const d of durations) {
  const over = refs(d, WFM + "totalOver");
  if (over.length !== 1) fail(d, `says it is a total over ${over.length} things; exactly one is required`);
  for (const t of over) { if (!isThing.has(t) && !m.isComponent.has(t)) fail(d, `is a total over ${short(t)}, which is not a kind of thing or a time component`); else linked.add(t); }
}
for (const q of m.store.getQuads(null, WFM + "totalOver", null, null)) if (!m.isDuration.has(q.subject.value)) fail(q.subject.value, "says what it is a total over, but is not a duration total");
for (const t of things) if (!linked.has(t)) fail(t, "is not linked to anything by a relationship or a count");

// Time basis: stated only on a whole count, and on every count whose notes say it does not add up across periods.
const bases = new Set(m.ofType("TimeBasis"));
for (const q of m.store.getQuads(null, WFM + "timeBasis", null, null)) {
  const c = q.subject.value;
  if (!m.isCount.has(c)) fail(c, "states a time basis but is not a count");
  else if (parent.has(c)) fail(c, "states a time basis but is part of another count; state it on the whole count only");
  if (q.object.termType !== "NamedNode" || !bases.has(q.object.value)) fail(c, `time basis ${short(q.object.value)} is not a time basis`);
}
const NOT_ADDITIVE = /not add up|not the sum/i;
for (const c of counts) {
  const tb = refs(c, WFM + "timeBasis");
  if (tb.length > 1) fail(c, "has more than one time basis");
  const additive = !tb.length || tb[0] === WFM + "OverAPeriod";
  if (additive && values(c, SKOS + "scopeNote").some(n => NOT_ADDITIVE.test(n))) fail(c, "has a note saying it does not add up across periods, so it must state a time basis that does not add up");
}
for (const p of ["domainIncludes", "rangeIncludes"]) for (const q of m.store.getQuads(null, SCHEMA + p, null, null))
  if (!relationships.includes(q.subject.value)) fail(q.subject.value, `uses ${p} but is not a relationship`);

// Units and directions.
const units = new Set(m.ofType("Unit")), directions = new Set(m.ofType("Direction"));
for (const q of m.store.getQuads(null, WFM + "direction", null, null)) {
  const t = q.subject.value;
  if (!isVariant.has(t) && !measures.includes(t)) fail(t, "carries a direction, but only a measure or a measure variant may");
  if (q.object.termType === "NamedNode" && !directions.has(q.object.value)) fail(t, `direction ${short(q.object.value)} is not a direction`);
}
for (const me of measures) {
  if (refs(me, WFM + "direction").length !== 1) fail(me, "needs exactly one direction");
  if (!m.store.getObjects(me, WFM + "directionBasis", null).some(o => o.termType === "NamedNode")) fail(me, "needs at least one published basis for its direction, as a link");
}
for (const q of m.store.getQuads(null, WFM + "directionBasis", null, null)) if (q.object.termType !== "NamedNode") fail(q.subject.value, `direction basis must be a link, not the text "${q.object.value}"`); else if (!refs(q.subject.value, WFM + "direction").length) fail(q.subject.value, "gives a basis for a direction it does not state");

// Measure variants.
const isMeasure = new Set(measures);
const rollUpRules = new Set(m.ofType("RollUpRule")), countingRules = new Set(m.ofType("CountingRule"));
const recommended = new Map<string, string[]>(), variantCount = new Map<string, number>();
const signature = new Map<string, string>();
for (const v of variants) {
  const of = refs(v, WFM + "variantOf");
  if (of.length !== 1 || !isMeasure.has(of[0])) { fail(v, "must be a variant of exactly one measure"); continue; }
  variantCount.set(of[0], (variantCount.get(of[0]) ?? 0) + 1);
  if (m.isTrue(v, WFM + "recommended")) recommended.set(of[0], [...(recommended.get(of[0]) ?? []), v]);
  // A recommendation is a position, so it shows its working: one reason, and linked guidance.
  const rec = m.isTrue(v, WFM + "recommended"), whyAll = m.store.getObjects(v, WFM + "recommendedReason", null), why = whyAll.map(o => o.value), basis = m.store.getObjects(v, WFM + "recommendedBasis", null);
  if (rec && (why.length !== 1 || !why[0].trim())) fail(v, "is recommended, so it needs exactly one reason");
  if (whyAll.some(o => o.termType !== "Literal")) fail(v, "reason for the recommendation must be text, not a link");
  if (rec && !basis.some(o => o.termType === "NamedNode")) fail(v, "is recommended, so it needs at least one published basis, as a link");
  if (!rec && (why.length || basis.length)) fail(v, "gives a reason or basis for a recommendation it does not carry");
  for (const o of basis) if (o.termType !== "NamedNode") fail(v, `recommendation basis must be a link, not the text "${o.value}"`);
  const roll = refs(v, WFM + "rollUp"), counting = refs(v, WFM + "countingRule");
  const s = sides(m, v), structured = s.num.inc.length + s.num.exc.length + s.den.inc.length + s.den.exc.length > 0;
  if (s.formula.length > 1) fail(v, "has more than one formula");
  if (s.formula.some(f => !f)) fail(v, "has a blank formula");
  if (structured && s.formula.length) fail(v, "has both a formula and a numerator or denominator; use one");
  if (!structured && !s.formula.some(f => f)) fail(v, "needs a numerator and denominator, or a formula");
  if (structured && roll.length !== 1) fail(v, "needs exactly one roll-up rule");
  if (roll.length > 1) fail(v, "has more than one roll-up rule");
  if (counting.length > 1) fail(v, "has more than one counting rule");
  for (const r of roll) if (!rollUpRules.has(r)) fail(v, `roll-up rule ${short(r)} is not a roll-up rule`);
  for (const r of counting) if (!countingRules.has(r)) fail(v, `counting rule ${short(r)} is not a counting rule`);
  if (!m.store.getObjects(v, "http://purl.org/dc/terms/source", null).length) fail(v, "needs at least one source");

  const side = (name: string, inc: string[], exc: string[]) => {
    for (const c of [...inc, ...exc]) if (m.kind(c) === "none") fail(v, `${name} refers to ${short(c)}, which is not a quantity`);
    if (new Set([...inc, ...exc].map(m.kind)).size > 1) fail(v, `${name} mixes kinds of quantity; a side is all time components, all counts or all duration totals`);
    for (const a of inc) for (const b of inc) if (a !== b && within(a, b)) fail(v, `${name} includes ${short(a)} and ${short(b)}, which overlap`);
    for (const e of exc) if (!inc.some(i => e !== i && within(e, i))) fail(v, `${name} excludes ${short(e)}, which is not inside anything it includes`);
  };
  const unit = refs(v, WFM + "unit"), dir = refs(v, WFM + "direction"), chan = refs(v, WFM + "channel");
  if (unit.length !== 1) fail(v, "needs exactly one unit");
  for (const u of unit) if (!units.has(u)) fail(v, `unit ${short(u)} is not a unit`);
  if (dir.length > 1) fail(v, "has more than one direction");
  if (dir.length === 1 && dir[0] === refs(of[0], WFM + "direction")[0]) fail(v, "repeats the direction of its measure; state one only where it differs");
  if (chan.length > 1) fail(v, "has more than one channel");
  if (structured) {
    // The unit follows from the quantities: like over like is a proportion, time over a count is time per contact.
    const kinds = (ls: Set<string>) => [...new Set([...ls].map(m.kind))].join();
    const nk = kinds(s.numLeaves), dk = kinds(s.denLeaves);
    const expected = nk === dk ? "Proportion" : (nk === "time" || nk === "duration") && dk === "count" ? "TimePerContact" : null;
    if (nk && dk && !expected) fail(v, `divides ${nk} by ${dk}, which has no recorded unit`);
    if (expected && unit.length === 1 && unit[0] !== WFM + expected) fail(v, `divides ${nk} by ${dk}, so its unit must be wfm:${expected}`);
    // The channel follows from the numerator: time that all lies on one channel makes a variant of that channel.
    if (nk === "time") {
      const chs = new Set([...s.numLeaves].map(l => m.channelOf(l) ?? "none"));
      const only = chs.size === 1 && !chs.has("none") ? [...chs][0] : null;
      if (only && chan[0] !== only) fail(v, `its numerator is all ${m.label(only).toLowerCase()} time, so it must state channel ${short(only)}`);
      if (!only && chan.length) for (const l of s.numLeaves) if (m.channelOf(l) !== chan[0]) fail(v, `states channel ${short(chan[0])} but its numerator holds ${short(l)}, which is not time on that channel`);
    }
  }
  if (structured) {
    side("numerator", s.num.inc, s.num.exc);
    side("denominator", s.den.inc, s.den.exc);
    if (!s.numLeaves.size) fail(v, "numerator is empty");
    if (!s.denLeaves.size) fail(v, "has no denominator");
    // When both parts are cut from the same whole the result is a share and cannot exceed one:
    // everything in the numerator must also be in the denominator.
    const rootsOf = (ls: Set<string>) => new Set([...ls].map(m.root));
    const nr = rootsOf(s.numLeaves), dr = rootsOf(s.denLeaves);
    if (nr.size === 1 && dr.size === 1 && [...nr][0] === [...dr][0]) {
      const outside = [...s.numLeaves].filter(l => !s.denLeaves.has(l));
      if (outside.length) fail(v, `numerator holds what is not in the denominator: ${outside.map(short).join(", ")}`);
    }
  }
  // A range is stated only where a formula hides the arithmetic, and every proportion given by a formula states one.
  const bound = (p: string) => {
    const os = m.store.getObjects(v, WFM + p, null);
    if (os.length > 1) fail(v, `has more than one ${p}`);
    const o = os[0];
    if (!o) return undefined;
    const XSD = "http://www.w3.org/2001/XMLSchema#", numeric = [XSD + "integer", XSD + "decimal"];
    if (o.termType !== "Literal" || !numeric.includes(o.datatype.value) || !/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(o.value)) { fail(v, `${p} must be a plain number, such as 0 or 1`); return undefined; }
    return Number(o.value);
  };
  const lo = bound("minValue"), hi = bound("maxValue"), ranged = lo !== undefined || hi !== undefined;
  if (structured && ranged) fail(v, "states a range, but its numerator and denominator already give it");
  if (lo !== undefined && hi !== undefined && lo >= hi) fail(v, `lowest value ${lo} is not below highest value ${hi}`);
  if (!structured && unit[0] === WFM + "Proportion" && !ranged) fail(v, "is a proportion given by a formula, so it must state a lowest value, a highest value or both");
  // Two variants of one measure with the same arithmetic and the same rules are one variant.
  const key = [of[0], [...s.numLeaves].sort().join(" "), [...s.denLeaves].sort().join(" "), s.formula.join(" ").toLowerCase().replace(/\s+/g, " "), roll.sort().join(" "), counting.sort().join(" "), chan.join(" ")].join(" | ");
  if (signature.has(key)) fail(v, `computes the same thing as ${short(signature.get(key)!)}`);
  signature.set(key, v);
}
for (const p of ["minValue", "maxValue"]) for (const q of m.store.getQuads(null, WFM + p, null, null)) if (!isVariant.has(q.subject.value)) fail(q.subject.value, `states a ${p} but is not a measure variant`);
for (const p of ["recommended", "recommendedReason", "recommendedBasis"]) for (const q of m.store.getQuads(null, WFM + p, null, null)) if (!isVariant.has(q.subject.value)) fail(q.subject.value, "carries a recommendation but is not a measure variant");
for (const me of measures) {
  if (!variantCount.get(me)) fail(me, "has no variants");
  if ((recommended.get(me)?.length ?? 0) > 1) fail(me, `has more than one recommended variant: ${recommended.get(me)!.map(short).join(", ")}`);
}

// Published definitions: complete evidence, and exactly one kind of mapping onto variants of the measure defined.
const definitions = m.ofType("PublishedDefinition");
const variantsOf = new Map<string, string>();
for (const v of variants) { const of = refs(v, WFM + "variantOf"); if (of.length === 1) variantsOf.set(v, of[0]); }
for (const d of definitions) {
  if (values(d, WFM + "quote").length) fail(d, "carries a quote; third-party wording is not reproduced here, give a reading in our own words");
  if (!/^DEF-\d{4}$/.test(d.replace(WFM, ""))) fail(d, "identifier is not of the form DEF-nnnn");
  const me = refs(d, WFM + "defines");
  if (me.length !== 1 || !isMeasure.has(me[0])) { fail(d, "must define exactly one measure"); continue; }
  for (const p of ["publisher", "sourceTerm", "reading", "accessed"]) {
    const v = values(d, WFM + p);
    if (v.length !== 1 || !v[0].trim()) fail(d, `needs exactly one ${p}`);
  }
  if (!m.isDate(d, WFM + "accessed")) fail(d, "accessed must be a real date typed xsd:date, yyyy-mm-dd");
  const src = m.store.getObjects(d, "http://purl.org/dc/terms/source", null);
  if (src.length !== 1 || src[0].termType !== "NamedNode") fail(d, "needs exactly one source, as a link");
  const exact = refs(d, WFM + "matchesExactly"), close = refs(d, WFM + "matchesClosely"), cand = refs(d, WFM + "candidate");
  const un = m.isTrue(d, WFM + "unmatched");
  const modes = [exact.length > 0, close.length > 0, cand.length > 0, un].filter(Boolean).length;
  if (modes !== 1) fail(d, `must have exactly one of: matches exactly, matches closely, candidates, unmatched (has ${modes})`);
  if (exact.length > 1 || close.length > 1) fail(d, "matches more than one variant; use candidates if the source does not settle it");
  if (cand.length === 1) fail(d, "has one candidate; a lone candidate is a close match");
  if ((close.length || cand.length || un) && !values(d, SKOS + "note").some(n => n.trim())) fail(d, "needs a note saying what is unstated or different");
  const arith = refs(d, WFM + "arithmeticOf");
  if (arith.length && !un) fail(d, "arithmetic-of is only for an unmatched definition");
  for (const t of arith) if (!variantsOf.has(t) || variantsOf.get(t) === me[0]) fail(d, `arithmetic-of ${short(t)} must be a variant of a different measure`);
  for (const t of [...exact, ...close, ...cand]) {
    if (!variantsOf.has(t)) fail(d, `maps to ${short(t)}, which is not a measure variant`);
    else if (variantsOf.get(t) !== me[0]) fail(d, `maps to ${short(t)}, which is a variant of a different measure`);
  }
}

const leafCount = components.filter(c => !children.has(c)).length;
if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`✓ ${m.store.size} statements · ${components.length} time components (${leafCount} leaves) · ${counts.length} counts · ${durations.length} duration totals · ${parameters.length} parameters · ${channels.length} channels · ${things.length} kinds of thing · ${relationships.length} relationships · ${measures.length} measures · ${variants.length} variants · ${definitions.length} published definitions · ${labelOwner.size} distinct labels · 0 problems`);
