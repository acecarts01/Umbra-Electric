// One-off (2026-12-24), owner-approved: remove the Riprock listing, merge four duplicate pairs, correct four prices,
// and update every sentence that depended on them. Redirects for removed URLs live in src/data/redirects.json.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
let P = rd('products.json'); const T = rd('posts.json'), C = rd('categories.json'), B = rd('brands.json'), G = rd('badges.json');
const errs = [], g = s => P.find(p => p.slug === s) || errs.push('no product ' + s), t = s => T.find(p => p.slug === s) || errs.push('no post ' + s);
const SKIP = new Set(['slug', 'sku', 'id']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push((o.slug || o.name || '?') + ' :: ' + a); } };

// 1. removals
const MOVED = {
  'specialized-riprock-comp-e-ages-8-12': '/shop/kids-electric-bikes/',
  'emortal-rogue-mx-01-fat-tire-off-road': '/product/emortal-rogue-mx-01/',
  'juiced-ripcurrent-s-fat-tire': '/product/juiced-ripcurrent-s/',
  'lectric-xp-3-0-fat-tire': '/product/lectric-xp-3-0/',
  'husqvarna-ee-5-youth-adult-crossover': '/product/husqvarna-ee-5-kids/',
};
for (const s of Object.keys(MOVED)) g(s);
P = P.filter(p => !MOVED[p.slug]);
delete G['Lectric XP 3.0 (Fat Tire)'];

// 2. sweeps: adult median and count, kids e-bike median
for (const p of P) {
  if (p.category === 'adult-electric-dirt-bikes') mapStr(p, s => s.replaceAll('$5,250', '$5,299').replaceAll('30-model', '29-model').replaceAll('30-bike', '29-bike'));
  if (p.category === 'kids-electric-bikes') mapStr(p, s => s.replaceAll('$1,199 median', '$1,249 median').replaceAll('five-model', 'four-model').replaceAll('five-bike', 'four-bike'));
}

// 3. EMORTAL, $959
let p = g('emortal-rogue-mx-01'); p.price = 959;
p.description = "At $959, the EMORTAL Rogue MX-01 is the lowest-priced model in our 29-bike adult lineup: a 3,000W mid-drive electric dirt bike with a 37 mph top speed.";
p.fullDescription = `The Rogue MX-01 has the lowest price in our adult electric dirt bike collection at $959. The next step up is the HappyRun G300 Pro at $1,899, and our category median is $5,299, so this is the obvious starting point if you're still deciding whether an electric dirt bike is for you.

It has a 3,000W mid-drive motor with 147 Nm of torque, a 48V 23Ah battery that holds about 1,104Wh, and a top speed of 37 mph. Power arrives instantly and quietly, there's no clutch or gearbox to learn, and there's far less to maintain than on a gas bike. It's slower than a Sur-Ron Light Bee X at $4,400, which many first-time riders will see as a good thing. If you already ride and want more speed, look at the G300 Pro or the $3,499 SSR SR-E8 Pro instead.

The Rogue MX-01 is an off-highway vehicle for private land and trails that allow electric motorcycles. It isn't street-legal without the registration, insurance and licensing your state requires, so check local OHV laws and always wear a helmet and full protective gear. At $959 it's below our $2,000 free-shipping threshold, so shipping to the United States, Europe or worldwide is a flat $248. Paying with BTC or USDT earns a 10% discount. Our team confirms current stock, color and the exact configuration by email before any order is placed.`;
p.faqs[0].a = "The Rogue MX-01 is $959, the lowest price in our adult electric dirt bike collection. Paying in BTC or USDT takes 10% off. It's under our $2,000 free-shipping threshold, so shipping is a flat $248.";
p.faqs[2].a = "It's an entry-level electric dirt bike for riders trying trail riding for the first time who don't want to spend flagship money on their first machine. The 3,000W motor and 37 mph top speed are enough to learn on. Experienced riders will probably want something faster.";
p.faqs[4].a = "The Rogue MX-01 costs $959 and tops out at 37 mph from a 3,000W motor. The SSR SR-E8 Pro costs $3,499 and is faster and more powerful, with an 8 kW peak and a 53 mph top speed. The EMORTAL is the easier, cheaper starting point.";
p.faqs.push({ q: 'Does the EMORTAL Rogue MX-01 ship outside the United States?', a: 'Yes, Umbra Electric ships it to the United States, Europe and worldwide for a flat $248. Add it to an order over $2,000 and shipping is free. Our team confirms exact delivery timing once your order is placed.' });

// 4. HappyRun G300 Pro, $1,899
p = g('happyrun-g300-pro'); p.price = 1899;
p.description = "The HappyRun G300 Pro is a full-size electric dirt bike for adults at $1,899, with a 6,500W peak motor and a 50 mph off-road top speed.";
rep(p, ['priced at $3,999. HappyRun', 'priced at $1,899. HappyRun'],
  ["It also happens to land at the same $3,999 price as the Husqvarna EE 5, though the two serve very different riders: the EE 5 is a small kids' motocross bike, while the G300 Pro is a full-size machine built squarely for adults. Sitting well under our", "It's the second-lowest price in our adult range. Only the $959 EMORTAL Rogue MX-01 costs less, and that bike tops out at 37 mph, while the G300 Pro reaches 50 mph in its off-road mode from a 6,500W peak motor and a 72V 30Ah battery. Sitting far below our"],
  ['It ships free to the US, Europe and worldwide.', "At $1,899 it's just under our $2,000 free-shipping threshold, so shipping to the US, Europe or worldwide is a flat $248 unless you add something else to the order."],
  ['The G300 Pro at $3,999', 'The G300 Pro at $1,899'], ['The G300 Pro is $3,999, with 10% off for paying in BTC or USDT. It clears our $2,000 threshold, so shipping is free.', "The G300 Pro is $1,899, with 10% off for paying in BTC or USDT. It's just under our $2,000 free-shipping threshold, so shipping is a flat $248."],
  ["Europe and worldwide, free on this order since it's over $2,000.", 'Europe and worldwide for a flat $248, or free as part of an order over $2,000.']);

// 5. KTM SX-E 5, $5,799
p = g('ktm-sx-e-5-ages-4-10'); p.price = 5799;
rep(p, ['is the mid-tier benchmark', 'is the benchmark'], ['the SX-E 5 is the mid-tier entry — the bike both the Husqvarna EE 5 Kids and GASGAS MC-E 5 share close mechanical DNA with and are priced to match, all three sitting at $3,199. That makes brand preference and dealer support the real deciding factor between them rather than any meaningful capability gap.', 'the SX-E 5 is the bike both the Husqvarna EE 5 Kids and GASGAS MC-E 5 share close mechanical DNA with. We list it at $5,799, against $5,849 for the Husqvarna and $3,199 for the GASGAS. The three are built on the same basic platform, so compare price, brand preference and dealer support rather than expecting a big gap in what they can do.'],
  ['$3,199 with adjustable', '$5,799 with adjustable'], ['At $3,199 it', 'At $5,799 it'], ['SX-E 5 is $3,199', 'SX-E 5 is $5,799'], ['The SX-E 5 at $3,199', 'The SX-E 5 at $5,799']);
rep(g('ktm-freeride-e-xc-junior'), ['costs $3,199 with us', 'costs $5,799 with us']);

// 6. Husqvarna EE 5 Kids (merged), $5,849
p = g('husqvarna-ee-5-kids'); p.price = 5849;
p.supportingKeywords = p.supportingKeywords.map(k => k === 'electric dirt bike for teens' ? 'youth electric dirt bike' : k);
p.description = "The Husqvarna EE 5 Kids is a small electric motocross bike with six ride modes and an adjustable seat, in the same class as the KTM SX-E 5, at $5,849.";
p.fullDescription = `The Husqvarna EE 5 Kids is Husqvarna's small electric motocross bike for children, not a teen or adult machine. It rolls on 12-inch front and 10-inch rear wheels, weighs about 89 pounds and has a standard seat height of 26.1 inches, so an older teenager or adult will be far too big for it. What it does well is grow with a child: the seat height is adjustable, and six ride modes let a parent start gently and add power as skills build, up to a 5 kW peak. The 907Wh battery charges fully in about 70 minutes, which keeps practice days moving.

It shares close mechanical DNA with the KTM SX-E 5 at $5,799 and the GASGAS MC-E 5 at $3,199, and families often compare the three. Smaller beginners may be better off on the $2,249 KTM SX-E 2 first. For a teenager or adult, look at our full-size electric dirt bikes instead.

Like every off-highway youth machine we carry, the EE 5 Kids is built for private land and track use under direct adult supervision. It isn't street-legal without the registration, insurance and licensing your state may require, so check state OHV laws, and make a properly fitted helmet and full protective gear non-negotiable every time it's ridden. It ships free to the US, Europe and worldwide because it's over our $2,000 threshold, and paying in BTC or USDT earns a 10% discount. Submit an order through our email form or WhatsApp and our team verifies stock and pricing before any payment is taken.`;
rep(p, ['Husqvarna EE 5 Kids is $3,199', 'Husqvarna EE 5 Kids is $5,849'], ['At $3,199 it clears', 'At $5,849 it clears'],
  ["The EE 5 Kids is a $3,199 mid-tier machine sharing DNA with the KTM SX-E 5 platform, aimed at riders who want more adjustable power from the start. The Razor MX350 is a far more accessible entry point at $399 — a good starting point if you're not ready to commit to Husqvarna-level pricing yet.", "They're different kinds of bike. The EE 5 Kids is a $5,849 motocross machine with six ride modes a parent can step up over time. The Razor MX350 is a much simpler $399 bike that Razor rates for ages 13 and up, or 8 and up in its low-speed setting, so it doesn't suit younger children."]);
p.faqs.push({ q: 'What size rider does the Husqvarna EE 5 Kids fit?', a: "It fits children learning motocross. The wheels are 12-inch front and 10-inch rear, and the standard seat height is 26.1 inches with room for adjustment. It's too small for older teens and adults, so send us your child's height if you're not sure." });

// 7. GASGAS (price unchanged, comparisons corrected)
rep(g('gasgas-mc-e-5-ages-4-10'), ["At $3,199, it sits level with the KTM SX-E 5 and Husqvarna EE 5 Kids, both of which share", "We list it at $3,199, against $5,799 for the KTM SX-E 5 and $5,849 for the Husqvarna EE 5 Kids, both of which share"],
  ['is priced at $3,199, the same as the KTM SX-E 5 and Husqvarna EE 5 Kids.', 'is priced at $3,199. The closely related KTM SX-E 5 is $5,799 and the Husqvarna EE 5 Kids is $5,849.'],
  ['Both are mid-tier youth electric dirt bikes priced at $3,199, built for', 'Both are youth electric dirt bikes built for']);

// 8. Juiced RipCurrent S (merged)
p = g('juiced-ripcurrent-s');
p.supportingKeywords = ['electric fat tire bike', 'Juiced Bikes ebike', 'fat tire electric bike for sand', 'fat tire ebike', 'long range electric bike'];
rep(p, ["At $1,799, it's priced right at this category's median, and", "It's also tied with the Aventon Aventure.2 at $1,799, the median price in our seven-model fat-tire range. Choosing between those two usually means weighing Juiced's heavier, power-first ride against Aventon's simpler, dependable-range approach. The wide, low-pressure tires add stability on sand, snow and loose trail, where a standard-width tire loses grip. Because"], ["because it falls under our $2,000", "it falls under our $2,000"]);
rep(p, ["Because it falls", "Because the price falls"]);
p.faqs.push({ q: 'How does the Juiced RipCurrent S compare to the Ride1Up Rift?', a: 'Both are fat tire electric bikes for sand, snow and trail riding, at $1,799 for the RipCurrent S and $1,595 for the Ride1Up Rift. The RipCurrent S is the one to pick for battery size, with about 998Wh on board. Our team can help you compare the ride feel before you order.' });

// 9. Lectric XP 3.0 (merged)
p = g('lectric-xp-3-0');
rep(p, ['Every folding e-bike we carry', "It also rolls on 3-inch-wide tires, wider than a normal commuter tire, so it copes better with gravel, packed sand and light snow, though a full 4-inch fat-tire bike floats better on really loose ground. Every folding e-bike we carry"]);
p.faqs.push({ q: 'Is the Lectric XP 3.0 a fat tire bike?', a: 'Its 20 x 3-inch tires are wider than standard but narrower than the 4-inch tires on bikes like the $1,999 Rad Power Bikes RadRover 6 Plus. That makes it a good folding bike for mixed surfaces. If you mainly ride deep sand or snow, choose one of our 4-inch fat-tire models.' });

// 10. products that quoted the old prices, counts or removed bikes
rep(g('aventon-aventure-2-fat-tire'), ['nine-bike', 'seven-bike'], ['nine-model', 'seven-model']);
rep(g('ride1up-rift'), ['Lectric XP 3.0 (Fat Tire)', 'Lectric XP 3.0']);
rep(g('happyrun-suv-e-bike'), ["At $1,099 it's one of the lowest-priced bikes in our fat-tire range, just above the Lectric XP 3.0 Fat Tire at $999, which folds and weighs less.", "At $1,099 it's the lowest-priced bike in our fat-tire range. The Lectric XP 3.0 costs a little less at $999, but that's a folding bike with narrower 3-inch tires."]);
rep(g('electro-and-co-etm-rtr-pit-bike'), ['EMORTAL Rogue MX-01 at $2,999', 'EMORTAL Rogue MX-01 at $959']);
rep(g('rfn-warrior-pro'), ['EMORTAL Rogue MX-01 at $2,999', 'EMORTAL Rogue MX-01 at $959']);
rep(g('ssr-sr-e8-pro'), ["It's also priced within $500 of the EMORTAL Rogue MX-01 ($2,999) and the HappyRun G300 Pro ($3,999), putting the SR-E8 Pro squarely among", "Only the EMORTAL Rogue MX-01 ($959) and the HappyRun G300 Pro ($1,899) cost less, putting the SR-E8 Pro among"],
  ["sits just above the Rogue MX-01's $2,999, both mid-tier electric dirt bikes for sale built for trail riding rather than racing.", "costs well over the Rogue MX-01's $959, and you get a much faster bike for it: a 53 mph top speed against 37 mph. Both are electric dirt bikes for sale built for trail riding rather than racing."]);
rep(g('segway-xaber-300-black-diamond'), ['slightly above the $5,299 median', 'right at the $5,299 median']);
rep(g('segway-xaber-300-shred-velvet'), ['just above our $5,299 category median', 'right at our $5,299 category median']);
rep(g('talaria-sting-r-mx4'), ['right in the middle of our 29-model', 'close to the middle of our 29-model'], ['right in the middle of our adult range', 'close to the middle of our adult range']);
rep(g('tork-base-model-72v-16-8kw'), ['sits almost exactly on our $5,299 category median', 'sits a little below our $5,299 category median']);
rep(g('trek-precaliberplus-24-ages-8-12'), ["Also sized for ages 8-12 but $200 less than the Specialized Riprock Comp e, the Trek Precaliber+ 24 steps up", 'Sized for ages 8-12 and priced at $999, the Trek Precaliber+ 24 steps up'],
  ["it sits almost exactly at the middle of our four-model kids lineup and, sized for the same ages 8-12 as the Specialized Riprock Comp e, comes in $200 cheaper than that mountain-style alternative — a meaningful difference if your child hasn't settled on trail riding specifically.", "it's the second-lowest price in our four-model kids lineup, $500 below the Woom UP 5 at $1,499, which covers a similar age range — a meaningful difference if you expect your child to outgrow the bike in a couple of seasons."]);
rep(g('trek-precaliberplus-20-ages-6-10'), [', and the most affordable at $799. as the most accessible price point.', ', and the most affordable at $799.']);
rep(g('woom-up-5-ages-7-11-24'), ['is priced at $1,499 — above the Specialized Riprock Comp e.', 'is priced at $1,499.'], ["It's the comparison point the brand itself draws against the Specialized Riprock Comp e and Trek Precaliber+ line — different design philosophies aimed at the same age range.", 'Parents often compare it with the Trek Precaliber+ line, which has a different design philosophy aimed at the same age range.']);

// 11. categories and brands: counts from the data
for (const c of C) { const n = P.filter(x => x.category === c.slug).length; if (c.count !== n) { c.metaDescription = c.metaDescription.replace(`— ${c.count} curated`, `— ${n} curated`); console.log(c.slug, c.count, '->', n, '|', c.metaDescription.length); c.count = n; } }
rep(B.EMORTAL, ["EMORTAL's Rogue MX-01 comes in a standard electric dirt bike build and a fat tire off-road variant, both aimed at riders comparing entry-flagship options against Sur-Ron. Check price, specs and top speed on either version, with worldwide shipping available.", "EMORTAL's Rogue MX-01 is an entry-level electric dirt bike with a 3,000W mid-drive motor, aimed at riders who want to try off-road riding without paying Sur-Ron money. Check price, specs and top speed here, with worldwide shipping available."]);
B.EMORTAL.supportingKeywords = ['EMORTAL electric dirt bike', 'electric dirt bike for sale', 'Sur-Ron alternative', 'affordable electric dirt bike', 'electric trail bike'];
rep(B['Juiced Bikes'], ['4 curated models', '3 curated models'], ['RipCurrent S (standard and fat tire) carry', 'fat-tire RipCurrent S carry']);
rep(B.Lectric, ['the XP 3.0 (standard and fat tire), XP Lite', 'the XP 3.0, XP Lite']);
rep(B.Husqvarna, ['See specs and pricing on both EE 5 electric dirt bikes here', 'See specs and pricing on the EE 5 Kids here']);
rep(B.Specialized, ['the Turbo Vado SL and Como SL for commuting, and the Riprock Comp e for younger riders', 'and the Turbo Vado SL and Como SL for commuting']);
rep(B.Woom, ['against Specialized Riprock Comp e and Trek Precaliber+', 'against the Trek Precaliber+']);

// 12. posts
for (const x of T) mapStr(x, s => { for (const [a, b] of Object.entries(MOVED)) s = s.split(`/product/${a}/`).join(b); return s.replaceAll('Lectric XP 3.0 Fat Tire', 'Lectric XP 3.0').replaceAll('Juiced RipCurrent S Fat Tire', 'Juiced RipCurrent S'); });
p = t('best-fat-tire-electric-bikes-under-2000');
rep(p, ["while still delivering dependable components.</p>", "while still delivering dependable components.</p><p>It's also the only folding bike in this comparison, and its tires are 3 inches wide rather than 4. That's enough for packed sand, gravel and light snow, but the wider bikes below float better in deep, loose conditions.</p>"]);
p = t('best-sur-ron-talaria-alternatives-under-5000');
mapStr(p, s => s.replaceAll('twelve', 'eleven').replaceAll('Twelve', 'Eleven'));
rep(p, ['HappyRun G300 Pro and Husqvarna EE 5</', 'HappyRun G300 Pro: 50 mph for under $2,000</'], ['anchors the lowest end of this list at $2,999', 'anchors the lowest end of this list at $959'], ['on this list at $2,999', 'on this list at $959'], ['Rogue MX-01 near $3,000', 'Rogue MX-01 at under $1,000'],
  [`The HappyRun G300 Pro and <a href="/product/husqvarna-ee-5-kids/">Husqvarna EE 5</a> suit completely different riders: the G300 Pro is a full-size adult bike, while the EE 5 is a small kids' motocross bike for a child in the same household. The Husqvarna name in particular carries meaningful brand trust in the off-road space beyond what most direct-to-consumer alternatives offer.`, `The <a href="/product/happyrun-g300-pro/">HappyRun G300 Pro</a> is a full-size adult bike with a 6,500W peak motor, a 72V 30Ah battery and a 50 mph off-road top speed, and at $1,899 it's the second-cheapest pick here. It weighs about 137 pounds, close to a Sur-Ron Light Bee X. What you give up is the bigger aftermarket and owner community behind the established names.`],
  ["the Husqvarna EE 5 only if you're buying for a child, and the Altis", 'the HappyRun G300 Pro for the most speed under $2,000, and the Altis'],
  ['The Husqvarna EE 5 and Zero XB both benefit from their parent brands’ broader off-road and motorcycle engineering reputation carrying over into this category.', 'The Zero XB, which benefits from Zero Motorcycles’ broader engineering reputation in full-size electric motorcycles carrying over into this category.']);
p = t('best-kids-electric-bikes-under-1500');
rep(p, ['Trek Precaliber+ 24 and Specialized Riprock Comp e</', 'Trek Precaliber+ 24: the next size up</'], ['the Trek Precaliber+ 24 and Specialized Riprock Comp e in the middle', 'the Trek Precaliber+ 24 in the middle'],
  ["The Trek Precaliber+ 24 (ages 8-12) and Specialized Riprock Comp e (ages 8-12) both step up in frame and wheel size for the same general age range, with the Riprock Comp e leaning slightly more toward off-road capability thanks to its mountain-bike-style geometry and tire tread.", `The <a href="/product/trek-precaliberplus-24-ages-8-12/">Trek Precaliber+ 24</a> (ages 8-12) steps up to 24-inch wheels and a longer frame for a child who has outgrown the 20-inch size. At $999 it costs $500 less than the Woom UP 5, which overlaps with it for ages 8 to 11. If you have both sizes in mind, measure your child's inseam first and compare it with the standover height our team confirms by email.`],
  ["consider whether a general-purpose bike (Trek Precaliber+) or a mountain-style frame (Specialized Riprock Comp e) better matches how they'll actually use the bike", "consider whether the lower price of the Trek Precaliber+ or the child-specific frame of the Woom UP 5 matters more to your family"],
  ['<a href="/shop/kids-electric-bikes/" class="card-soft">Specialized Riprock Comp e</a>', '<a href="/product/trek-precaliberplus-24-ages-8-12/" class="card-soft">Trek Precaliber+ 24</a>']);
mapStr(p, s => s.replace(/\bfour\b/g, 'three').replace(/\bFour\b/g, 'Three'));
p = t('youth-to-adult-crossover-bikes-when-your-kid-outgrows-the-starter-model');
rep(p, ['/images/products/husqvarna-ee-5-youth-adult-crossover.webp', '/images/products/husqvarna-ee-5-kids-2.webp'], ['<a href="/product/husqvarna-ee-5-kids/" class="card-soft">Husqvarna EE 5 (Youth Motocross)</a>', '<a href="/product/ktm-sx-e-5-ages-4-10/" class="card-soft">KTM SX-E 5</a>']);
rep(t('best-electric-dirt-bikes-for-farm-ranch-trail-work'), ["At $3,999 it's also cheaper than the Sur-Ron", "At $1,899 it also costs less than half as much as the Sur-Ron"]);

// leftovers check
const all = JSON.stringify([P, T, C, B, G]);
for (const re of [/Riprock/g, ...Object.keys(MOVED).map(s => new RegExp(`/product/${s}/`, 'g')), /\$5,250/g, /\$2,999/g, /\$3,999/g]) for (const m of all.matchAll(re)) errs.push('left: ' + all.slice(m.index - 70, m.index + 50));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
for (const c of C) { const a = P.filter(x => x.category === c.slug).map(x => x.price).sort((x, y) => x - y), m = a.length / 2; console.log(c.slug, a.length, 'median', a.length % 2 ? a[m - .5] : (a[m - 1] + a[m]) / 2); }
console.log('products', P.length);
wr('products.json', P); wr('posts.json', T); wr('categories.json', C); wr('brands.json', B); wr('badges.json', G); wr('redirects.json', Object.entries(MOVED).map(([s, to]) => ({ from: `/product/${s}/`, to })));
