// Swaps 16 unsearched main keywords for terms from live Semrush pulls (US), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));

// pairs run in order, case-insensitively, keeping the first letter's case
const C = {
  'why-electric-dirt-bikes-are-quieter-and-why-that-matters': { kw: 'quiet dirt bike', title: 'Quiet Dirt Bike: Why Going Electric Changes Everything',
    pairs: [['quiet electric dirt bike', 'quiet dirt bike']] },
  'how-much-weight-can-an-electric-dirt-bike-actually-carry': { kw: 'dirt bike weight limit', title: 'Dirt Bike Weight Limit: What an Electric One Can Carry',
    pairs: [["Electric dirt bike weight capacity isn't", "An electric dirt bike weight limit isn't"], ['Electric dirt bike weight capacity depends', 'A dirt bike weight limit depends'], ['electric dirt bike weight capacity', 'dirt bike weight limit']] },
  'off-road-gear-guide-what-actually-protects-you': { kw: 'dirt bike riding gear', title: 'Dirt Bike Riding Gear: What Actually Protects You',
    pairs: [['off-road riding gear guide', 'dirt bike riding gear guide']] },
  'ebike-theft-prevention-the-locks-that-actually-work': { kw: 'best ebike lock', title: 'Best Ebike Lock: The Ones That Actually Stop Theft',
    pairs: [['best lock for electric dirt bike', 'best ebike lock for dirt bike']] },
  'night-riding-lighting-guide-for-electric-bikes': { kw: 'ebike lights', title: 'Ebike Lights for Night Riding: A Practical Guide',
    pairs: [['best lights for night riding electric bike use', 'best ebike lights for night riding'], ['best lights for night riding electric bike', 'best ebike lights for night riding']] },
  'battery-replacement-and-upgrade-guide-for-electric-bikes': { kw: 'ebike battery replacement', title: 'Ebike Battery Replacement: Repair, Replace or Upgrade', pairs: [] },
  'off-grid-charging-how-to-charge-an-electric-bike-anywhere': { kw: 'ebike solar charger', title: 'Ebike Solar Charger Guide: Charging Off the Grid',
    pairs: [['Off-grid charging electric bike setups solve', 'An ebike solar charger setup helps solve'], ['an off-grid charging electric bike setup', 'an ebike solar charger setup'], ['any off-grid charging electric bike setup', 'any ebike solar charger setup'], ['Off-grid charging electric bike: the quick answer', 'Ebike solar charger setups: the quick answer'], ['set up off-grid charging electric bike equipment', 'set up an ebike solar charger kit'], ['off-grid charging electric bike', 'ebike solar charger']] },
  'riding-gear-by-season-what-changes-and-what-doesnt': { kw: 'winter dirt bike gear', title: 'Winter Dirt Bike Gear and Beyond: A Season Guide',
    pairs: [['A proper seasonal riding gear guide treats', 'Choosing winter dirt bike gear well means treating'], ['A real seasonal riding gear guide treats', 'Choosing winter dirt bike gear well means treating'], ['Seasonal riding gear guide: the quick answer', 'Winter dirt bike gear and other seasons: the quick answer'], ['What does a good seasonal riding gear guide actually recommend changing?', 'What should change between summer and winter dirt bike gear?'], ['A real seasonal riding gear guide keeps', 'Moving from summer to winter dirt bike gear, keep'], ['A proper seasonal riding gear guide keeps', 'A sensible winter dirt bike gear plan keeps'], ["A genuine seasonal riding gear guide isn't", "Good winter dirt bike gear planning isn't"], ['seasonal riding gear guide', 'winter dirt bike gear plan']] },
  'commuter-ebike-vs-electric-dirt-bike-which-one-actually-fits-you': { kw: 'dirt bike vs ebike', title: 'Dirt Bike vs Ebike: Which One Actually Fits You?',
    pairs: [['commuter ebike vs electric dirt bike', 'dirt bike vs ebike']] },
  'youth-to-adult-crossover-bikes-when-your-kid-outgrows-the-starter-model': { kw: 'electric dirt bikes for youth', title: 'Electric Dirt Bikes for Youth That Grow With the Rider',
    pairs: [['A youth to adult crossover electric dirt bike solves', 'Crossover electric dirt bikes for youth riders solve'], ['A youth to adult crossover electric dirt bike exists', 'A group of crossover electric dirt bikes for youth riders exists'], ['Youth to adult crossover electric dirt bike: the quick answer', 'Crossover electric dirt bikes for youth: the quick answer'], ['What is a youth to adult crossover electric dirt bike?', 'What are crossover electric dirt bikes for youth riders?'], ['A youth to adult crossover electric dirt bike uses power limiting and adjustable ergonomics to grow with a young rider rather than requiring', 'Crossover electric dirt bikes for youth riders use power limiting and adjustable ergonomics to grow with the rider rather than requiring'], ['A youth to adult crossover electric dirt bike uses power limiting and adjustable ergonomics to stay', 'Crossover electric dirt bikes for youth riders use power limiting and adjustable ergonomics to stay'], ['A youth to adult crossover electric dirt bike is', 'Choosing among crossover electric dirt bikes for youth is'], ['youth to adult crossover electric dirt bike', 'crossover electric dirt bikes for youth']] },
  'gps-and-ride-tracking-for-electric-bikes-worth-it-or-not': { kw: 'gps tracker for ebike', title: 'GPS Tracker for Ebike Riding: Worth It or Not?',
    pairs: [['GPS tracker for electric dirt bike', 'GPS tracker for ebike']] },
  'new-for-2026-whats-actually-different-on-this-years-models': { kw: 'best electric dirt bikes 2026', title: "Best Electric Dirt Bikes 2026: What's Actually New",
    pairs: [['New 2026 electric dirt bike models get marketed as bigger', 'Lists of the best electric dirt bikes 2026 often suggest bigger'], ['New 2026 electric dirt bike models get marketed with language that suggests', 'Marketing around the best electric dirt bikes 2026 often suggests'], ['New 2026 electric dirt bike models: the quick answer', 'Best electric dirt bikes 2026: the quick answer'], ['Are new 2026 electric dirt bike models actually different from last year?', 'Are the best electric dirt bikes 2026 actually different from last year?'], ['Some new 2026 electric dirt bike models reflect', 'Some of the best electric dirt bikes 2026 reflect'], ['Among new 2026 electric dirt bike models', 'Among the best electric dirt bikes 2026 has to offer'], ['New 2026 electric dirt bike models are a mix', 'The best electric dirt bikes 2026 has are a mix'], ['new 2026 electric dirt bike models', 'best electric dirt bikes 2026']] },
  'high-voltage-explained-what-72v-actually-means-for-riders': { kw: '72v electric dirt bikes', title: '72V Electric Dirt Bikes Explained: What Voltage Means',
    pairs: [['A 72v electric dirt bike explained plainly:', '72v electric dirt bikes, explained plainly:'], ['A 72v electric dirt bike explained in plain terms comes down', 'Understanding 72v electric dirt bikes comes down'], ['72v electric dirt bike explained: the quick answer', '72v electric dirt bikes explained: the quick answer'], ['What does a 72v electric dirt bike explained simply actually mean?', 'What does voltage actually mean on 72v electric dirt bikes?'], ['A 72v electric dirt bike explained simply:', 'On 72v electric dirt bikes,'], ['With a 72v electric dirt bike explained simply:', 'With 72v electric dirt bikes, the short version is that'], ['A 72v electric dirt bike explained honestly comes down', 'The honest case for 72v electric dirt bikes comes down'], ['72v electric dirt bike explained', '72v electric dirt bikes explained']] },
  'electric-dirt-bike-weight-capacity-and-suspension-setup': { kw: 'dirt bike suspension setup', title: 'Dirt Bike Suspension Setup and Rider Weight Limits',
    pairs: [['An electric dirt bike suspension setup', 'A dirt bike suspension setup'], ['electric dirt bike suspension setup', 'dirt bike suspension setup']] },
  'entry-level-electric-dirt-bikes-what-separates-the-good-ones': { kw: 'electric dirt bike for beginners', title: 'Electric Dirt Bike for Beginners: What to Look For',
    pairs: [['best entry level electric dirt bike', 'best electric dirt bike for beginners']] },
  'sur-ron-alternatives-what-youre-actually-trading-off': { kw: 'cheap surron alternative', title: 'Cheap Surron Alternative: What You Actually Trade Off',
    pairs: [['sur-ron alternative electric dirt bike', 'cheap Surron alternative']] },
};

const errs = [];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const keepCase = (to) => (m) => (/^[A-Z]/.test(m) ? to[0].toUpperCase() + to.slice(1) : /^[a-z]/.test(to) ? to : /^(A|An|GPS|Choosing|Good|Moving|Understanding|Crossover|The|On|With|What|Are|Some|Among|Best|Lists|Marketing|Winter)\b/.test(to) && /^\d/.test(m) === false ? to[0].toLowerCase() + to.slice(1) : to);
for (const [slug, c] of Object.entries(C)) {
  const p = posts.find((x) => x.slug === slug);
  if (!p) { errs.push(`missing ${slug}`); continue; }
  if (posts.some((x) => x !== p && x.primaryKeyword.toLowerCase() === c.kw)) errs.push(`taken ${c.kw}`);
  const run = (s) => c.pairs.reduce((t, [from, to]) => t.replace(new RegExp(esc(from), 'gi'), keepCase(to)), s);
  const oldTitle = p.title;
  p.body = run(p.body);
  p.description = run(p.description);
  p.faqs = p.faqs.map((f) => ({ q: run(f.q), a: run(f.a) }));
  p.body = p.body.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/, (_, a) => `<h1${a}>${c.title}</h1>`);
  p.title = c.title;
  p.primaryKeyword = c.kw;
  if (c.title.length > 60) errs.push(`long title ${slug} ${c.title.length}`);
  const variants = [oldTitle, oldTitle.replace(/&/g, '&amp;'), oldTitle.replace(/'/g, '&#x27;'), oldTitle.replace(/’/g, '&#8217;')];
  for (const other of posts) for (const v of variants) other.body = other.body.split(`>${v}</a>`).join(`>${c.title}</a>`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
for (const [slug, c] of Object.entries(C)) {
  const p = posts.find((x) => x.slug === slug);
  const text = [p.description, p.body.replace(/<nav[\s\S]*?<\/nav>/, ''), ...p.faqs.map((f) => `${f.q} ${f.a}`)].join(' \n ').replace(/<[^>]+>/g, ' \n ');
  console.log(`\n## ${c.kw}`);
  for (const s of text.split(/(?<=[.?!])\s+|\n/)) if (s.toLowerCase().includes(c.kw) && s.length > c.kw.length + 30) console.log(' -', s.trim().slice(0, 150));
}
