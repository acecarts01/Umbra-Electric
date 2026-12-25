// One-off (2026-12-25), owner-approved: remove the two Trek Precaliber+ listings (no electric version exists), rename the
// Powerfly FS 9.9 to FS 9 Equipped, set GASGAS MC-E 5 to $5,449, move Talaria Sting models to US prices, drop "XXX" from the MX3.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
let P = rd('products.json'); const T = rd('posts.json'), C = rd('categories.json'), B = rd('brands.json'), G = rd('badges.json'), R = rd('redirects.json');
const errs = [], g = s => P.find(p => p.slug === s) || errs.push('no product ' + s), t = s => T.find(p => p.slug === s) || errs.push('no post ' + s);
const SKIP = new Set(['slug', 'sku', 'id', 'images', 'image']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push((o.slug || o.metaDescription || '?').slice(0, 50) + ' :: ' + a); } };
const OHV = "is an off-highway vehicle built for private land and trail use, not public roads. It isn't street-legal without appropriate registration, insurance and licensing where required, so always wear a helmet and proper gear and check your local OHV laws.";

// ---- removals
const GONE = ['trek-precaliberplus-20-ages-6-10', 'trek-precaliberplus-24-ages-8-12'];
GONE.forEach(g); P = P.filter(p => !GONE.includes(p.slug)); delete G['Trek Precaliber+ 20 (Ages 6-10)'];
for (const s of GONE) R.push({ from: `/product/${s}/`, to: '/shop/kids-electric-bikes/' });

// ---- adult category median moves to $5,000
for (const p of P) if (p.category === 'adult-electric-dirt-bikes') mapStr(p, s => s.replaceAll('$5,299 category median', '$5,000 category median').replaceAll('$5,299 median', '$5,000 median').replaceAll('median $5,299', 'median $5,000').replaceAll('median is $5,299', 'median is $5,000'));

// ---- Talaria
let p = g('talaria-sting-mx3-xxx'); p.price = 2799; p.name = 'Talaria Sting MX3';
p.supportingKeywords = p.supportingKeywords.map(k => /xxx/i.test(k) ? 'electric dirt bike for sale' : k);
p.specs = { ...p.specs, weight: '139 lbs with battery', motorPower: '6 kW peak', battery: '60V 38.4Ah (~2,280Wh)' };
p.description = "The Talaria Sting MX3 is the entry point into Talaria's Sting line at $2,799, with a 6 kW peak motor, a 60V 38.4Ah battery and a weight of about 139 pounds.";
p.fullDescription = `The Sting MX3 is where Talaria's Sting line starts, and at $2,799 it's one of the lowest-priced full-size electric dirt bikes we carry. It runs a 6 kW peak motor on a 60V 38.4Ah battery, weighs about 139 pounds with the battery fitted, and has a claimed range of up to 44 miles. Like the rest of the Talaria range, it delivers its torque instantly, runs almost silently and needs far less maintenance than a gas bike.

It leaves the factory limited to 20 mph. Unrestricted, the usual claimed top speed is around 47 mph, so ask our team how the bike you're ordering is set up.

Before you decide, look at the Sting R MX4. It costs only $100 more at $2,899 and brings an 8 kW peak motor and a bigger 60V 45Ah battery, for about 6 pounds of extra weight. The MX3 still makes sense if you want the lightest bike in the Sting line or the lowest price. Compared with the Sur-Ron Light Bee X at $4,400, the MX3 saves you $1,601.

The Sting MX3 ${OHV} It ships free to the US, Europe and worldwide.`;
p.faqs = [
  { q: 'What is the Talaria Sting MX3 built for?', a: "It's a lightweight electric dirt bike for trail riding on private land, and the entry point into Talaria's Sting line. It has a 6 kW peak motor, a 60V 38.4Ah battery and a weight of about 139 pounds, which makes it one of the easier bikes in its class to handle." },
  { q: 'How does the Sting MX3 compare to the Sting R MX4?', a: 'The Sting MX3 is $2,799 and the Sting R MX4 is $2,899. For the extra $100, the MX4 gives you an 8 kW peak motor instead of 6 kW and a 45Ah battery instead of 38.4Ah. The MX3 is about 6 pounds lighter.' },
  { q: 'Is there a discount for paying with crypto on the Sting MX3?', a: "Yes. Paying with BTC or USDT saves 10% off the Sting MX3's $2,799 price. That's over our $2,000 threshold, so shipping is free too." },
  { q: 'Does the Sting MX3 ship worldwide?', a: "Yes, the Talaria Sting MX3 ships across the United States, Europe and worldwide, free on this order since it's over $2,000. Our team confirms stock and current pricing before you pay." },
  { q: 'Is the Talaria Sting MX3 street legal?', a: "No, it's an off-highway vehicle for private-land and trail use only, not public roads. It isn't street-legal without appropriate registration, insurance and licensing where required, so always wear a helmet and proper gear and check your local OHV laws." },
];

p = g('talaria-sting-r-mx4'); p.price = 2899;
p.description = 'The Talaria Sting R MX4 costs $2,899 and pairs an 8 kW peak motor with a 60V 45Ah battery, a clear step up from the Sting MX3 for $100 more.';
p.fullDescription = `The Sting R MX4 is the bike most riders picture when they think of Talaria. At $2,899 it costs just $100 more than the entry Sting MX3, and it brings an 8 kW peak motor and a 60V 45Ah battery, up from 6 kW and 38.4Ah. That makes it the stronger buy of the two for most people.

It weighs about 145 pounds with the battery and has a 33-inch seat height. Claimed range runs from 53 to 75 miles depending on how fast you ride, and a full charge takes about 3 hours. The bike leaves the factory limited to 20 mph. Unrestricted, sellers usually quote about 53 mph, so ask our team how yours is configured before you order.

If you want more power, the Sting R MX5 Pro steps up to a 72V system with a 13.4 kW peak for $3,700. Outside the Talaria range, the closest rivals are the Sur-Ron Light Bee X at $4,400 and the Segway Xaber 300 at $5,299, a bike Segway built specifically to compete with the Sting line. The MX4 costs well under both and sits far below our $5,000 category median, which is why it's so often the value pick in this class.

The Sting R MX4 ${OHV} Worldwide shipping is included.`;
rep(p, ["the Sting R MX4's $5,200 price", "the Sting R MX4's $2,899 price"],
  ["They're close in price — $5,200 for the Sting R MX4 versus $5,299 for the Xaber 300 — and Segway built the Xaber specifically to compete with Talaria. Both are credible Sur-Ron alternatives in the mid-flagship range; our team can help you weigh ride feel and specs.", "The Sting R MX4 is much cheaper, at $2,899 against $5,299 for the Xaber 300. Segway built the Xaber specifically to compete with Talaria, and both are credible Sur-Ron alternatives. Our team can help you decide whether the Xaber's extra features are worth the difference."]);

p = g('talaria-sting-r-mx5-pro'); p.price = 3700;
p.description = 'The Talaria Sting R MX5 Pro is the top of the Sting line at $3,700, with a 72V 40Ah battery, a 13.4 kW peak motor and a top speed of about 59 mph.';
p.fullDescription = `The Sting R MX5 Pro is the most powerful bike in Talaria's Sting line. It moves from the 60V system on the Sting MX3 ($2,799) and Sting R MX4 ($2,899) to a 72V 40Ah battery, and peak power climbs to 13.4 kW, against 8 kW on the MX4. Top speed is about 59 mph and the seat sits at 34.2 inches. Published weights range from 159 to 165 pounds, so it's roughly 15 to 20 pounds heavier than the MX4.

At $3,700 it costs $801 more than the MX4, and for experienced riders who want harder acceleration and more top-end speed that's a fair trade. If you're newer to electric dirt bikes, the MX4 is easier to manage and leaves money for gear. Above the MX5 Pro sits the Talaria Komodo at $5,699. The choice between those two comes down to weight against power: the MX5 Pro is roughly 55 pounds lighter, while the Komodo has more than twice the peak output.

It's also a strong buy against other brands. The Sur-Ron Ultra Bee costs $5,500 and our category median is $5,000. It's backed by the same manufacturer warranty coverage as the rest of our Talaria lineup.

The Sting R MX5 Pro ${OHV} It ships free to the US, Europe and worldwide.`;
rep(p, ['The MX5 Pro at $5,800 and the Komodo at $5,699 are close in price and both toward the top of our Talaria lineup.', 'The MX5 Pro is $3,700 and the Komodo is $5,699.'], ['off the $5,800 price', 'off the $3,700 price'], ['Yes, it\'s backed by manufacturer', "It's backed by manufacturer"]);

p = g('talaria-komodo-new-2026');
rep(p, [', close to the established Sting R MX5 Pro at $5,800.', ', $1,999 above the Sting R MX5 Pro.'],
  ["At $5,699, it lands just under the Sting R MX5 Pro's $5,800 — the two are close enough in price that the real decision comes down to power against weight.", "At $5,699, it costs $1,999 more than the $3,700 Sting R MX5 Pro, so the decision comes down to how much power you'll really use."],
  ['Both sit comfortably above our $5,000 category median, in the mid-flagship bracket', 'The Komodo sits above our $5,000 category median, in the mid-flagship bracket'],
  ["The Komodo at $5,699 is close in price to the Sting R MX5 Pro's $5,800, both toward the top of the Talaria lineup we carry.", 'The Komodo is $5,699 and the Sting R MX5 Pro is $3,700.']);

// ---- other bikes that quoted Talaria prices or position
rep(g('79bike-falcon-pro'), ["Sur-Ron Ultra Bee's $5,500 or the Talaria Sting R MX4's $5,200", "Sur-Ron Ultra Bee's $5,500"]);
rep(g('e-ride-pro-sr'), ['at a price that undercuts neither by much', "at a price that matches Sur-Ron's Ultra Bee rather than Talaria's cheaper Sting models"], ['as the Talaria Sting R MX4 ($5,200) and the Segway', 'as the Sur-Ron Ultra Bee ($5,500) and the Segway'], ['ride feel at a sharper price — instant', 'ride feel — instant']);
rep(g('e-ride-pro-ss-2-0'), ['the Talaria Sting R MX5 Pro at $5,800, another mid-flagship built for similar terrain but from a brand', 'the Talaria Sting R MX5 Pro at $3,700, a much cheaper 72V bike built for similar terrain and from a brand'],
  ['Both sit close in price — $6,500 for the SS 2.0 versus $5,800 for the Sting R MX5 Pro — and both are built', 'The SS 2.0 costs $6,500 and the Sting R MX5 Pro costs $3,700. Both run 72V systems and both are built'], ['leans on its 72V value-premium platform', 'is the higher-priced, race-leaning option']);
rep(g('segway-xaber-300-black-diamond'), ["That sits just above the Talaria Sting R MX4's $5,200 and just below the Sur-Ron Ultra Bee's $5,500", "That sits just below the Sur-Ron Ultra Bee's $5,500 and well above the Talaria Sting R MX4's $2,899"], ['right at the $5,000 median', 'just above the $5,000 median'],
  ["They're close in price — $5,299 for the Xaber 300 (either colorway) versus $5,200 for the Sting R MX4 — and Segway", 'The Xaber 300 costs $5,299 in either colorway and the Sting R MX4 costs $2,899. Segway']);
rep(g('segway-xaber-300-shred-velvet'), ['That places it right alongside the Talaria Sting R MX4 ($5,200) and just under', 'That places it well above the Talaria Sting R MX4 ($2,899) and just under'], ['right at our $5,000 category median', 'just above our $5,000 category median']);
rep(g('tork-base-model-72v-16-8kw'), ["close to the category's $5,000 median", "right at the category's $5,000 median"],
  ['sits a little below our $5,000 category median, just under the Talaria Sting R MX4 at $5,200 and close to the Talaria Sting MX3 at $4,900', 'sits exactly at our $5,000 category median, above the $3,700 Talaria Sting R MX5 Pro and below the $5,500 Sur-Ron Ultra Bee'],
  ["The Tork Base Model at $5,000 sits close to the Talaria Sting R MX4's $5,200, both mid-flagship electric dirt bikes built for serious trail and track riding.", 'The Tork Base Model costs $5,000 and peaks at 16.8 kW on a 72V system. The Sting R MX4 costs $2,899 and peaks at 8 kW on a 60V system.']);
rep(g('ssr-sr-e8-pro'), ['Only the EMORTAL Rogue MX-01 ($959) and the HappyRun G300 Pro ($1,899) cost less, putting the SR-E8 Pro among', 'The EMORTAL Rogue MX-01 ($959), HappyRun G300 Pro ($1,899) and Talaria Sting MX3 ($2,799) and MX4 ($2,899) cost less, but the SR-E8 Pro is still among']);
rep(g('zero-xb-2026'), ['lands just below our $5,000 category median', 'lands below our $5,000 category median']);
rep(B['E Ride Pro'], [' at a sharper price point', '']);

// ---- GASGAS $5,449
p = g('gasgas-mc-e-5-ages-4-10'); p.price = 5449;
rep(p, ['into a $3,199 mid-tier youth', 'into a $5,449 youth'], ['We list it at $3,199, against $5,799 for the KTM SX-E 5 and $5,849 for the Husqvarna EE 5 Kids, both of which share close mechanical DNA with the MC-E 5 and make GASGAS\'s bike a genuine alternative rather than a budget substitute.', "At $5,449 it's the lowest-priced of three closely related bikes: the KTM SX-E 5 is $5,799 and the Husqvarna EE 5 Kids is $5,849, and both share close mechanical DNA with the MC-E 5. That makes the GASGAS a genuine alternative rather than a budget substitute."],
  ['is priced at $3,199. The', 'is priced at $5,449. The'], ['At $3,199, the MC-E 5', 'At $5,449, the MC-E 5']);
rep(g('ktm-sx-e-5-ages-4-10'), ['$3,199 for the GASGAS', '$5,449 for the GASGAS']);
rep(g('husqvarna-ee-5-kids'), ['GASGAS MC-E 5 at $3,199', 'GASGAS MC-E 5 at $5,449']);

// ---- Trek Powerfly FS 9 Equipped
p = g('trek-powerfly-fs-9-9'); p.name = 'Trek Powerfly FS 9 Equipped';
p.primaryKeyword = 'trek full suspension electric mountain bike';
p.supportingKeywords = ['trek electric bike for sale', 'Trek Powerfly FS', 'premium electric mountain bike', 'full suspension electric mountain bike', 'electric mountain bike'];
p.specs = { weight: '59.9 lbs (tested)', motorPower: 'Bosch Performance Line CX mid-drive, 250W, 85 Nm torque', battery: '625Wh', topSpeed: '20 mph (Class 1)', range: '30-95 mi (tested estimate)', chargeTime: '~6 hours', suspension: '120mm front, 100mm rear travel' };
p.description = 'The Trek Powerfly FS 9 Equipped is a full-suspension eMTB with a rack, fenders and lights fitted, a 625Wh battery and an 85 Nm Bosch motor, priced at $6,500.';
p.fullDescription = `The Powerfly FS 9 Equipped is the do-everything bike in Trek's Powerfly FS line, priced at $6,500. "Equipped" means it comes ready for daily use, with a rear rack, full fenders and lights already fitted to a proper full-suspension mountain bike. You can ride it to work in the rain during the week and take it on trails at the weekend.

The frame is aluminum, with 120mm of travel at the front and 100mm at the rear. Power comes from Bosch's Performance Line CX motor with 85 Nm of torque and a 625Wh battery, and assistance runs up to 20 mph. One independent test estimated 30 to 95 miles of range depending on assist level and terrain, with a full charge in about 6 hours. The same test weighed the bike at 59.9 pounds, which is the price of all that equipment.

If you only ride trails, the Powerfly FS 7 at $4,500 uses the same motor output and battery size without the extras. If you want more travel for steep, rough descents, look at the Trek Rail 7 at $5,500, which has 160mm up front. The FS 9 Equipped is for the rider who wants one bike for both jobs.

Umbra Electric ships it to the United States, Europe and worldwide, with free shipping included as it's well above our $2,000 threshold. A 10% discount applies for BTC or USDT payment. Our team confirms stock and pricing directly with you before your order is finalized and shipped.`;
p.faqs = [
  { q: 'What does "Equipped" mean on the Powerfly FS 9 Equipped?', a: "It means the bike comes with a rear rack, full fenders and lights already fitted. You get a full-suspension mountain bike that's ready for commuting, errands and touring without buying accessories separately." },
  { q: 'How does the Powerfly FS 9 Equipped compare to the Powerfly FS 7?', a: 'Both use an 85 Nm Bosch motor, a 625Wh battery and similar short-travel suspension. The FS 9 Equipped at $6,500 adds the rack, fenders and lights. The FS 7 at $4,500 is the simpler choice if you only ride trails.' },
  { q: 'How heavy is the Trek Powerfly FS 9 Equipped?', a: 'An independent test weighed it at 59.9 pounds, including the battery and all the fitted equipment. The battery comes off for charging and makes the bike easier to lift onto a car rack.' },
  { q: 'Does the Powerfly FS 9 Equipped ship to Europe?', a: "Yes, Umbra Electric ships it to the United States, Europe and worldwide, with free shipping included as it's well above our $2,000 threshold. Our team confirms stock and pricing directly with you before your order is finalized." },
  { q: 'Does the Powerfly FS 9 Equipped qualify for the crypto payment discount?', a: 'Yes, a 10% discount applies for BTC or USDT payment on the $6,500 price. Our team confirms current stock and pricing before checkout.' },
  { q: 'What warranty covers the Powerfly FS 9 Equipped?', a: 'It is backed by manufacturer warranty, the same standard applied across our full eMTB lineup. Contact our team before ordering to confirm exact coverage terms.' },
];
rep(g('cannondale-moterra-neo-carbon-2'), ['is priced close to the Giant Reign E+ Pro (also $6,000) and Trek Powerfly FS 9.9 ($6,500), all carbon-leaning, mid-range full suspension electric mountain bike builds.', 'is priced close to the Giant Reign E+ Pro (also $6,000) and the Trek Powerfly FS 9 Equipped ($6,500), all mid-range full suspension electric mountain bike builds.']);
rep(g('giant-reign-eplus-pro'), ['Trek Powerfly FS 9.9 at $6,500, another mid-tier carbon-leaning option in a similar range', 'Trek Powerfly FS 9 Equipped at $6,500, a shorter-travel bike with a rack, fenders and lights fitted']);
rep(g('trek-powerfly-fs-7'), ['below the premium Powerfly FS 9.9 at $6,500', 'below the Powerfly FS 9 Equipped at $6,500'], ['below the FS 9.9', 'below the FS 9 Equipped']);

// ---- Woom copy
rep(g('woom-up-5-ages-7-11-24'), ["Parents often compare it with the Trek Precaliber+ line, which has a different design philosophy aimed at the same age range. ", 'That shows in the lower standover, the shorter reach and the smaller controls a child can actually operate. '], [", above the category's $1,249 median and a step below", ', the lower price of the two kids e-bikes we carry and a step below'], ['\\"', '"']);
rep(g('woom-up-6-ages-9-14-26'), ['at the top of our four-model kids lineup at $1,799, $300 above the Woom UP 5, which makes it the single most expensive youth e-bike we carry', 'at the top of our kids lineup at $1,799, $300 above the Woom UP 5, the only other youth e-bike we carry'], ['\\"', '"']);

// ---- categories and brands
for (const c of C) { const n = P.filter(x => x.category === c.slug).length; if (c.count !== n) { c.metaDescription = c.metaDescription.replace(`— ${c.count} curated`, `— ${n} curated`); console.log(c.slug, c.count, '->', n); c.count = n; } }
rep(C.find(c => c.slug === 'kids-electric-bikes'), ['for ages 6-14', 'for ages 7-14']);
rep(B.Trek, ['Allant+, Checkpoint+ and Precaliber+ and worldwide shipping', 'Allant+, FX+ and Checkpoint+, with worldwide shipping'], ['Allant+ and FX+ for commuting, and Precaliber+ for younger riders', 'and Allant+ and FX+ for commuting']);
rep(B.Woom, ['Compare age and size recommendations against the Trek Precaliber+ here', 'Compare the UP 5 and UP 6 by age and wheel size here']);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
for (const c of C) { const a = P.filter(x => x.category === c.slug).map(x => x.price).sort((x, y) => x - y), m = a.length / 2; console.log(c.slug, a.length, 'median', a.length % 2 ? a[m - .5] : (a[m - 1] + a[m]) / 2); }
const all = JSON.stringify([P, C, B, G]); for (const re of [/Precaliber/g, /FS 9\.9/g, /XXX/g, /\$5,200/g, /\$4,900/g, /\$5,800/g, /\$5,299 (category )?median/g]) for (const m of all.matchAll(re)) console.log('LEFT', all.slice(m.index - 60, m.index + 50));
console.log('products', P.length, 'specs', P.filter(p => p.specs).length);
wr('products.json', P); wr('categories.json', C); wr('brands.json', B); wr('badges.json', G); wr('redirects.json', R);
