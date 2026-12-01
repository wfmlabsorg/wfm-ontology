// Harvests raw material for the ontology from the public WFM Labs wiki.
// Usage: bun tools/harvest-wiki.ts
// Output is source material in harvest/, not the ontology itself. Re-run to refresh.
const API = "https://wiki.wfmlabs.org/w/api.php";
const PAGE = (t: string) => "https://wiki.wfmlabs.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
const SEED = /shrink|occupan|utiliz|handle time|adherence|conformance|service level|abandon|glossar|definition|metric|time accounting|activity code|agent state|forecast accuracy|attrition|concurrency|terminolog/i;

async function get(params: string) {
  const r = await fetch(`${API}?format=json&formatversion=2&${params}`, { headers: { "User-Agent": "wfm-ontology-harvest" } });
  if (!r.ok) throw new Error(`${r.status} ${params}`);
  return r.json();
}
async function list(listName: string, prefix: string, extra: string) {
  const out: any[] = []; let cont = "";
  for (;;) {
    const r = await get(`action=query&list=${listName}&${prefix}namespace=0&${prefix}limit=500&${extra}${cont}`);
    out.push(...r.query[listName]);
    if (!r.continue) return out;
    cont = `&${prefix}continue=` + encodeURIComponent(r.continue[`${prefix}continue`]);
  }
}
async function text(title: string): Promise<string> {
  const r = await get(`action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encodeURIComponent(title)}`);
  const content = r.query.pages[0]?.revisions?.[0]?.slots?.main?.content;
  if (!content) throw new Error(`No readable content for "${title}"; nothing was written for it`);
  return content;
}
const plain = (s: string) => s.replace(/<ref[^>]*>[\s\S]*?<\/ref>|<ref[^>]*\/>/g, "").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/'{2,}/g, "").replace(/<\/?code>/g, "").replace(/\s+/g, " ").trim();
const csv = (rows: string[][]) => rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(",")).join("\n") + "\n";

// 1. Seed pages: articles whose titles name a measure, a time concept or a definitions tool.
const titles: string[] = (await list("allpages", "ap", "apfilterredir=nonredirects")).map(p => p.title);
// The ontology's own generated pages are never harvested: the ontology must not cite itself.
const seeds = titles.filter(t => SEED.test(t) && !/^WFM Ontology(\/|$)/.test(t)).sort();
await Bun.write("harvest/seed-pages.csv", csv([["title", "url"], ...seeds.map(t => [t, PAGE(t)])]));

// 2. Redirects: each is a name people use for something the wiki files under another title.
const reds = await list("allredirects", "ar", "arprop=title|ids");
const map: [string, string][] = [];
for (let i = 0; i < reds.length; i += 50) {
  const r = await get(`action=query&redirects=1&pageids=${reds.slice(i, i + 50).map(x => x.fromid).join("|")}`);
  for (const x of r.query.redirects ?? []) map.push([x.from, x.to]);
}
map.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]));
await Bun.write("harvest/redirects.csv", csv([["alternative_name", "wiki_title"], ...map]));

// 3. Glossary: one row per defined term.
const gl = await text("WFM Glossary");
const terms: string[][] = [];
for (const line of gl.split("\n")) {
  const m = line.match(/^;\s*(.+?)\s+:\s+(.*)$/);
  if (!m) continue;
  const link = m[1].match(/\[\[([^\]|]+)/)?.[1] ?? "";
  const label = plain(m[1]);
  const paren = label.match(/^(.*?)\s*\((.+)\)$/);
  let name = label, alt = "";
  if (paren) [name, alt] = paren[1].length <= paren[2].length ? [paren[2], paren[1]] : [paren[1], paren[2]];
  terms.push([name, alt, plain(m[2]), link ? PAGE(link) : ""]);
}
if (!terms.length) throw new Error("WFM Glossary parsed to zero terms; glossary-terms.csv left as it was");
await Bun.write("harvest/glossary-terms.csv", csv([["term", "abbreviation_or_alternative", "definition_as_published", "wiki_page"], ...terms]));

// 4. Time tiers from the Agent Time Accounting Model.
const atam = await text("Agent Time Accounting Model");
const tiers: string[][] = [];
for (const line of atam.split("\n")) {
  const m = line.match(/^\|\s*'''(\d)\.\s*(.+?)'''\s*\|\|(.*)$/);
  if (!m) continue;
  const cells = m[3].split("||").map(plain);
  tiers.push([m[1], m[2], cells[0] ?? "", cells[1] ?? "", cells[2] ?? ""]);
}
if (!tiers.length) throw new Error("Agent Time Accounting Model parsed to zero tiers; time-tiers.csv left as it was");
await Bun.write("harvest/time-tiers.csv", csv([["tier", "name", "holds", "instrument_class", "leaves_before_next_tier"], ...tiers]));

console.log(`articles ${titles.length} · seed pages ${seeds.length} · redirects ${map.length} · glossary terms ${terms.length} · time tiers ${tiers.length}`);
