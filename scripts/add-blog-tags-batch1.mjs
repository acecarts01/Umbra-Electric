// Tags from live Semrush Keyword Magic Tool pulls (US database), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const TAGS = {
  'how-much-does-it-cost-to-charge-an-ebike': ['how much does it cost to charge an ebike', 'cost to charge an ebike', 'cost to charge ebike', 'cost to charge ebike battery', 'how much does it cost to charge an ebike battery', 'how much does it cost to charge ebike battery', 'how much does it cost to charge ebike', 'how much does an ebike cost to charge', 'electric dirt bike charger', 'how to charge electric dirt bike'],
  'how-to-transport-an-electric-dirt-bike': ['dirt bike transport', 'dirt bike transportation', 'dirt bike transporter', 'transport dirt bike', 'transporting dirt bikes', 'best way to transport a dirt bike', 'how to transport a dirt bike', 'how to transport a dirt bike in a truck bed', 'how to transport a dirt bike on a trailer', 'how to transport a dirt bike without a truck'],
  'cold-weather-riding-tips-electric-bikes': ['ebike cold weather', 'ebikes in cold weather', 'cold weather ebike battery', 'ebike battery cold weather', 'ebike battery in cold weather', 'does cold weather affect ebike battery', 'can you leave ebike battery in cold weather', 'how to ride an ebike in cold weather', 'best ebike for cold weather', 'why does my ebike not work in cold weather'],
  'choosing-the-right-size-electric-mountain-bike': ['ebike size chart', 'ebike size', 'ebike sizes', 'ebike frame size guide', 'ebike frame sizes', 'ebike size calculator', 'ebike size for height', 'electric mountain bike frame size', 'electric mountain bike size guide', 'what are the sizes of electric mountain bikes'],
  'fat-tire-vs-standard-ebike': ['fat tire vs regular tire ebike', 'ebike fat tire vs regular tire', 'fat tire ebike vs regular', 'fat tire vs regular ebike', 'electric bike fat tire vs regular', 'fat tire electric bike vs regular tire', 'fat tire vs mountain bike electric', 'fat tire ebike vs mountain e bike', 'fat tire electric bike vs small tire', 'ebike fat tires vs regular tire'],
  'folding-ebike-buyers-guide': ['folding electric bikes for adults', 'folding electric bike for adults', 'best folding electric bikes for adults', 'electric folding bike for adults', 'lightweight folding electric bike for adults', 'best lightweight folding electric bike for adults', 'folding electric bike for heavy adults', 'small folding electric bike for adults', 'folding electric bike guide', '20 inch folding electric bike for adults'],
  'e-bike-vs-electric-dirt-bike-difference': ['dirt bike vs ebike', 'ebike vs dirt bike', 'ebike vs electric dirt bike', 'electric dirt bike vs ebike', 'ebike vs e dirt bike', 'emtb vs dirt bike', 'emtb vs ebike', 'emtb vs mtb', 'mtb vs emtb', 'sur-ron ebike vs traditional dirt bikes'],
  'throttle-emotos-vs-pedal-assist-emtbs': ['pedal assist vs throttle', 'throttle vs pedal assist', 'pedal assist vs throttle ebike', 'compare pedal assist vs throttle electric bikes', 'electric bike pedal assist vs throttle', 'e bike pedal assist vs throttle', 'ebike pedal assist vs throttle', 'ebike throttle vs pedal assist', 'electric bike throttle vs pedal assist', 'throttle assist vs pedal assist'],
  'how-fast-do-electric-dirt-bikes-go': ['how fast can a electric dirt bike go', 'how fast does an electric dirt bike go', 'how fast do electric dirt bikes go', 'how fast does electric dirt bike go', 'how fast is the fastest electric dirt bike', 'electric dirt bike how fast', 'how fast are electric dirt bikes', 'how fast can an electric dirt bike go', 'how fast is an electric dirt bike', 'how to make an electric dirt bike go faster'],
  'electric-dirt-bike-motor-types-explained': ['electric dirt bike motor', 'electric motor for dirt bike', 'electric dirt bike motors', 'best electric motor for dirt bike', 'electric dirt bike motor kit', 'dirt bike electric motor conversion kit', 'dual motor electric dirt bike', 'electric dirt bike hub motor', 'electric dirt bike motor and battery', 'electric motor dirt bike'],
};
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const [slug, tags] of Object.entries(TAGS)) {
  const p = posts.find((x) => x.slug === slug);
  if (!p || new Set(tags).size !== 10) throw new Error(`bad entry ${slug}`);
  p.tags = tags;
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('tagged', Object.keys(TAGS).length);
