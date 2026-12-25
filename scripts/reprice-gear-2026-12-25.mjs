// One-off (2026-12-25), owner-approved: gear prices moved to the low end of the US prices found; Topeak set confirmed to include the rack.
import fs from 'fs';
const F = 'src/data/products.json', P = JSON.parse(fs.readFileSync(F, 'utf8')), errs = [];
const N = { 'thule-easyfold-xt-2-hitch-rack': [600, 1000], 'hiplok-d1000': [200, 300], 'garmin-edge-power-mount-charging-pack': [90, 180], 'leatt-youth-3df-chest-protector': [150, 252], 'bosch-powertube-750wh-battery': [900, 1050], 'stans-notubes-flow-mk4-wheelset': [650, 995], 'kryptonite-ny-fahgettaboudit-chain': [140, 168], 'leatt-3df-50-chest-protector': [180, 219], 'universal-48v-commuter-ebike-battery': [450, 600] };
for (const [s, [a, b]] of Object.entries(N)) {
  const p = P.find(x => x.slug === s); if (!p || p.price !== a) { errs.push(s); continue; } p.price = b;
  const re = new RegExp('\\$' + a + '(?!\\d|,\\d)', 'g'), to = '$' + b.toLocaleString('en-US'); let n = 0;
  const fix = t => t.replace(re, () => (n++, to)); p.description = fix(p.description); p.fullDescription = fix(p.fullDescription); p.faqs.forEach(f => { f.a = fix(f.a); });
  if (!n) errs.push(s + ' no text'); console.log(s, to, n);
}
const t = P.find(x => x.slug === 'topeak-mtx-trunk-bag-rack'), a = 'It pairs a modular rear rack with a matching trunk bag'; if (!t.faqs[0].a.includes(a)) errs.push('topeak');
t.faqs[0].a = t.faqs[0].a.replace(a, 'You get both pieces: a rear rack for the bike and a matching trunk bag that slides onto it. The set pairs a modular rear rack with an expandable 12.3-liter bag');
t.specs = { includes: 'Rear rack and trunk bag', ...t.specs };
if (errs.length) { console.error(errs); process.exit(1); } fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n');
