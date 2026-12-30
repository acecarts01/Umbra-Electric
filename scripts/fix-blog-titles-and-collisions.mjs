// Puts each post's main keyword in its title, and moves two posts off keywords owned by product pages.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const TITLES = {
  'why-electric-dirt-bikes-are-quieter-and-why-that-matters': 'Quiet Electric Dirt Bike: Why the Silence Matters',
  'how-much-weight-can-an-electric-dirt-bike-actually-carry': 'Electric Dirt Bike Weight Capacity: What It Can Carry',
  'off-road-gear-guide-what-actually-protects-you': 'Off-Road Riding Gear Guide: What Actually Protects You',
  'ebike-theft-prevention-the-locks-that-actually-work': 'Best Lock for Electric Dirt Bike Theft Prevention',
  'night-riding-lighting-guide-for-electric-bikes': 'Best Lights for Night Riding Electric Bike Owners',
  'battery-replacement-and-upgrade-guide-for-electric-bikes': 'Ebike Battery Replacement Guide: Replace or Upgrade',
  'off-grid-charging-how-to-charge-an-electric-bike-anywhere': 'Off-Grid Charging Electric Bike Guide: Power Anywhere',
  'riding-gear-by-season-what-changes-and-what-doesnt': 'Seasonal Riding Gear Guide: What Changes, What Doesn’t',
  'commuter-ebike-vs-electric-dirt-bike-which-one-actually-fits-you': 'Commuter Ebike vs Electric Dirt Bike: Which Fits You?',
  'youth-to-adult-crossover-bikes-when-your-kid-outgrows-the-starter-model': 'Youth to Adult Crossover Electric Dirt Bike Guide',
  'gps-and-ride-tracking-for-electric-bikes-worth-it-or-not': 'GPS Tracker for Electric Dirt Bike: Worth It or Not?',
  'new-for-2026-whats-actually-different-on-this-years-models': "New 2026 Electric Dirt Bike Models: What's Different",
  'high-voltage-explained-what-72v-actually-means-for-riders': '72V Electric Dirt Bike Explained: What Voltage Means',
  'electric-dirt-bike-weight-capacity-and-suspension-setup': 'Electric Dirt Bike Suspension Setup and Weight Limits',
  'entry-level-electric-dirt-bikes-what-separates-the-good-ones': 'Best Entry Level Electric Dirt Bike: What to Look For',
  'sur-ron-alternatives-what-youre-actually-trading-off': 'Sur-Ron Alternative Electric Dirt Bike: The Trade-Offs',
  'best-step-through-electric-bikes-for-comfort': 'Step Through Ebike Picks for Comfort (2026)',
  'best-sur-ron-talaria-alternatives-under-5000': 'Surron Alternatives Under $5,000 (2026)',
};
const errs = [];
const get = (slug) => posts.find((p) => p.slug === slug) || errs.push(`missing ${slug}`);
const esc = (s) => [s, s.replace(/&/g, '&amp;'), s.replace(/&/g, '&amp;').replace(/'/g, '&#x27;'), s.replace(/&/g, '&amp;').replace(/'/g, '&#8217;').replace(/’/g, '&#8217;')];

// Step-through post: swap the colliding keyword everywhere in its own copy.
const st = get('best-step-through-electric-bikes-for-comfort');
const swap = (s) => s.replace(/([Ss])tep-through electric bike/g, (_, c) => `${c}tep through ebike`);
st.body = swap(st.body);
st.description = swap(st.description);
st.faqs = st.faqs.map((f) => ({ q: swap(f.q), a: swap(f.a) }));
st.primaryKeyword = 'step through ebike';

// Sur-Ron post: new keyword only where placement is checked.
const sr = get('best-sur-ron-talaria-alternatives-under-5000');
const rep = (s, from, to) => (s.includes(from) ? s.replace(from, to) : (errs.push(`no match: ${from}`), s));
sr.description = rep(sr.description, 'Looking for a Sur-Ron alternative that costs less but still rides like one?', 'Looking for Surron alternatives that cost less but still ride like one?');
sr.body = rep(sr.body, "A Sur-Ron alternative doesn't have to mean a worse bike", "Shopping Surron alternatives doesn't have to mean settling for a worse bike");
sr.body = rep(sr.body, '>Sur-Ron alternative under $5,000: the quick answer</h2>', '>Surron alternatives under $5,000: the quick answer</h2>');
sr.body = sr.body.replace('>Sur-Ron alternative under $5,000: the quick answer</a>', '>Surron alternatives under $5,000: the quick answer</a>');
sr.faqs[0] = { q: 'Why would someone choose Surron alternatives over the original?', a: sr.faqs[0].a };
sr.primaryKeyword = 'surron alternatives';

for (const [slug, title] of Object.entries(TITLES)) {
  const p = get(slug);
  const old = p.title;
  if (title.length > 60) errs.push(`long title ${slug} ${title.length}`);
  const h1 = p.body.match(/<h1([^>]*)>[\s\S]*?<\/h1>/);
  if (!h1) errs.push(`no h1 ${slug}`);
  else p.body = p.body.replace(h1[0], () => `<h1${h1[1]}>${title}</h1>`);
  p.title = title;
  for (const other of posts) for (const v of esc(old)) other.body = other.body.split(`>${v}</a>`).join(`>${title}</a>`);
}
for (const slug of Object.keys(TITLES)) {
  const p = get(slug);
  if (!p.title.toLowerCase().includes(p.primaryKeyword.toLowerCase())) errs.push(`keyword still missing ${slug}`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('fixed', Object.keys(TITLES).length);
