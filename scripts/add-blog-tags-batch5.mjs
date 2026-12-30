// Tags from live Semrush Keyword Magic Tool pulls (US database), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const TAGS = {
  'best-electric-gravel-road-bikes-under-6000': ['electric gravel bike', 'electric gravel bikes', 'gravel electric bike', 'gravel electric bikes', 'best electric gravel bike', 'best electric gravel bikes', 'best electric gravel bikes 2026', 'best gravel electric bikes', 'specialized electric gravel bike', 'specialized creo electric gravel bike'],
  'best-electric-commuter-bikes-under-2000': ['best electric commuter bike under 2000', 'electric bike commuter under 2000', 'best electric bikes for commuting under two thousand dollars', 'electric commuter bike under $1500', 'electric bike commuter under $1500', 'electric bikes commuter under 1500', 'electric commuter bike under 1000', 'electric bike commuter under 1000', 'best electric bikes for city commuting under $1000', 'best electric bike for commuting under 1000'],
  'best-step-through-electric-bikes-for-comfort': ['step through ebike', 'step through electric bike', 'step through electric bikes', 'electric step through bike', 'electric step through bikes', 'best step through electric bikes', 'step through cruiser electric bike', 'ebike step through', 'step through fat tire ebike', 'aventon level 3 step through ebike'],
  'best-fat-tire-electric-bikes-under-2000': ['best fat tire ebike under 2000', 'best fat tire ebikes under $2000', 'best fat tire ebikes under $1500', 'best fat tire ebike under 1500', 'best fat tire ebike under 1000', 'fat tire ebike under 1000', 'fat tire ebike under $1000', 'best fat tire ebike under $1000', 'fat tire ebike under 500', 'fat tire ebike under $600'],
  'best-folding-electric-bikes-under-1500': ['best folding electric bike under $1500', 'best folding electric bike under $1000', 'best folding electric bike under 1000', 'folding electric bike under 1000', 'best electric folding bikes under 1000', 'electric folding bike under 1000', 'folding electric bike under $600', 'folding electric bike under $500', 'best folding electric bikes under 500', 'best folding fat tire electric bike under 1000'],
  'best-sur-ron-talaria-alternatives-under-5000': ['surron alternatives', 'surron alternative', 'best surron alternatives', 'best surron alternative', 'cheap surron alternative', 'cheapest surron alternative', 'alternatives to surron', 'best budget surron alternative', 'best surron alternatives 2026', 'surron bike alternative'],
  'how-the-reservation-deposit-works': ['electric dirt bike for sale', 'electric dirt bikes for sale', 'dirt bikes for sale electric', 'electric dirt bike for sale near me', 'electric dirt bikes for sale near me', 'electric dirt bike for adults for sale', 'electric dirt bikes for adults sale', 'electric dirt bike for adults sale', 'ktm electric dirt bike for sale', 'cheap electric dirt bikes for sale'],
  'how-to-buy-an-electric-dirt-bike-online-ordering-guide': ['buy electric dirt bike online', 'where to buy electric dirt bikes online', 'buy stark varg electric dirt bike online', 'buy ebike online', 'buy ebikes online', 'buy an ebike online', 'best place to buy ebikes online', 'where to buy ebikes online', 'ebike buy online', 'ebike online buy'],
  'best-kids-electric-dirt-bikes-under-2000': ['electric dirt bike for kids under $500', 'electric dirt bikes for kids under $500', 'best electric dirt bike for kids under $500', 'electric dirt bike for kids under $300', 'electric dirt bike for kids under $250', 'kids electric dirt bike under $200', 'electric dirt bike for 10 year old', 'electric dirt bike for 12 year old', 'best electric dirt bike for 10 year old', 'best electric dirt bike for 12 year old'],
  'best-kids-electric-bikes-under-1500': ['electric bike for kids under $500', 'best electric bike for kids under $500', 'best electric bikes under 500 for kids', 'electric bike for kids under $300', 'electric bike for kids under $200', 'electric bikes for kids under $200', 'electric bike for kids under $150', 'electric bike for kids under 12', 'electric bikes for kids under 10', 'electric bike for kids under 5000'],
};
// Swap earlier tags that named products or brands we don't carry.
const REPLACE = {
  'electric-commuter-vs-folding-ebike': ['folding commuter ebike', 'folding ebike vs normal ebike', 'folding commuter ebike for sale', 'folding electric bike for adults', 'folding electric bikes for adults', 'best folding electric bikes for adults', 'lightweight folding electric bike for adults', 'best electric commuter bike under 2000', 'electric commuter bike under 1000', 'rad vs aventon folding ebike'],
  'electric-dirt-bike-weight-rider-fit-guide': ['electric dirt bike weight', 'electric dirt bike weight limit', 'stark electric dirt bike weight', 'ktm electric dirt bike weight', 'stark varg electric dirt bike weight', 'light weight electric dirt bike', 'honda electric dirt bike weight', 'best electric dirt bike for large adults', 'best full size electric dirt bike for adults', 'dirt bike weight limit'],
};
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const [group, fresh] of [[TAGS, true], [REPLACE, false]]) {
  for (const [slug, tags] of Object.entries(group)) {
    const p = posts.find((x) => x.slug === slug);
    if (!p || (fresh ? p.tags : !p.tags) || new Set(tags).size !== 10) throw new Error(`bad entry ${slug}`);
    p.tags = tags;
  }
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('tagged', Object.keys(TAGS).length, 'replaced', Object.keys(REPLACE).length);
