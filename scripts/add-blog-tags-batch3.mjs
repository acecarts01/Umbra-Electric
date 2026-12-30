// Tags from live Semrush Keyword Magic Tool pulls (US database), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const TAGS = {
  'best-electric-dirt-bike-brands-compared': ['electric dirt bike brands', 'best electric dirt bike brands', 'best electric dirt bike brand', 'top electric dirt bike brands', 'all electric dirt bike brands', 'brands of electric dirt bikes', 'electric dirt bike brands list', 'good electric dirt bike brands', 'popular electric dirt bike brands', 'what is the best electric dirt bike brand'],
  'electric-dirt-bike-weight-rider-fit-guide': ['electric dirt bike weight', 'electric dirt bike weight limit', 'stark electric dirt bike weight', 'ktm electric dirt bike weight', 'stark varg electric dirt bike weight', 'light weight electric dirt bike', 'honda electric dirt bike weight', 'alta electric dirt bike weight', 'razor electric dirt bike weight limit', 'dirt bike weight limit'],
  'zero-xb-vs-xe': ['zero xb', 'zero xe', 'zero xb price', 'zero xe price', 'zero xb review', 'zero xe review', 'zero xb top speed', 'zero xe top speed', '2025 zero xe and xb', 'zero xb vs surron'],
  'zero-xe-vs-fx': ['zero xe specs', 'zero xe range', 'zero xe street legal', 'is the zero xe street legal', 'zero fx motorcycle', 'zero fx electric motorcycle', 'zero fx motorcycle for sale', 'zero fx motorcycle price', 'zero fx motorcycle review', 'zero fx electric dual sport motorcycle'],
  'yeti-160e-c2-vs-c3': ['yeti 160e', 'yeti 160e c2', 'yeti 160e c3', 'yeti 160e c1', 'yeti 160e c1 review', 'yeti 160e review', 'yeti 160e specs', 'yeti 160e price', 'yeti 160e range', 'yeti 160e battery'],
  'santa-cruz-heckler-sl-vs-bullit': ['santa cruz heckler sl', 'santa cruz bullit', 'santa cruz heckler sl geometry', 'santa cruz heckler sl weight', 'santa cruz heckler sl c', 'santa cruz bullit ebike', 'santa cruz bullit emtb', 'santa cruz bullit review', 'santa cruz bullit for sale', 'heckler sl ebike'],
  'santa-cruz-heckler-sl-vs-specialized-turbo-levo-sl': ['heckler sl vs levo sl', 'levo sl vs heckler sl', 'levo sl vs', 'levo sl vs turbo levo', 'levo sl vs orbea rise', 'levo sl vs kenevo sl', 'levo sl vs fuel exe', 'heckler sl', 'santa cruz heckler sl stout', 'levo vs levo sl'],
  'pivot-shuttle-vs-yeti-160e': ['pivot shuttle', 'pivot shuttle am', 'pivot shuttle lt', 'pivot shuttle sl', 'pivot shuttle ampd', 'pivot shuttle sl am', 'pivot shuttle am weight', 'yeti 160e', 'yeti 160e review', 'yeti 160e price'],
  'cannondale-moterra-neo-vs-trek-rail': ['cannondale moterra neo', 'cannondale moterra neo 3', 'cannondale moterra neo 4', 'cannondale moterra neo carbon 2', 'cannondale moterra neo s3', 'cannondale moterra neo carbon 1 electric mountain bike', 'trek rail 7', 'trek rail 9.7', 'trek rail 7 gen 3', 'trek rail+ 9.7 gen 5'],
  'trek-rail-7-vs-powerfly-fs-9-9': ['trek rail 7', 'trek rail 7 gen 3', 'trek rail 7 gen 2', 'trek rail 7 emtb', 'trek rail 7 electric mountain bike', 'trek powerfly fs 9', 'trek powerfly fs 9 equipped', 'trek powerfly fs 9 review', 'trek powerfly fs 9 plus', 'trek powerfly 9 fs'],
};
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const [slug, tags] of Object.entries(TAGS)) {
  const p = posts.find((x) => x.slug === slug);
  if (!p || p.tags || new Set(tags).size !== 10) throw new Error(`bad entry ${slug}`);
  p.tags = tags;
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('tagged', Object.keys(TAGS).length);
