// Generates the wiki's reading pages from ontology/. The wiki is a reading surface only:
// every page says it is generated, and changes are made here, never on the wiki.
// Usage: bun tools/wiki.ts           writes dist/wiki/*.wikitext, dist/wiki/pages.tsv and docs/addresses.json
//        bun tools/wiki.ts --check   exits 1 if either is out of date
// docs/addresses.json maps each identifier to its wiki page and anchor. wfmlabs.org/ontology/WFM-nnnn
// forwards through it, so it is committed: CI fails if it does not match the source.
// Publishing is a separate, deliberate step; this script never writes to the wiki.
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { load, sides, WFM, SKOS } from "./model";

const m = load();
const REPO = "https://github.com/wfmlabsorg/wfm-ontology";
// The browser tool that builds a local model on this ontology. Linked from See also, as a way to use a term and never as a source for one.
const BUILDER = "https://ontobuilder.wfmlabs.com/";
const WIKI = "https://wiki.wfmlabs.org/wiki/";
const HUB = "WFM Ontology";
const DCT = "http://purl.org/dc/terms/";
const SCHEMA = "https://schema.org/";

// The version stamp is a hash of the ontology files, not a commit id: a commit cannot name itself,
// and the hash lets anyone confirm which source a published page was built from.
const commit = new Bun.CryptoHasher("sha256").update(readdirSync("ontology").filter(f => f.endsWith(".ttl")).sort().map(f => readFileSync(`ontology/${f}`, "utf8")).join("\n")).digest("hex").slice(0, 10);

const id = (s: string) => s.replace(WFM, "");
const one = (s: string, p: string) => m.values(s, p)[0] ?? "";
const alt = (s: string) => m.values(s, SKOS + "altLabel").sort();
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const esc = (s: string) => s.replace(/\|/g, "&#124;").replace(/\[/g, "&#91;").replace(/\]/g, "&#93;");

// ---- Where each term lives ---------------------------------------------------
const measures = m.ofType("Measure");
const variants = m.ofType("MeasureVariant");
const variantsOf = (me: string) => variants.filter(v => m.refs(v, WFM + "variantOf").includes(me));
const measurePage = (me: string) => `${HUB}/${m.label(me)}`;
const PAGES = { time: `${HUB}/Time components`, counts: `${HUB}/Counts and parameters`, things: `${HUB}/Things and relationships`, channels: `${HUB}/Channels` };
const has = (t: string, type: string) => m.store.has({ subject: { termType: "NamedNode", value: t }, predicate: { termType: "NamedNode", value: "http://www.w3.org/1999/02/22-rdf-syntax-ns#type" }, object: { termType: "NamedNode", value: WFM + type } } as any);
const pageOf = (t: string): string | undefined => {
  if (m.isComponent.has(t)) return PAGES.time;
  if (m.isCount.has(t) || m.isDuration.has(t) || has(t, "Parameter")) return PAGES.counts;
  if (has(t, "EntityType") || has(t, "Relationship")) return PAGES.things;
  if (has(t, "Channel")) return PAGES.channels;
  if (has(t, "Measure")) return measurePage(t);
  const me = m.refs(t, WFM + "variantOf")[0]; if (me) return measurePage(me);
};
// A link to a term from page `here`: same-page anchors stay short.
const linker = (here: string) => (t: string, text = m.label(t)) => {
  const p = pageOf(t);
  if (!p) return text;
  return p === here ? `[[#${id(t)}|${text}]]` : `[[${p}#${id(t)}|${text}]]`;
};
const anchor = (t: string) => `<span id="${id(t)}"></span>`;
const code = (t: string) => `<code>${id(t)}</code>`;

// ---- References: each URL cited once per page ---------------------------------
function refs() {
  const names = new Map<string, string>();
  return (url: string) => {
    if (names.has(url)) return `<ref name="${names.get(url)}" />`;
    const n = `s${names.size + 1}`; names.set(url, n);
    const host = url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
    const leaf = decodeURIComponent(url.replace(/[?#].*$/, "").replace(/\/$/, "").split("/").pop() ?? "").replace(/\.(pdf|html?)$/i, "").replace(/[-_]+/g, " ").replace(/\s\d{5,}$/, "").trim();
    const text = url.startsWith(WIKI) ? `WFM Labs wiki: [[${decodeURIComponent(url.slice(WIKI.length)).replace(/_/g, " ")}]]` : `${host}: [${url} ${leaf || host}]`;
    return `<ref name="${n}">${text}</ref>`;
  };
}

// ---- Common furniture --------------------------------------------------------
const banner = (here: string) => [
  `<div style="border:1px solid #a2a9b1; border-left:4px solid #3366cc; background:#f8f9fa; padding:0.5em 1em; margin:0 0 1em 0; font-size:92%">`,
  `'''Generated page. Do not edit here.''' This page is built from the [${REPO} WFM Ontology] repository (pre-release, source hash <code>${commit}</code>). ` +
  `Changes are proposed on [${REPO} GitHub] and the page is regenerated; edits made here are overwritten. ` +
  `Ontology pages are kept apart from the wiki's articles so that the ontology, which cites the wiki as evidence, never cites itself.`,
  here === HUB ? `` : `<br/><small>[[${HUB}]] › ${here.slice(HUB.length + 1)}</small>`,
  `</div>`,
].filter(Boolean).join("\n");
const footer = (sortKey: string) => ["", "== References ==", "<references />", "", `[[Category:WFM Ontology|${sortKey}]]`];
const notes = (s: string) => [...m.values(s, SKOS + "scopeNote").map(n => `''Note:'' ${n}`), ...m.values(s, SKOS + "editorialNote").map(n => `''Editorial note:'' ${n}`)];
const wikiSources = (s: string) => m.refs(s, DCT + "source").filter(u => u.startsWith(WIKI));

// ---- Measure pages -----------------------------------------------------------
const defs = m.ofType("PublishedDefinition");
const defsFor = (me: string) => defs.filter(d => m.refs(d, WFM + "defines").includes(me));
const verdict = (d: string, L: (t: string, x?: string) => string) => {
  const e = m.refs(d, WFM + "matchesExactly"), c = m.refs(d, WFM + "matchesClosely"), k = m.refs(d, WFM + "candidate"), a = m.refs(d, WFM + "arithmeticOf");
  if (e.length) return `Same as ${e.map(v => L(v, id(v))).join(", ")}`;
  if (c.length) return `Close to ${c.map(v => L(v, id(v))).join(", ")}`;
  if (k.length) return `Could be ${k.map(v => L(v, id(v))).join(" or ")}`;
  if (a.length) return `No variant of this measure; computes ${a.map(v => L(v, id(v))).join(", ")}`;
  return `No variant`;
};
const backing = (v: string) => {
  const n = (p: string) => defs.filter(d => m.refs(d, WFM + p).includes(v)).length;
  return [n("matchesExactly"), n("matchesClosely"), n("candidate")];
};

function measureWiki(me: string): string {
  const here = measurePage(me), L = linker(here), R = refs();
  const vs = variantsOf(me), rec = vs.filter(v => m.isTrue(v, WFM + "recommended"));
  const dir = m.direction(me);
  const side = (inc: string[], exc: string[]) => inc.map(t => L(t)).join(" + ") + (exc.length ? " less " + exc.map(t => L(t)).join(", ") : "");
  const out: string[] = [banner(here), ""];

  out.push(`'''${m.label(me)}''' (${code(me)}) is a measure in the WFM Ontology: ${lower(one(me, SKOS + "definition"))} ` +
    `The ontology records ${vs.length} distinct way${vs.length === 1 ? "" : "s"} of computing it, each with its own permanent identifier, so that two figures can be checked for comparability before they are compared.`, "");
  out.push(`{| class="wikitable" style="float:right; clear:right; width:20em; margin:0 0 1em 1em; font-size:90%"`,
    `|+ ${m.label(me)}`,
    `|-\n! Identifier\n| ${code(me)}`,
    ...(alt(me).length ? [`|-\n! Also called\n| ${alt(me).join(", ")}`] : []),
    `|-\n! Direction\n| ${dir ? m.label(dir) : "Not stated"}`,
    `|-\n! Variants\n| ${vs.length}`,
    `|-\n! Recommended\n| ${rec.length ? rec.map(v => L(v, id(v))).join(", ") : "None"}`,
    `|-\n! Published definitions\n| ${defsFor(me).length}`,
    `|-\n! Address\n| <small>${WFM}${id(me)}</small>`,
    `|}`, "");
  for (const n of notes(me)) out.push(n, "");

  out.push("== Variants at a glance ==", "",
    `{| class="wikitable sortable" style="font-size:92%"`,
    `! Identifier !! Variant !! Numerator !! Denominator !! Unit !! Published definitions<br/><small>same · close · possible</small>`);
  for (const v of vs) {
    const s = sides(m, v), [e, c, k] = backing(v);
    const num = s.formula.length ? `colspan="2" | ${esc(s.formula[0])}` : `${side(s.num.inc, s.num.exc)} || ${side(s.den.inc, s.den.exc)}`;
    out.push(`|-`, `| ${L(v, id(v))}${m.isTrue(v, WFM + "recommended") ? " '''(recommended)'''" : ""} || ${m.label(v).replace(/^[^:]+:\s*/, "")} || ${num} || ${lower(m.label(m.refs(v, WFM + "unit")[0]))} || ${e} · ${c} · ${k}`);
  }
  out.push("|}", "");

  out.push("== Recommendation ==", "");
  if (rec.length) for (const v of rec)
    out.push(`The ontology recommends ${L(v, `'''${m.label(v)}'''`)} (${code(v)}). ${m.values(v, WFM + "recommendedReason")[0] ?? ""}${m.sources(v, WFM + "recommendedBasis").map(R).join("")}`, "",
      `A recommendation is an editorial position, not a ruling on the other variants. An operation that reports a different variant is not wrong; it should say which one it reports.`, "");
  else out.push(`The ontology does not recommend a variant of ${lower(m.label(me))}.`, "");

  if (dir) out.push("== Direction ==", "", `${m.label(dir)}.${m.sources(me, WFM + "directionBasis").map(R).join("")}`, "");

  out.push("== Each variant ==", "");
  for (const v of vs) {
    const s = sides(m, v);
    out.push(`=== ${anchor(v)}${m.label(v)} ===`, "", one(v, SKOS + "definition"), "");
    const rows: [string, string][] = [["Identifier", `${code(v)}${m.isTrue(v, WFM + "recommended") ? " (recommended)" : ""}`]];
    if (alt(v).length) rows.push(["Also called", alt(v).join(", ")]);
    if (s.formula.length) rows.push(["Formula", esc(s.formula[0])]);
    else rows.push(["Numerator", side(s.num.inc, s.num.exc)], ["Denominator", side(s.den.inc, s.den.exc)]);
    rows.push(["Unit", m.label(m.refs(v, WFM + "unit")[0])]);
    const ch = m.refs(v, WFM + "channel"); if (ch.length) rows.push(["Channel", L(ch[0])]);
    const own = m.refs(v, WFM + "direction"); if (own.length) rows.push(["Direction", m.label(own[0])]);
    const roll = m.refs(v, WFM + "rollUp"), cr = m.refs(v, WFM + "countingRule");
    if (roll.length) rows.push(["Roll-up", m.label(roll[0])]);
    if (cr.length) rows.push(["Counting rule", m.label(cr[0])]);
    if (s.params.size) rows.push(["Depends on", [...s.params].map(t => L(t)).join(", ")]);
    out.push(`{| class="wikitable" style="font-size:92%"`, ...rows.map(([k, x]) => `|-\n! style="text-align:left; width:10em" | ${k}\n| ${x}`), "|}", "");
    for (const n of notes(v)) out.push(n, "");
    const src = m.sources(v, DCT + "source"); if (src.length) out.push(`Sources: ${src.map(R).join("")}`, "");
  }

  const ds = defsFor(me);
  out.push("== What published sources say ==", "",
    `Each row is this project's reading of a published definition, in our own words, with a link to the source and the date it was read. A reading is evidence of how a term is used, not a ruling on it. Rows marked ''No variant'' compute something no variant of this measure records.`, "",
    `{| class="wikitable sortable" style="font-size:92%"`, `! Publisher !! Term used !! Our reading !! Maps to !! Read on`);
  for (const d of ds) {
    const note = m.values(d, SKOS + "note")[0];
    out.push(`|-`, `| ${one(d, WFM + "publisher")} || ${esc(one(d, WFM + "sourceTerm"))} || ${esc(one(d, WFM + "reading"))}${note ? `<br/><small>${esc(note)}</small>` : ""}${m.refs(d, DCT + "source").map(R).join("")} || ${verdict(d, L)} || ${one(d, WFM + "accessed")}`);
  }
  out.push("|}", "");

  const background = [...new Set([me, ...vs].flatMap(wikiSources))].map(u => decodeURIComponent(u.slice(WIKI.length)).replace(/_/g, " "));
  out.push("== See also ==", "", `* [[${HUB}]]: every measure and layer`,
    ...background.map(t => `* [[${t}]]`),
    `* [${REPO}/blob/main/docs/terms.md#${id(me)} ${m.label(me)} in the term index on GitHub]`,
    `* [${BUILDER} WFM Ontology Builder]: choose the variant your operation computes, or record a calculation of your own beside these, in the browser`);
  out.push(...footer(m.label(me)));
  return out.join("\n") + "\n";
}

// ---- Layer pages -------------------------------------------------------------
function quantityWiki(here: string, kind: "time" | "count", intro: string): string {
  const L = linker(here), R = refs();
  const out: string[] = [banner(here), "", intro, ""];
  const groups = kind === "time" ? [["time", "== The partition =="]] : [["count", "== The counts =="], ["duration", "== Duration totals =="]];
  const order: string[] = [];
  const walk = (q: string, depth: number) => {
    order.push(q);
    const plan = m.refs(q, WFM + "planningClass").map(p => m.label(p)).join("");
    out.push(`${"*".repeat(depth + 1)} ${L(q)} ${code(q)}${plan ? ` <small>(${lower(plan)})</small>` : ""}`);
    for (const k of (m.children.get(q) ?? []).sort()) walk(k, depth + 1);
  };
  for (const [k, heading] of groups) {
    out.push(heading, "");
    if (k === "duration") out.push("Totals of time that are not parts of paid time: time measured on contacts, and agent time cut a second way. They are never added to a time component.", "");
    for (const r of m.quantities.filter(q => m.kind(q) === k && !m.parent.has(q)).sort()) walk(r, 0);
    out.push("");
  }
  out.push("== Definitions ==", "");
  for (const q of order) {
    out.push(`=== ${anchor(q)}${m.label(q)} ===`, "", `${one(q, SKOS + "definition")} ${code(q)}`, "");
    const facts: string[] = [];
    if (alt(q).length) facts.push(`Also called: ${alt(q).join(", ")}.`);
    const p = m.parent.get(q); if (p) facts.push(`Part of: ${L(p)}.`);
    const kids = m.children.get(q); if (kids?.length) facts.push(`Made of: ${kids.sort().map(k => L(k)).join(", ")}.`);
    const cw = kind === "count" ? m.countsWhat(q) : undefined; if (cw) facts.push(`Counts: ${L(cw)}.`);
    const over = m.refs(q, WFM + "totalOver"); if (over.length) facts.push(`A total over: ${L(over[0])}.`);
    const ch = m.refs(q, WFM + "channel"); if (ch.length) facts.push(`Channel: ${L(ch[0])}.`);
    const dep = m.refs(q, WFM + "dependsOn"); if (dep.length) facts.push(`Depends on: ${dep.map(t => L(t)).join(", ")}.`);
    const used = variants.filter(v => ["numeratorIncludes", "denominatorIncludes", "numeratorExcludes", "denominatorExcludes"].some(pr => m.refs(v, WFM + pr).includes(q)));
    if (used.length) facts.push(`Used by: ${used.map(v => L(v, id(v))).join(", ")}.`);
    out.push(...facts.map(f => `* ${f}`), ...notes(q).map(n => "\n" + n), "");
    const src = m.sources(q, DCT + "source"); if (src.length) out.push(`Sources: ${src.map(R).join("")}`, "");
  }
  if (kind === "count") {
    out.push("== Parameters ==", "");
    for (const p of m.ofType("Parameter")) out.push(`=== ${anchor(p)}${m.label(p)} ===`, "", `${one(p, SKOS + "definition")} ${code(p)}`, "", ...notes(p).flatMap(n => [n, ""]));
  }
  out.push(...footer(here.slice(HUB.length + 1)));
  return out.join("\n") + "\n";
}

function thingsWiki(): string {
  const here = PAGES.things, L = linker(here), R = refs();
  const rels = m.ofType("Relationship"), ends = (r: string, p: string) => m.refs(r, SCHEMA + p);
  const cls = (t: string) => (t.startsWith(WFM + "WFM-") ? L(t) : t === WFM + "Channel" ? "a channel" : "a time component");
  const out: string[] = [banner(here), "", `The things measures are taken on, such as an agent, a queue or an interval, and the relationships between them. A measure's figure is always a figure ''of'' one of these.`, "", "== Things ==", ""];
  for (const t of m.ofType("EntityType")) {
    out.push(`=== ${anchor(t)}${m.label(t)} ===`, "", `${one(t, SKOS + "definition")} ${code(t)}`, "");
    if (alt(t).length) out.push(`* Also called: ${alt(t).join(", ")}.`);
    const up = m.refs(t, "http://www.w3.org/2000/01/rdf-schema#subClassOf"), down = m.ofType("EntityType").filter(s => m.refs(s, "http://www.w3.org/2000/01/rdf-schema#subClassOf").includes(t));
    if (up.length) out.push(`* A kind of: ${L(up[0])}, so it takes part in every relationship of ${m.label(up[0]).toLowerCase()}.`);
    if (down.length) out.push(`* Kinds: ${down.map(s => L(s)).join(", ")}.`);
    for (const r of rels.filter(r => ends(r, "domainIncludes").includes(t))) out.push(`* ${m.label(t)} ${L(r, m.label(r))} ${ends(r, "rangeIncludes").map(cls).join(" or ")}.`);
    out.push(...notes(t).map(n => "\n" + n), "");
  }
  out.push("== Relationships ==", "", `{| class="wikitable" style="font-size:92%"`, `! Identifier !! From !! Relationship !! To !! Meaning`);
  for (const r of rels) out.push(`|-`, `| ${anchor(r)}${code(r)} || ${ends(r, "domainIncludes").map(cls).join(" or ")} || ${m.label(r)} || ${ends(r, "rangeIncludes").map(cls).join(" or ")} || ${esc(one(r, SKOS + "definition"))}`);
  out.push("|}");
  out.push(...footer("Things"));
  return out.join("\n") + "\n";
}

function channelsWiki(): string {
  const here = PAGES.channels, L = linker(here);
  const out: string[] = [banner(here), "", `The kinds of work a contact centre handles. A variant that names a channel applies to that channel only.`, ""];
  for (const c of m.ofType("Channel")) {
    const b = m.refs(c, SKOS + "broader");
    out.push(`=== ${anchor(c)}${m.label(c)} ===`, "", `${one(c, SKOS + "definition")} ${code(c)}`, "", ...(b.length ? [`* A kind of: ${L(b[0])}.`, ""] : []), ...notes(c).flatMap(n => [n, ""]));
  }
  out.push(...footer("Channels"));
  return out.join("\n") + "\n";
}

// A figure on the hub page: the four occupancy variants applied to one invented week. The image is drawn by the
// WFM Ontology Builder's figure generator (scripts/figures in wfm-ontology-builder) and uploaded to the wiki by hand;
// it names the occupancy variants by identifier, so redraw and upload it again if those variants change.
const HUB_FIGURE: string[] = [
  "<div style=\"clear:both; overflow-x:auto; margin:1em 0 0.25em;\">",
  "<imagemap>",
  "File:WFM Ontology Builder figure 04-same-week-four-answers.png|880px|alt=Same week, same name, four different numbers. The WFM Ontology records four published ways to compute occupancy. They differ only in which time is counted. The builder is where an operation records the one it uses.",
  "rect 56 596 2344 764 [[WFM Ontology/Occupancy|Read about the occupancy calculations on the wiki]]",
  "rect 56 780 2344 948 [[WFM Ontology/Occupancy|Read about the occupancy calculations on the wiki]]",
  "rect 56 964 2344 1132 [[WFM Ontology/Occupancy|Read about the occupancy calculations on the wiki]]",
  "rect 56 1148 2344 1316 [[WFM Ontology/Occupancy|Read about the occupancy calculations on the wiki]]",
  "desc none",
  "</imagemap>",
  "</div>",
  "<div style=\"font-size:90%; margin:0 0 1em;\">''The four published calculations of occupancy applied to the same invented week. Areas marked with an arrow are links.'' ([[:File:WFM Ontology Builder figure 04-same-week-four-answers.png|full size]])</div>",
];

function hubWiki(): string {
  const L = linker(HUB);
  const n = (t: string) => m.ofType(t).length;
  const out: string[] = [banner(HUB), "",
    `The '''WFM Ontology''' is an open, machine-readable description of the terms used in contact-centre workforce management (WFM), maintained by WFM Labs under the Creative Commons Attribution 4.0 licence. ` +
    `It gives every term, every component of paid time and every distinct way of computing a measure a permanent identifier, so that people and software can say exactly which one they mean and tell whether two figures are comparable.`, "",
    `It is the second rung of the ladder described in the [[Ontology]] article: a [[Taxonomy]] agrees names, an ontology states what the named things are and how they relate, a [[Knowledge Graph]] records facts about them, and [[Guardrails for AI Agents|guardrails]] use all three to check what software proposes.`, "",
    "== How to read it ==", "",
    `* '''A measure is not one formula.''' Occupancy, service level and the rest each have several variants in use. Each variant has its own identifier; one is recommended, with the reason and its dissent.`,
    `* '''Identifiers are permanent.''' <code>WFM-0036</code> will always mean occupancy as in-work time over productive time. A replaced term is deprecated, never reused. Each has an address under <code>${WFM}</code>.`,
    `* '''Published definitions are evidence.''' Each measure page shows how glossaries and guides define the term, read in our own words, and which variant each matches.`,
    `* '''The source is GitHub.''' These pages are generated. To propose a change, open an issue or pull request on [${REPO} GitHub].`, "",
    ...HUB_FIGURE, "",
    "== Measures ==", "",
    `{| class="wikitable sortable" style="font-size:92%"`, `! Identifier !! Measure !! What it answers !! Variants !! Recommended variant !! Direction`];
  for (const me of measures) {
    const rec = variantsOf(me).filter(v => m.isTrue(v, WFM + "recommended")), dir = m.direction(me);
    out.push(`|-`, `| ${code(me)} || [[${measurePage(me)}|${m.label(me)}]] || ${esc(one(me, SKOS + "definition"))} || ${variantsOf(me).length} || ${rec.length ? rec.map(v => L(v, `${esc(m.label(v).replace(/^[^:]+:\s*/, ""))} (${id(v)})`)).join("; ") : "None"} || ${dir ? m.label(dir) : ""}`);
  }
  out.push("|}", "", "== Layers ==", "", `{| class="wikitable" style="font-size:92%"`, `! Layer !! Contents !! Terms`,
    `|-`, `| [[${PAGES.time}]] || The partition of paid time that time-based measures are built from || ${m.components.length}`,
    `|-`, `| [[${PAGES.counts}]] || Contact counts and the thresholds that split them || ${m.counts.length + m.durations.length + n("Parameter")}`,
    `|-`, `| [[${PAGES.things}]] || Agent, queue, skill, interval, schedule and how they relate || ${n("EntityType") + n("Relationship")}`,
    `|-`, `| [[${PAGES.channels}]] || Voice, chat and asynchronous work || ${n("Channel")}`,
    `|-`, `| Measures (above) || Measures and their variants || ${measures.length + variants.length}`,
    `|-`, `| Published definitions || Readings of public glossaries and guides, mapped to variants || ${defs.length}`, "|}", "",
    "== Status ==", "",
    `Pre-release. Every term is a draft until version 0.1 is tagged; identifiers become permanent at that point. These pages were generated from source hash <code>${commit}</code>.`, "",
    "== See also ==", "", "* [[Ontology]]", "* [[Taxonomy]]", "* [[Knowledge Graph]]", "* [[Ontology Tools and Standards]]",
    `* [${REPO} wfmlabsorg/wfm-ontology on GitHub]: source files, checks, Turtle and JSON-LD downloads`,
    `* [${BUILDER} WFM Ontology Builder]: a browser tool for adopting these terms, choosing the variant your operation computes for each measure, and exporting the result as files`,
    "", `[[Category:WFM Ontology| ]]`);
  return out.join("\n") + "\n";
}

// ---- Write -------------------------------------------------------------------
const pages = new Map<string, string>([
  [HUB, hubWiki()],
  ...measures.map(me => [measurePage(me), measureWiki(me)] as [string, string]),
  [PAGES.time, quantityWiki(PAGES.time, "time", `The components of paid time. Each is part of exactly one larger component, so together they form a single nested partition: no minute is counted twice. Time-based measures name their numerator and denominator in these components, which is what makes two variants comparable or not.`)],
  [PAGES.counts, quantityWiki(PAGES.counts, "count", `Counts of contacts, such as offered, answered and abandoned, and the parameters, such as the service-level threshold, that split them. Count-based measures name their parts in these terms.`)],
  [PAGES.things, thingsWiki()],
  [PAGES.channels, channelsWiki()],
]);
const file = (t: string) => t.replace(/^WFM Ontology\/?/, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "index";
const files = new Map([...pages].map(([t, w]) => [`dist/wiki/${file(t)}.wikitext`, w]));
const index = "title\tfile\n" + [...pages.keys()].map(t => `${t}\tdist/wiki/${file(t)}.wikitext`).join("\n") + "\n";
files.set("dist/wiki/pages.tsv", index);

// Every term with a page, as the address its permanent identifier forwards to. A measure is the
// top of its own page; every other term is its anchor on the page that holds it.
const wikiUrl = (page: string) => WIKI + encodeURI(page.replace(/ /g, "_"));
const addresses: Record<string, string> = {};
for (const t of [...new Set(m.store.getSubjects(null, null, null).map((s: any) => s.value as string))].filter(s => /^WFM-\d{4}$/.test(id(s))).sort()) {
  const p = pageOf(t); if (!p) continue;
  addresses[id(t)] = has(t, "Measure") ? wikiUrl(p) : `${wikiUrl(p)}#${id(t)}`;
}
const ADDR = "docs/addresses.json";
const addrJson = JSON.stringify({ hub: wikiUrl(HUB), terms: addresses }, null, 2) + "\n";

if (process.argv.includes("--check")) {
  const existing = existsSync("dist/wiki") ? readdirSync("dist/wiki").map(f => `dist/wiki/${f}`) : [];
  const stale = [...files].filter(([f, w]) => !existsSync(f) || readFileSync(f, "utf8") !== w).map(([f]) => f);
  const extra = existing.filter(f => !files.has(f));
  if (!existsSync(ADDR) || readFileSync(ADDR, "utf8") !== addrJson) { console.error(`${ADDR} is out of date. Run: bun run wiki`); process.exit(1); }
  if (!existsSync("dist/wiki")) { console.log(`✓ ${ADDR} is up to date (${Object.keys(addresses).length} terms); dist/wiki not built`); process.exit(0); }
  if (stale.length || extra.length) { console.error(`dist/wiki is out of date (${[...stale, ...extra].join(", ")}). Run: bun run wiki`); process.exit(1); }
  console.log(`✓ dist/wiki is up to date (${pages.size} pages)`);
} else {
  rmSync("dist/wiki", { recursive: true, force: true });
  mkdirSync("dist/wiki", { recursive: true });
  for (const [f, w] of files) writeFileSync(f, w);
  writeFileSync(ADDR, addrJson);
  console.log(`✓ dist/wiki: ${pages.size} pages from source ${commit}; ${ADDR}: ${Object.keys(addresses).length} terms`);
}
