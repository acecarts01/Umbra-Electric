// One-off (2026-12-24): product specs batch 5 (products 81-100) plus leftovers from fix-listings-and-categories.mjs.
// Sources: docs/product-specs-research.md.
import fs from 'fs';
const F = 'src/data/products.json', P = JSON.parse(fs.readFileSync(F, 'utf8'));
const g = s => P.find(p => p.slug === s) || (() => { throw new Error('no product ' + s); })();
const swap = (o, k, a, b) => { if (!o[k].includes(a)) throw new Error('not found: ' + a); o[k] = o[k].split(a).join(b); };
const SL11 = 'Specialized SL 1.1 mid-drive, 240W, 35 Nm torque', SL12 = 'Specialized SL 1.2 mid-drive, 320W, 50 Nm torque';
const S = {
  'specialized-turbo-vado-sl-4-0': { weight: '34 lbs (size M)', motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: 'up to 80 mi claimed (120 mi with range extender)', chargeTime: '~2.5 hours' },
  'specialized-turbo-vado-sl-5-0': { weight: '33 lbs (size M)', motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: 'up to 80 mi claimed (120 mi with range extender)', chargeTime: '~2.5 hours' },
  'specialized-turbo-como-sl-4-0': { weight: '48.5 lbs', motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: 'up to 62 mi claimed (93 mi with range extender)', chargeTime: '~2.5 hours' },
  'specialized-turbo-como-sl-5-0': { weight: '44-47 lbs (claimed vs. tested)', motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: '35-75 mi (tested estimate)', chargeTime: '~2.5 hours' },
  'specialized-turbo-creo-sl-comp-carbon': { weight: '~30 lbs', motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: 'up to 80 mi claimed (120 mi with range extender)', chargeTime: '~2.5 hours' },
  'specialized-turbo-creo-sl-expert-evo': { motorPower: SL11, battery: '320Wh', topSpeed: '28 mph (Class 3)', range: 'up to 80 mi claimed (120 mi with range extender)', chargeTime: '~2.5 hours' },
  'specialized-turbo-kenevo-expert': { weight: '55 lbs (size S4)', motorPower: 'Specialized 2.2 mid-drive, 565W peak, 90 Nm torque', battery: '700Wh', topSpeed: '20 mph (Class 1)' },
  'specialized-turbo-kenevo-sl-expert': { weight: '42.8 lbs (tested)', motorPower: SL11, battery: '320Wh', topSpeed: '20 mph (Class 1)' },
  'specialized-turbo-levo-sl-comp-carbon': { weight: '40.9 lbs (size S4)', motorPower: SL12, battery: '320Wh', topSpeed: '20 mph (Class 1)' },
  'specialized-turbo-levo-sl-expert-carbon': { weight: '40.2 lbs (size S4)', motorPower: SL12, battery: '320Wh', topSpeed: '20 mph (Class 1)' },
  'serial-1-rush-cty': { weight: '~60 lbs', motorPower: 'Brose mid-drive, 250W, 90 Nm torque', battery: '706Wh', topSpeed: '20 mph (Class 1)' },
  'serial-1-rush-cty-step-thru': { weight: '59.5 lbs (size M)', motorPower: 'Brose S Mag mid-drive, 250W, 90 Nm torque', battery: '529Wh', topSpeed: '20 mph (Class 1)', range: '30-90 mi claimed', chargeTime: '~4.7 hours' },
  'ssr-sr-e15-pro': { weight: '159 lbs', motorPower: '15 kW peak', battery: '72V 40Ah (2,880Wh)', topSpeed: '62 mph', range: 'up to 75 mi claimed', chargeTime: '~4 hours', seatHeight: '33.7 in' },
  'ssr-sr-e8-pro': { weight: '159 lbs', motorPower: '8 kW peak', battery: '72V 40Ah (2,880Wh)', topSpeed: '53 mph', range: 'up to 75 mi claimed', chargeTime: '~4 hours', seatHeight: '33.7 in' },
  'stark-varg-ex-street-legal-enduro': { weight: '264 lbs', motorPower: '60 hp or 80 hp, depending on version', battery: '7.2 kWh', range: 'up to 6 hours of riding claimed', chargeTime: '2 hours at 240V, 3.5 hours at 120V' },
  'stark-varg-standard': { weight: '260 lbs (MX 1.2)', motorPower: '60 hp (80 hp on Alpha version)', battery: '7.2 kWh', chargeTime: '2 hours at 240V, 3.5 hours at 120V' },
  'sur-ron-light-bee-x': { weight: '130 lbs (2026 model)', motorPower: '10 kW peak (2026 model)', battery: '72V 35Ah (2026 model)', topSpeed: '50 mph (2026 model)', range: '46 mi at a steady 25 mph', chargeTime: '~2.2 hours (20-80%)', seatHeight: '32.7 in' },
  'sur-ron-storm-bee': { weight: '209 lbs without battery, 279 lbs with battery', motorPower: '22.5 kW peak', battery: '104V 55Ah (5,720Wh)', topSpeed: '68 mph', range: '74 mi at a steady 31 mph', chargeTime: '~4 hours (20-80%)', seatHeight: '37 in' },
};
const bad = Object.keys(S).filter(s => !P.some(p => p.slug === s)); if (bad.length) { console.error('bad slugs', bad, P.filter(p => /stark|sur-ron|levo-sl/.test(p.slug)).map(p => p.slug)); process.exit(1); }
for (const [s, v] of Object.entries(S)) g(s).specs = v;

g('ssr-sr-e15-pro').images = ['ssr-sr-e15-pro-red.webp'];
g('ssr-sr-e8-pro').images = ['ssr-sr-e8-pro-black.webp'];
swap(g('scott-patron-eride-900-tuned').faqs[0], 'q', 'Ransom eRIDE', 'Voltage eRIDE');
for (const k of ['description', 'fullDescription']) { swap(g('aventon-sinch-2-folding'), k, k === 'description' ? 'the median price across' : 'at the exact median of', k === 'description' ? 'near the middle of' : 'near the middle of'); }
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n');
const posts = JSON.parse(fs.readFileSync('src/data/posts.json', 'utf8')); const p = posts.find(x => x.slug === 'best-kids-electric-bikes-under-1500');
console.log(JSON.stringify(p.faqs, null, 1)); console.log(P.filter(p => !p.specs).length, 'without specs');
