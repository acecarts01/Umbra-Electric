// One-off (2026-12-26), owner-approved: merge Mosh/Cty Evo into one MOSH/CTY (Gen 2) listing at Serial 1's own $2,499,
// Rush/Cty Step-Thru to $2,999, and update every count, median and comparison that depended on them.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
let P = rd('products.json'); const T = rd('posts.json'), C = rd('categories.json'), B = rd('brands.json'), R = rd('redirects.json');
const errs = [], g = s => P.find(p => p.slug === s) || errs.push('no product ' + s);
const SKIP = new Set(['slug', 'sku', 'images', 'image']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push(o.slug + ' :: ' + a.slice(0, 90)); } };
const OLD = '/product/serial-1-mosh-cty-evo/', KEEP = '/product/serial-1-mosh-cty/';

g('serial-1-mosh-cty-evo'); P = P.filter(p => p.slug !== 'serial-1-mosh-cty-evo');
if (!R.some(r => r.from === OLD)) R.push({ from: OLD, to: KEEP });

// ---- the merged listing
let p = g('serial-1-mosh-cty'); p.name = 'Serial 1 MOSH/CTY (Gen 2)'; p.price = 2499;
p.supportingKeywords = ['long range electric bike', ...p.supportingKeywords.filter(k => k !== p.primaryKeyword)];
p.specs = { weight: '48.3 lbs (21.9 kg), size L', motorPower: 'Brose S Mag mid-drive, 90 Nm (66 lb-ft) torque', battery: '529Wh, removable', topSpeed: '20 mph pedal-assist', range: '35-105 mi (manufacturer estimate)', chargeTime: '4.7 hours (full), 2.6 hours (75%)', drivetrain: 'Single-speed Gates Carbon belt', brakes: 'TRP hydraulic disc, 203 mm rotors', tires: 'Schwalbe Super Moto-X, 27.5 x 2.8 in', frame: 'Hydroformed aluminum', weightLimit: '280 lbs, including bike and cargo' };
p.description = 'The Serial 1 MOSH/CTY (Gen 2) is a moto-styled commuter at $2,499 with a 90 Nm Brose mid-drive, a removable 529Wh battery and a quiet belt drive.';
p.fullDescription = `The MOSH/CTY (Gen 2) is Serial 1's stripped-down city bike, priced at $2,499. Serial 1 began as Harley-Davidson's electric bike project, and you can see that in the low frame, the wide 2.8-inch tires and the light built into the front of the frame.

It's a simple bike to live with. A Gates Carbon belt replaces the chain, so there's no oil on your trousers and very little to maintain. There's only one gear, and the Brose mid-drive makes up for that with 90 Nm of torque, which gets you moving quickly from traffic lights and up most city hills. Assistance runs to 20 mph. Hydraulic disc brakes with 203 mm rotors handle the stopping.

The 529Wh battery sits inside the frame and comes out for charging. Serial 1 estimates 35 to 105 miles per charge, depending on ride mode and terrain, and a full charge takes about 4.7 hours. The bike weighs 48.3 pounds in size large and has a total weight limit of 280 pounds, including the bike itself.

It's the lowest-priced of the three Serial 1 bikes we carry. The Rush/Cty Step-Thru is $2,999 and the Rush/Cty is $3,800, and both suit riders who want automatic gearing or a bike set up for daily commuting. If you'd rather have conventional gears, look at the Trek Allant+ 7 at $3,500.

At $2,499 it ships free to the United States, Europe or worldwide, and paying with BTC or USDT saves 10%. Our team confirms your size, color and current stock by email before you pay.`;
p.faqs = [
  { q: 'How do I confirm stock and pricing before ordering the MOSH/CTY?', a: 'Our team confirms your size, color, stock and warranty terms by email before your order is finalized. Email is our primary ordering channel, with WhatsApp available as a secondary option.' },
  { q: 'Does the MOSH/CTY ship to Europe?', a: "Yes, it ships to the United States, Europe and worldwide. At $2,499 it's over our $2,000 threshold, so shipping is free. Our team confirms delivery timelines once your order is placed." },
  { q: 'How does the MOSH/CTY compare to the Trek Allant+ 7?', a: 'The MOSH/CTY is $2,499 and the Allant+ 7 is $3,500. The MOSH/CTY is a single-speed with a belt drive, wide tires and moto-inspired styling. The Allant+ 7 is a more conventional commuter with gears, which helps on long hills.' },
  { q: 'Does the MOSH/CTY have gears?', a: "No. It's a single-speed with a Gates Carbon belt, which keeps it quiet and low maintenance. The 90 Nm Brose motor does the work on starts and hills. If your commute is very hilly, a geared bike may suit you better." },
  { q: 'Can I take the battery out to charge it?', a: 'Yes. The 529Wh battery is removable, so you can charge it indoors while the bike stays locked up. It reaches 75% in about 2.6 hours and is full in about 4.7 hours.' },
  { q: 'What warranty applies to the MOSH/CTY?', a: 'It is covered under the manufacturer warranty. Our team confirms the current terms by email before your order is finalized.' },
];

// ---- the other two Serial 1 bikes
p = g('serial-1-rush-cty-step-thru'); p.price = 2999;
rep(p, ["The step-through version of Serial 1's Rush/Cty, priced identically at $3,800, carrying", "The step-through version of Serial 1's Rush/Cty at $2,999, carrying"],
  ['Serial 1 charges no premium for the step-through frame — the Rush/Cty Step-Thru matches the standard Rush/Cty exactly at $3,800, so the choice is purely about geometry.', 'The Rush/Cty Step-Thru is $2,999, which is $801 less than the standard Rush/Cty at $3,800. The step-through carries a 529Wh battery and the standard bike carries 706Wh, so the choice comes down to an easier-mount frame and a lower price, or more battery.'],
  ["It's a close price match to the Specialized Turbo Vado SL 5.0 at $4,500 — both premium", "It's often compared with the Specialized Turbo Vado SL 5.0 at $4,500 — both premium"], ['though the Rush/Cty comes in $700 lower', 'though the Step-Thru comes in $1,501 lower'],
  ["At $3,800, it's well above", "At $2,999, it's above"], ["It's $3,800, matching the standard Rush/Cty.", "It's $2,999, against $3,800 for the standard Rush/Cty."],
  ['Search demand around rush cty reflects how well recognized the Rush/Cty name is, and the step-through version sits close in price to the Specialized Turbo Vado SL 5.0 — both premium', 'The Step-Thru is $2,999 and the Specialized Turbo Vado SL 5.0 is $4,500. The Vado SL 5.0 is lighter and sportier, while the Step-Thru is easier to get on and off. Both are premium'],
  ['carrying the same mid-tier commuter positioning as the standard Rush/Cty, just with', 'keeping the character of the standard Rush/Cty, just with'], ['It carries the same mid-tier commuter positioning as the standard Rush/Cty, just with', 'It keeps the character of the standard Rush/Cty, just with']);
p = g('serial-1-rush-cty');
rep(p, ["Serial 1's mid-tier moto-styled commuter at $3,800, priced below the brand's own Mosh/Cty models and often", "Serial 1's moto-styled commuter at $3,800 with a 706Wh battery, the top Serial 1 model we carry and often"],
  ["The Rush/Cty sits below Serial 1's Mosh/Cty ($5,000) and Mosh/Cty Evo ($5,500) at $3,800, making it the more accessible entry into the brand's Harley-Davidson-heritage commuter lineup while still carrying the same moto-inspired styling. It's a mid-tier electric commuter bike built", "The Rush/Cty is the top Serial 1 model we carry at $3,800, above the Rush/Cty Step-Thru ($2,999) and the MOSH/CTY (Gen 2) ($2,499). Its 706Wh battery is the largest of the three, and it shares the brand's Harley-Davidson heritage and moto-inspired styling. It's a premium electric commuter bike built"],
  ['in a mid-tier electric commuter bike package', 'in a premium electric commuter bike package'], ['over entry-level commuter bikes, at a similar price point.', 'over entry-level commuter bikes. The Rush/Cty is $3,800 and the Allant+ 9S is $5,000.']);

// ---- category count and median ($2,299 -> $2,149, 29 -> 28)
for (const x of P) if (x.category === 'electric-commuter-bikes') mapStr(x, s => s.replaceAll('$2,299 median', '$2,149 median').replaceAll('29-bike', '28-bike').replaceAll('29-model', '28-model').replaceAll('all 29 ', 'all 28 '));
rep(g('segway-myon'), ["sits right at this category's $2,149 median", "sits just above this category's $2,149 median"]);
rep(g('electric-bike-company-model-r'), ["Both are mid-tier picks in this category's $2,149 median range", "Both are mid-tier picks a little above this category's $2,149 median"]);
rep(g('electric-bike-company-model-s'), ["priced $900 above the Model R and $900 above the category's own median of $2,299", "priced $700 above the Model R and $1,050 above the category's own median of $2,149"]);
rep(g('trek-fxplus-2'), ["it's just above this category's", "it's above this category's"]);
rep(g('aventon-pace-500-3-step-through'), ['than to the $5,500 Serial 1 Mosh/Cty Evo at the top of the range', 'than to the $5,000 Trek Allant+ 9S at the top of the range']);
rep(g('ride1up-turris'), ["roughly $4,400 below the category's most expensive model, the Serial 1 Mosh/Cty Evo", "about $3,900 below the category's most expensive model, the Trek Allant+ 9S"]);
rep(g('specialized-turbo-como-sl-5-0'), ['Both the Turbo Como SL 5.0 and the Serial 1 Mosh/Cty Evo ($5,500) sit at the high end of what we carry in electric commuter bikes — premium electric bike brands with more range and higher-spec components than their entry siblings, though the Serial 1 runs $1,000 higher while carrying its own distinct moto-inspired styling', 'Both the Turbo Como SL 5.0 and the Serial 1 Rush/Cty ($3,800) sit at the high end of what we carry in electric commuter bikes — premium electric bike brands with higher-spec components than their entry siblings, though the Serial 1 costs $700 less while carrying its own distinct moto-inspired styling'],
  ['compare to the Serial 1 Mosh/Cty Evo?', 'compare to the Serial 1 Rush/Cty?'], ['Both the Turbo Como SL 5.0 and the Serial 1 Mosh/Cty Evo sit at the high end of what we carry in electric commuter bikes — premium electric bike brands with more range and higher-spec components', 'Both the Turbo Como SL 5.0 and the Serial 1 Rush/Cty sit at the high end of what we carry in electric commuter bikes — premium electric bike brands with higher-spec components']);
rep(g('trek-allantplus-9s'), ['priced $1,500 above the Allant+ 7 and matching the Serial 1 Mosh/Cty in price exactly', 'priced $1,500 above the Allant+ 7 and the highest price in our commuter category'], [', close to the top of the range.', '.'],
  ['It sits close in price to the Serial 1 Rush/Cty at $3,800 as well — both', 'Riders often compare it with the Serial 1 Rush/Cty at $3,800 — both'], ['The Allant+ 9S sits close in price to the Serial 1 Rush/Cty — both', 'The Allant+ 9S is $5,000 and the Serial 1 Rush/Cty is $3,800. Both']);
for (const c of C) { const n = P.filter(x => x.category === c.slug).length; if (c.count !== n) { c.metaDescription = c.metaDescription.replace(`— ${c.count} curated`, `— ${n} curated`); console.log(c.slug, c.count, '->', n, c.metaDescription); c.count = n; } }
for (const o of [...P, ...T, B['Serial 1']]) mapStr(o, s => s.replaceAll(OLD, KEEP));

// ---- leftovers
const med = (() => { const a = P.filter(x => x.category === 'electric-commuter-bikes').map(x => x.price).sort((x, y) => x - y); return [a.length, (a[13] + a[14]) / 2, a.at(-1)]; })(); console.log('commuter', med, 'bikes', P.filter(x => x.category !== 'gear-accessories').length, 'total', P.length);
if (med[0] !== 28 || med[1] !== 2149) errs.push('median ' + med);
const all = JSON.stringify([P, T, C, B]); for (const re of [/Cty Evo/gi, /mosh-cty-evo/g, /\$2,299 median/g, /median of \$2,299/g, /\$5,000\) and Mosh/g]) for (const m of all.matchAll(re)) errs.push('LEFT ' + all.slice(m.index - 80, m.index + 60));
for (const x of P) if (x.category === 'electric-commuter-bikes') for (const m of JSON.stringify(x).matchAll(/.{30}\b29[ -].{30}/g)) errs.push('29? ' + x.slug + ' ' + m[0]);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
wr('products.json', P); wr('categories.json', C); wr('brands.json', B); wr('posts.json', T); wr('redirects.json', R);
