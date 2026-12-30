// Tags from live Semrush Keyword Magic Tool pulls (US database), 2026-12-30.
import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const TAGS = {
  'electric-dirt-bike-watt-hours-explained': ['ebike battery watt hours', 'how to understand watt hours battery ebike', 'ebike battery capacity', 'how to measure ebike battery capacity', 'how to test ebike battery capacity', 'typical ebike battery capacity wh', "what's the largest capacity ebike battery", 'high capacity ebike battery', 'ebike large capacity battery', '2000 watt hour ebike battery'],
  'how-to-ride-an-electric-dirt-bike-beginners-guide': ['how to ride an electric dirt bike', 'how to ride a dirt bike', 'how to ride a dirt bike for beginners', 'learn how to ride a dirt bike', 'how to ride a dirt bike for dummies', 'how hard is it to ride a dirt bike', 'how old do you have to ride a dirt bike', 'how old to ride a dirt bike', 'how to be a better dirt bike rider', 'how to ride a wheelie on a dirt bike'],
  'why-electric-dirt-bikes-are-quiet': ['are electric dirt bikes loud', 'are electric dirt bikes quiet', 'quiet electric dirt bike', 'silent electric dirt bike', 'silent dirt bike', 'quiet dirt bike', 'quiet dirt bikes', 'how to make a dirt bike quieter', 'make dirt bike quieter', 'can you make a dirt bike quieter'],
  'sur-ron-light-bee-x-vs-ultra-bee': ['light bee vs ultra bee', 'ultra bee vs light bee', 'surron ultra bee vs light bee', 'surron light bee vs ultra bee', 'sur ron light bee vs ultra bee', 'sur ron ultra bee vs light bee', 'surron light bee x vs ultra bee', 'light bee x vs ultra bee', 'surron lbx vs ultra bee', 'light bee 2 vs ultra bee'],
  'sur-ron-ultra-bee-vs-storm-bee': ['storm bee vs ultra bee', 'surron storm bee vs ultra bee', 'ultra bee vs storm bee', 'surron ultra bee vs storm bee', 'sur ron ultra bee vs storm bee', 'sur ron storm bee vs ultra bee', 'storm bee surron vs ultra bee', 'storm bee vs stark varg', 'stark varg vs storm bee', 'surron storm bee vs stark varg'],
  'talaria-sting-mx3-vs-sting-r-mx4': ['talaria mx3 vs mx4', 'mx3 vs mx4 talaria', 'talaria mx4 vs mx3', 'talaria sting mx3 vs mx4', 'talaria sting r mx4 vs mx3', 'talaria mx3 vs mx4 vs mx5', 'talaria mx3', 'talaria sting mx3', 'talaria mx3 top speed', 'talaria mx3 specs'],
  'talaria-sting-r-mx4-vs-komodo': ['talaria komodo vs ultra bee', 'surron ultra bee vs talaria komodo', 'talaria komodo vs surron ultra bee', 'talaria komodo vs eride pro sr', 'zero xe vs talaria komodo', 'altis sigma vs talaria komodo', 'talaria dragon vs komodo', 'talaria komodo vs dragon', 'talaria komodo vs stark varg', 'e ride pro sr vs talaria komodo'],
  'segway-xaber-300-vs-talaria': ['segway xaber 300', 'segway xaber 300 electric bike', 'segway xaber 300 performance review', 'segway xaber 300 price', 'segway xaber 300 for sale', 'segway xaber 300 review', 'segway xaber 300 range', 'segway xaber 300 specs', 'segway xaber 300 street legal', 'segway xaber 300 top speed'],
  'stark-varg-vs-varg-ex': ['stark varg ex', 'stark varg ex price', 'stark varg ex top speed', 'stark varg ex range', 'stark varg ex street legal', 'stark varg ex weight', 'stark varg ex review', 'stark varg ex specs', 'is the stark varg ex street legal', 'stark varg alpha ex'],
  'ktm-freeride-e-xc-vs-e-sm': ['ktm freeride e-xc', 'ktm freeride e xc', 'ktm freeride e sm', 'ktm freeride e-sm', 'ktm e freeride sm', 'ktm freeride e sm review', 'ktm freeride e sm specs', 'ktm freeride e sm supermoto', 'ktm freeride e sm top speed', 'ktm freeride e sm price'],
};
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const [slug, tags] of Object.entries(TAGS)) {
  const p = posts.find((x) => x.slug === slug);
  if (!p || p.tags || new Set(tags).size !== 10) throw new Error(`bad entry ${slug}`);
  p.tags = tags;
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
console.log('tagged', Object.keys(TAGS).length);
