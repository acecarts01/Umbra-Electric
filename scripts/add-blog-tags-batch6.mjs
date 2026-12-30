// Tags from live Semrush Keyword Magic Tool pulls (US database), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const TAGS = {
  'best-electric-dirt-bikes-for-farm-ranch-trail-work': ['electric farm bike', 'electric farm bikes', 'farm electric bike', 'electric farm quad bike', 'electric dirt bike for trail riding', 'best electric dirt bike for trail riding', 'electric dirt bike trail riding', 'electric trail dirt bike', 'electric dirt bike trails', 'electric bike for farm'],
  'stark-varg-vs-ktm-freeride-e-xc': ['stark varg vs ktm 450', 'ktm freeride vs stark varg', 'ktm 450 vs stark varg', 'stark varg vs 450', 'stark varg vs surron', 'stark varg vs gas bike', 'stark varg vs ultra bee', 'stark varg weight vs 450', 'stark varg ex vs mx', 'stark varg ex vs sm'],
  'electric-dirt-bike-battery-warranty-and-degradation-explained': ['ebike battery warranty', 'bosch ebike battery warranty', 'ebike battery life', 'average ebike battery life', 'ebike battery life expectancy', 'how to extend ebike battery life', 'life span of ebike battery', 'life of ebike battery', 'ebike battery life calculator', 'ebikes battery life'],
  'electric-dirt-bike-resale-value-what-actually-holds-up': ['used electric dirt bike', 'used electric dirt bikes', 'used electric dirt bikes for sale', 'used electric dirt bike for sale', 'electric dirt bike used', 'used electric dirt bike for adults', 'used electric dirt bikes for adults', 'electric dirt bike used for sale', 'used electric dirt bikes near me', 'ebike resale value'],
  'why-electric-dirt-bikes-are-quieter-and-why-that-matters': ['quiet electric dirt bike', 'are electric dirt bikes quiet', 'are electric dirt bikes loud', 'silent electric dirt bike', 'silent dirt bike', 'quiet dirt bike', 'quiet dirt bikes', 'how to make a dirt bike quieter', 'how to make dirt bike quieter', 'how to make your dirt bike quieter'],
  'how-much-weight-can-an-electric-dirt-bike-actually-carry': ['electric dirt bike weight limit', 'dirt bike weight limit', 'electric dirt bike weight', 'stark electric dirt bike weight', 'ktm electric dirt bike weight', 'stark varg electric dirt bike weight', 'best electric dirt bike for large adults', 'best full size electric dirt bike for adults', 'light weight electric dirt bike', '250 dirt bike weight limit'],
  'off-road-gear-guide-what-actually-protects-you': ['dirt bike riding gear', 'riding gear dirt bike', 'riding gear for dirt bikes', 'womens dirt bike riding gear', 'youth dirt bike riding gear', 'kids dirt bike riding gear', 'dirt bike riding gear combo', 'mens dirt bike riding gear', 'trail riding gear dirt bike', 'dirt bike riding gear for youth'],
  'electric-dirt-bike-insurance-what-riders-get-wrong': ['electric dirt bike insurance', 'insurance for electric dirt bike', 'do you need insurance for an electric dirt bike', 'electric dirt bike insurance cost', 'ebike insurance', 'ebike insurance cost', 'ebike insurance coverage', 'how to insure an ebike', 'ebike theft insurance', 'do ebikes need insurance'],
  'street-legal-electric-motorcycles-vs-off-road-only-models': ['street legal electric motorcycle', 'electric motorcycle street legal', 'electric street legal motorcycle', 'street legal electric motorcycles', 'street legal electric motorcycle for adults', 'electric motorcycle for adults street legal', 'best street legal electric motorcycle', 'are electric motorcycles street legal', 'electric dual sport motorcycle street legal', 'street legal electric motorcycle no license'],
  'ebike-theft-prevention-the-locks-that-actually-work': ['ebike lock', 'ebike locks', 'best ebike lock', 'best ebike locks', 'best bike lock for ebike', 'best lock for ebike', 'best locks for ebikes', 'bike locks for ebikes', 'ebike lock with alarm', 'best bike locks for ebikes'],
};
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const [slug, tags] of Object.entries(TAGS)) {
  const p = posts.find((x) => x.slug === slug);
  if (!p || p.tags || new Set(tags).size !== 10) throw new Error(`bad entry ${slug}`);
  p.tags = tags;
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('tagged', Object.keys(TAGS).length);
