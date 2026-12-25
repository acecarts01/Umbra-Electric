// One-off (2026-12-25), owner-approved: Zero / Yeti / gear prices, Leatt rename, two spare batteries matched to real products,
// new Bonnell photos, specs batch 8 (last 28 gear items). Sources: docs/product-specs-research.md.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
const P = rd('products.json'), T = rd('posts.json'), errs = [];
const g = s => P.find(p => p.slug === s) || errs.push('no product ' + s), t = s => T.find(p => p.slug === s) || errs.push('no post ' + s);
const SKIP = new Set(['slug', 'sku', 'images', 'image']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push(o.slug + ' :: ' + a.slice(0, 100)); } };

// ---------- prices
for (const [s, v] of Object.entries({ 'zero-xb-2026': 3995, 'zero-xe-2026': 6295, 'yeti-160e-c2': 8500, 'yeti-160e-c3': 10600, 'yeti-160e-t2': 10800, '100-percent-armega-goggles': 120, 'klim-dakar-gloves': 45, 'specialized-levo-range-extender-battery': 700 })) g(s).price = v;
for (const o of [...P, ...T]) mapStr(o, s => s.replaceAll('$4,395', '$3,995').replaceAll('$6,495', '$6,295'));
rep(g('100-percent-armega-goggles'), ['$260', '$120']); rep(g('klim-dakar-gloves'), ['$70', '$45']); rep(g('specialized-levo-range-extender-battery'), ['$550', '$700']);
rep(g('sur-ron-light-bee-x'), ['while sitting almost exactly level with the Zero XB at $3,995 — two very different brands landing at nearly the same entry price point.', 'while the Zero XB at $3,995 is about $400 cheaper — two very different brands competing for the same first-time buyer.']);
rep(g('zero-xb-2026'), ['It lands below our $5,000 category median and almost exactly level with the Sur-Ron Light Bee X at $4,400, two very different brands converging on nearly the same entry price:', 'It lands below our $5,000 category median and about $400 under the Sur-Ron Light Bee X at $4,400, two very different brands competing for the same buyer:'], ["The XB at $3,995 is close in price to the Sur-Ron Light Bee X's $4,400", "The XB at $3,995 is about $400 less than the Sur-Ron Light Bee X's $4,400"]);
rep(g('zero-xe-2026'), ['in the same general bracket as the Bonnell 775 MX and E Ride Pro SS 2.0, both priced at $6,500', 'in the same general bracket as the Bonnell 775 MX and E Ride Pro SS 2.0, both a little higher at $6,500']);
// Yeti
rep(g('yeti-160e-c2'), ['priced at $9,000 — priced identically to the Pivot Shuttle SL Pro XT/XTR and Specialized Turbo Kenevo SL Expert.', 'priced at $8,500 — $500 less than the Pivot Shuttle SL Pro XT/XTR and Specialized Turbo Kenevo SL Expert.'], ['priced at $9,000 — just above the $8,500 median of our', 'priced at $8,500 — right at the median of our'], ['160E C3 at $11,000 and the flagship 160E T2 at $12,500', '160E C3 at $10,600 and the flagship 160E T2 at $10,800'],
  ["At exactly $9,000, it's also priced the same as the Pivot Shuttle SL Pro XT/XTR and the Specialized Turbo Kenevo SL Expert, three", 'It also undercuts the Pivot Shuttle SL Pro XT/XTR and the Specialized Turbo Kenevo SL Expert, both $9,000, three'], ['on the $9,000 price', 'on the $8,500 price'],
  ['Both the Yeti 160E C2 and Pivot Shuttle SL Pro XT/XTR are priced at $9,000 and are full suspension', 'The Yeti 160E C2 is $8,500 and the Pivot Shuttle SL Pro XT/XTR is $9,000. Both are full suspension']);
rep(g('yeti-160e-c3'), ['priced at $11,000 between the entry C2 and flagship T2 — priced close to the Trek Rail 9.9 XTR at $11,500.', 'priced at $10,600 between the entry C2 and flagship T2 — $900 below the Trek Rail 9.9 XTR.'], ['positioned below the flagship 160E T2 at $12,500', 'positioned just below the flagship 160E T2 at $10,800'], ['$11,000', '$10,600']);
rep(g('yeti-160e-t2'), ['the most expensive Yeti model in our range — priced identically to the Santa Cruz Bullit CC X0 AXS.', 'the most expensive Yeti model in our range — $1,700 less than the Santa Cruz Bullit CC X0 AXS.'], ["At exactly $12,500, it's priced the same as the Santa Cruz Bullit CC X0 AXS, giving Yeti-versus-Santa-Cruz shoppers a direct comparison at the flagship level", 'The Santa Cruz Bullit CC X0 AXS costs $1,700 more at our listed price, giving Yeti-versus-Santa-Cruz shoppers a clear choice at the flagship level'],
  ['Both the Yeti 160E T2 and Santa Cruz Bullit CC X0 AXS are priced at $12,500, making them a close comparison among our flagship carbon electric mountain bike builds.', 'The Yeti 160E T2 is $10,800 and the Santa Cruz Bullit CC X0 AXS is $1,700 more. Both are flagship carbon electric mountain bike builds.'], ['$12,500', '$10,800']);
rep(g('pivot-shuttle-sl-pro-xt-xtr'), ['at $9,000 — priced identically to the Yeti 160E C2 for riders', 'at $9,000 — $500 above the Yeti 160E C2 for riders'], ["At $9,000, it's also priced exactly the same as the Yeti 160E C2, a natural", "At $9,000, it's $500 more than the Yeti 160E C2, a natural"], ['The Pivot Shuttle SL Pro XT/XTR and Yeti 160E C2 are both priced at $9,000, and both flagship-tier', 'The Pivot Shuttle SL Pro XT/XTR is $9,000 and the Yeti 160E C2 is $8,500. Both are flagship-tier']);
rep(g('santa-cruz-bullit-cc-x0-axs'), ['wireless drivetrain — priced identically to the Yeti 160E T2.', 'wireless drivetrain — a step above the $10,800 Yeti 160E T2.'], ["At $12,500, it's priced exactly the same as the Yeti 160E T2, a useful", "At $12,500, it's $1,700 more than the Yeti 160E T2, a useful"], ['Both the Santa Cruz Bullit CC X0 AXS and Yeti 160E T2 are priced at $12,500, making them a close comparison among our flagship carbon electric mountain bike builds.', 'The Santa Cruz Bullit CC X0 AXS is $12,500 and the Yeti 160E T2 is $10,800. Both are flagship carbon electric mountain bike builds.']);
rep(g('santa-cruz-heckler-sl-cc-x0-axs'), ['the Trek Rail 9.9 XTR at $11,500 and the Yeti 160E T2 at $12,500, the other two flagship-tier builds nearest the top of our range', 'the Santa Cruz Bullit CC X0 AXS at $12,500 and the Trek Rail 9.9 XTR at $11,500, two other flagship-tier builds near the top of our range']);
rep(g('specialized-turbo-kenevo-sl-expert'), ['priced identically to the Yeti 160E C2 and Pivot Shuttle SL Pro XT/XTR', 'priced identically to the Pivot Shuttle SL Pro XT/XTR'], ['At exactly $9,000, it lines up with both the Yeti 160E C2 and the Pivot Shuttle SL Pro XT/XTR, giving', 'At exactly $9,000, it lines up with the Pivot Shuttle SL Pro XT/XTR and sits $500 above the Yeti 160E C2, giving'], ['Both the Specialized Turbo Kenevo SL Expert and Yeti 160E C2 are priced at $9,000 and are carbon', 'The Specialized Turbo Kenevo SL Expert is $9,000 and the Yeti 160E C2 is $8,500. Both are carbon']);
rep(g('trek-rail-9-9-xtr'), ['closest to the Yeti 160E C3 at $11,000', 'closest to the Yeti 160E T2 at $10,800'], ['is close in price to the Yeti 160E C3 ($11,000)', 'is $900 more than the Yeti 160E C3 ($10,600)']);

// ---------- Bonnell photos
g('bonnell-775-mx').images = ['bonnell-775-mx-graphite-side.webp', 'bonnell-775-mx-slate-side.webp', 'bonnell-775-mx-graphite-cockpit.webp', 'bonnell-775-mx-graphite-motor.webp', 'bonnell-775-mx-graphite-suspension.webp'];

// ---------- Leatt ReaFlex
let p = g('leatt-3df-50-chest-protector'); p.name = 'Leatt ReaFlex Chest Protector'; p.primaryKeyword = 'Leatt ReaFlex Chest Protector';
p.supportingKeywords = ['motocross chest protector', 'off-road body armor', 'dirt bike protective gear', 'MX back protector', 'leatt'];
p.specs = { weight: '~727 g', coverage: 'Chest and back', certification: 'CE EN 1621-3 Level 1 (chest), EN 1621-2 Level 1 (back)', sizes: 'S/M, L/XL, XXL' };
p.description = "Leatt's ReaFlex Chest Protector is a light, flexible vest with CE-certified chest and back protection, weighing about 727 grams.";
p.fullDescription = `The Leatt ReaFlex Chest Protector is a slim, flexible vest that covers the chest and back. It weighs about 727 grams, so it suits riders who find a full hard-shell protector hot and bulky. The impact foam stays soft while you move and stiffens when it's hit. Both the chest and the back panels are CE certified to Level 1.

It has ventilation slots for warm days, padded sides and shoulder points that work with a Leatt neck brace. You can wear it under a jersey or over one. Be clear about what it doesn't do: it has no shoulder or elbow protection, and Level 1 is the lower of the two CE levels. If you race or ride hard, rocky trails, ask us about a hard-shell protector with Level 2 panels instead.

It pairs well with anything in our adult electric dirt bike lineup, where falls and branch strikes are part of the territory. At $180, the ReaFlex ships across the United States, to Europe, and worldwide, with a 10% discount for paying in BTC or USDT. Add it to an order alongside any bike and that bike gets an automatic 5% bundle discount. Our team confirms exact stock, sizing and pricing by email, our primary ordering channel with WhatsApp as a secondary option, before any order is finalized.`;
p.faqs = [
  { q: 'Who is the Leatt ReaFlex Chest Protector for?', a: "It's for trail and off-road riders who want real chest and back protection without the bulk of a hard shell. It weighs about 727 grams and flexes with your body, so it's comfortable on long, warm rides." },
  { q: 'What protection level is the ReaFlex?', a: 'The chest panel is certified to CE EN 1621-3 Level 1 and the back panel to CE EN 1621-2 Level 1. It does not cover the shoulders or elbows, so add separate pads if you want that.' },
  { q: 'How much is the ReaFlex, and is there a crypto discount?', a: "It's priced at $180 through Umbra Electric. Paying with BTC or USDT takes 10% off the total." },
  { q: 'Do I get a discount if I buy this with a bike?', a: "Yes. Buying the ReaFlex alongside any bike in the same order automatically applies a 5% bundle discount to that bike, part of Umbra Electric's gear-plus-bike promotion." },
  { q: 'Does Umbra Electric ship this outside the US?', a: 'Yes, we ship the ReaFlex across the United States, to Europe, and worldwide. Orders over $2,000 ship free; smaller orders carry a flat $248 shipping charge. Our team confirms stock and final pricing by email before any order is finalized.' },
  { q: 'Can I wear this under my riding jersey?', a: 'Yes, the ReaFlex is slim enough to wear under a jersey, and it also works over one. It comes in S/M, L/XL and XXL, and our team can help with sizing by email.' },
];

// ---------- 60V battery -> eWatt 60V 53Ah
p = g('surron-talaria-60v-spare-battery'); p.name = 'eWatt 60V 53Ah Battery for Sur-Ron Light Bee'; p.brand = 'eWatt';
p.supportingKeywords = ['surron 60v battery', 'sur ron light bee battery', 'surron lbx battery', 'upgrade surron battery', 'Sur-Ron spare battery'];
p.images = ['ewatt-60v-53ah-surron-battery.webp'];
p.specs = { weight: '36 lbs', battery: '60V 53Ah (3,180Wh)', output: '180A continuous, 400A peak', voltageRange: '44-67V', waterResistance: 'IP65', fits: 'Sur-Ron Light Bee (60V)', warranty: '2 years, manufacturer' };
p.description = 'A 60V 53Ah drop-in battery for the Sur-Ron Light Bee with 3,180Wh on board, over 50% more than most factory 60V packs.';
p.fullDescription = `The eWatt 60V 53Ah is an aftermarket battery made to drop straight into a 60V Sur-Ron Light Bee. It stores 3,180Wh, while most original 60V Light Bee packs hold about 2,040Wh, so you get over half as much energy again for longer rides. It's rated for 180A continuous and 400A peak, and it works with the bike's original controller, motor and 60V charger.

You can use it as a second battery to swap at the truck, or as a replacement when the original is worn out. It weighs 36 pounds and carries an IP65 rating against dust and water spray. The leads use the connector found on most Light Bees. The 2025 bikes have a different power lead and need an adapter cable, so tell us your model year.

Please check the fit before ordering. It's for the 60V Light Bee only. It doesn't fit the 72V Light Bee, the Ultra Bee, the Storm Bee or Talaria bikes, which all use different packs. It isn't an official Sur-Ron product.

At $1,600, it carries a flat $248 shipping charge unless your order goes over $2,000. Large lithium batteries are subject to carrier rules, so our team confirms delivery to your address by email before you pay. Paying in BTC or USDT saves 10%, and buying it with any bike takes 5% off that bike. Email is our primary ordering channel, with WhatsApp as a secondary option.`;
p.faqs = [
  { q: 'Which bikes does the eWatt 60V 53Ah battery fit?', a: "It fits the 60V Sur-Ron Light Bee. It doesn't fit the 72V Light Bee, Ultra Bee, Storm Bee or any Talaria. The 2025 60V bikes need an extra adapter cable, so send us your model year before you order." },
  { q: 'How much more range does it give than the original battery?', a: 'It holds 3,180Wh against about 2,040Wh for most original 60V Light Bee packs, which is over 50% more energy. Real range depends on speed, terrain and rider weight.' },
  { q: 'Is this an official Sur-Ron battery?', a: "No. It's an aftermarket battery made by eWatt for the Light Bee. It works with the original controller, motor and 60V charger." },
  { q: 'How much is this battery, and is there a crypto discount?', a: "It's $1,600 through Umbra Electric. Paying with BTC or USDT takes 10% off the total, which is a meaningful saving at this price." },
  { q: 'Do I get a discount if I buy this with a bike?', a: "Yes. Buying this battery alongside any bike in the same order automatically applies a 5% bundle discount to that bike, part of Umbra Electric's gear-plus-bike promotion." },
  { q: 'Can you ship this battery to my country?', a: 'Large lithium batteries are subject to carrier rules that vary by country. Our team confirms whether we can deliver to your address, and the exact cost, by email before you pay.' },
];

// ---------- 48V battery -> Grin 48V 21Ah
p = g('universal-48v-commuter-ebike-battery'); p.name = 'Grin 48V 21Ah Downtube Battery (UL Listed)'; p.brand = 'Grin Technologies'; p.primaryKeyword = '48V e-bike battery pack';
p.supportingKeywords = ['commuter e-bike spare battery', 'aftermarket e-bike battery', 'e-bike backup battery', 'commuter electric bike battery', 'electric bike spare battery'];
p.images = ['grin-48v-21ah-downtube-battery.webp'];
p.specs = { weight: '~11 lbs (5 kg)', battery: '48V 21Ah (~1,010Wh)', cells: 'Samsung 53G', output: '50A continuous', safety: 'UL listed', mounting: 'Rigid downtube case with key lock' };
p.description = 'A UL-listed 48V 21Ah downtube battery from Grin Technologies with Samsung cells and about 1,010Wh, for conversions and bikes that take a frame-mounted pack.';
p.fullDescription = `The Grin 48V 21Ah is a UL-listed downtube battery holding about 1,010Wh, which is roughly double the pack on a typical commuter e-bike. It's built with Samsung 53G cells and a battery management system rated for 50A continuous, and Grin tests each one individually. The rigid case bolts to the down tube and locks with a key.

UL listing matters more than any other line on this page. Cheap, uncertified lithium packs have been linked to house fires, and more apartment buildings and workplaces now ask for certified batteries. If you charge indoors, choose a certified pack.

It's an aftermarket battery, not a direct swap for a factory pack. It suits conversion kits and e-bikes that accept a 48V downtube battery, and the connector and mounting plate have to match your setup. Send us your bike or kit model and a photo of the current battery and connector, and our team will confirm whether it fits before you order.

At $450, this battery carries a flat $248 shipping charge unless your order goes over $2,000. Lithium batteries are subject to carrier rules, so we confirm delivery to your address by email before you pay. There's a 10% discount for paying in BTC or USDT, and any bike in the same order gets an automatic 5% bundle discount. Email is our primary ordering channel, with WhatsApp as a secondary option.`;
p.faqs = [
  { q: 'Will this 48V battery fit my e-bike?', a: "It fits conversion kits and e-bikes that take a 48V downtube battery with a separate mounting plate. It isn't a direct swap for most factory-integrated packs. Send us a photo of your battery and connector and we'll confirm before you order." },
  { q: 'Is this battery UL listed?', a: 'Yes. Grin sells this pack as UL listed, and it uses Samsung 53G cells with a 50A battery management system.' },
  { q: 'How far will a 48V 21Ah battery take me?', a: 'It stores about 1,010Wh. Many commuters use around 20Wh per mile with moderate assist, which works out near 50 miles, but hills, throttle use, wind and cold weather can cut that a lot.' },
  { q: 'How much is this battery, and is there a crypto discount?', a: "It's priced at $450 through Umbra Electric. Paying with BTC or USDT takes 10% off the total." },
  { q: 'Do I get a discount if I buy this with a bike?', a: "Yes. Buying this battery alongside any bike in the same order automatically applies a 5% bundle discount to that bike, part of Umbra Electric's gear-plus-bike promotion." },
  { q: 'Can you ship this battery to my country?', a: 'Lithium batteries are subject to carrier rules that vary by country. Our team confirms whether we can deliver to your address, and the exact cost, by email before you pay.' },
];

// ---------- Bosch corrections and photos
p = g('bosch-fast-charger-6a');
rep(p, ["It's compatible with Bosch PowerTube and PowerPack batteries across the Smart System and Active/Performance line — our team", "It works with PowerTube and PowerPack batteries on Bosch's eBike System 2, which covers the Active Line, Performance Line and Performance Line CX. It does not work with the newer Bosch Smart System, so check which one your bike has — our team"],
  ["It's compatible with Bosch PowerTube and PowerPack batteries across the Smart System and Active/Performance line, but our team", "It works with PowerTube and PowerPack batteries on Bosch's eBike System 2. It does not work with bikes that use the newer Bosch Smart System. If you're not sure which you have, our team"]);
p.supportingKeywords = p.supportingKeywords.map(k => k === 'Bosch Smart System charger' ? 'bosch ebike battery charger' : k);
p = g('bosch-powertube-750wh-battery'); p.images = ['bosch-powertube-750-smart-system.webp'];
rep(p, ["Bosch's largest PowerTube pack — a genuine 750Wh battery", 'A genuine 750Wh Bosch PowerTube battery'], ["the largest capacity in Bosch's PowerTube lineup", "one of the largest capacities in Bosch's PowerTube lineup"]);
g('niterider-lumina-1200').images = ['niterider-lumina-1200-boost.webp'];

// ---------- specs batch 8
const S = {
  'anker-140w-power-bank': { weight: '630 g', capacity: '24,000mAh (86.4Wh)', output: '140W maximum', ports: '2 USB-C, 1 USB-A', dimensions: '155.7 x 54.6 x 49.5 mm' },
  'fly-racing-kinetic-youth-helmet': { weight: '~1,342 g (youth L)', shell: 'Polymer', liner: 'Dual-density EPS', certification: 'DOT (some versions also ECE)', sizes: 'Youth S, M and L (47-52 cm)' },
  'leatt-youth-3df-chest-protector': { coverage: 'Chest, back and shoulders', certification: 'CE Level 1', sizes: 'Junior S/M (134-146 cm), L/XL (147-159 cm)' },
  'poc-pocito-joint-vpd-air-set': { weight: '280 g (S), 320 g (M), 360 g (L)', padding: 'VPD Air', sizes: 'S, M and L (about ages 5-14)' },
  '7idp-transition-elbow-pads': { weight: '~201-245 g per pair, depending on size', certification: 'CE EN 1621-1:2012', sizes: 'S to XL (bicep 20-40 cm)' },
  'poc-tectal-race-mips': { weight: '365-385 g (size M/L)', impactProtection: 'Mips Integra', shell: 'Polycarbonate with aramid bridges', vents: '15', certification: 'EN 1078', sizes: 'S (51-54 cm), M (55-58 cm), L (59-62 cm)' },
  'fox-racing-flexair-gloves': { palm: 'Single-layer Clarino', fingers: 'Stretch mesh gussets' },
  'garmin-edge-mtb': { weight: '~58 g', display: '2.13 in, 240 x 320, button controlled', batteryLife: 'Up to 14 hours, 26 hours in battery saver', storage: '32 GB', waterResistance: 'IPX7' },
  'peak-design-out-front-mount': { weight: '~93 g', material: '6061 aluminum', handlebarSize: '22-35 mm' },
  'kryptonite-ny-fahgettaboudit-chain': { weight: '~15.2 lbs with lock', length: '5 ft (150 cm)', links: '14 mm hardened manganese steel', securityRating: 'Sold Secure Diamond' },
  'hiplok-d1000': { weight: '~1.8-1.9 kg', internalSize: '155 x 92 mm', shackle: '20 mm Ferosafe graphene-reinforced steel', securityRating: 'Sold Secure Powered Cycle Diamond' },
  'quad-lock-out-front-mount': { weight: '44 g', handlebarSize: '22, 25.4, 31.8 and 35 mm' },
  'niterider-lumina-1200': { weight: '190 g including mount', output: '1,200 lumens maximum', runtime: '~65 minutes at full power', charging: 'USB', waterResistance: 'IP66' },
  'topeak-mtx-trunk-bag-rack': { bagCapacity: '12.3 liters, expandable', bagWeight: '985 g', mounting: 'MTX QuickTrack', maximumLoad: 'Set by the rack fitted' },
  'bosch-powertube-750wh-battery': { weight: '4.4 kg (9.7 lbs)', battery: '36V 20.1Ah (750Wh)', worksWith: 'Bosch Smart System only', mounting: 'Horizontal or vertical versions' },
  'shimano-steps-bt-e8036-630wh-battery': { weight: '3.7 kg (8.2 lbs)', battery: '36V 17.5Ah (630Wh)', chargeTime: '~6 hours full, ~2.5 hours to 50%', mounting: 'Integrated in the down tube' },
  'bafang-52v-17-5ah-battery-pack': { weight: '~8-10 lbs, typical for this size', battery: '52V 17.5Ah (910Wh)', worksWith: 'Bafang mid-drive kits' },
  'rad-power-bikes-radrover-spare-battery': { voltage: '48V', fits: 'Rad Power Bikes RadRover line', type: 'Aftermarket spare' },
  'bosch-fast-charger-6a': { weight: '~0.8-1.0 kg', output: '6A', chargeTime: '~3 hours for a 500Wh battery', worksWith: 'Bosch eBike System 2', doesNotFit: 'Bosch Smart System' },
  'shimano-steps-smart-charger-ec-e6000': { worksWith: 'Shimano STEPS batteries, including BT-E8036', chargeTime: '~3 hours to 80% (BT-E8036)', operatingTemperature: '0-40°C' },
  'universal-48v-2a-smart-charger': { output: '2A', worksWith: '48V lithium-ion batteries with a matching connector' },
  'santa-cruz-reserve-30-wheelset': { weight: '~1,700-1,850 g, depending on hubs', rim: 'Carbon', internalWidth: '30 mm' },
  'dt-swiss-h1900-spline-emtb-wheelset': { rim: 'Aluminum', internalWidth: '30 mm', maximumSystemWeight: '150 kg (330 lbs)', use: 'e-MTB and hybrid' },
  'stans-notubes-flow-mk4-wheelset': { weight: '1,882 g (29 in), 1,792 g (27.5 in)', rim: 'Aluminum', internalWidth: '30 mm', tireWidth: '2.3-2.6 in' },
  'thule-easyfold-xt-2-hitch-rack': { weight: '45 lbs', bikes: '2', maximumLoad: '65 lbs per bike, 130 lbs total', receiver: '1.25 in and 2 in' },
  'rockymounts-backstage-swing-away-hitch-rack': { weight: '62.4 lbs', bikes: '2', maximumLoad: '60 lbs per bike, 120 lbs total', receiver: '2 in' },
  'garmin-edge-power-mount-charging-pack': { weight: '~132 g', capacity: '3,100mAh', extraBatteryLife: 'Up to 24 hours', charging: 'USB' },
};
for (const [s, v] of Object.entries(S)) if (g(s)) g(s).specs = v;

// ---------- posts
rep(t('off-road-gear-guide-what-actually-protects-you'), ['Leatt 3DF 5.0 Chest Protector', 'Leatt ReaFlex Chest Protector'], ['Leatt 3DF 5.0', 'Leatt ReaFlex']);
p = t('battery-replacement-and-upgrade-guide-for-electric-bikes');
rep(p, ['/images/products/universal-48v-commuter-ebike-battery.webp', '/images/products/grin-48v-21ah-downtube-battery.webp'], ['Universal 48V Commuter E-Bike Spare Battery, a direct-fit replacement option', 'Grin 48V 21Ah downtube battery, a UL-listed upgrade pack'], ['Universal 48V Commuter E-Bike Spare Battery', 'Grin 48V 21Ah Downtube Battery']);
p = t('electric-dirt-bike-watt-hours-explained');
rep(p, ['/images/products/surron-talaria-60v-spare-battery.webp', '/images/products/ewatt-60v-53ah-surron-battery.webp'], ["Sur-Ron / Talaria compatible 60V spare battery pack, an example of a battery spec you'd calculate watt-hours from", '60V 53Ah Sur-Ron Light Bee battery, which works out to 3,180 watt-hours'], ['60V spare battery pack</a> we carry', '60V 53Ah battery</a> we carry for the Sur-Ron Light Bee']);
for (const s of ['talaria-sting-mx3-vs-sting-r-mx4', 'talaria-sting-r-mx4-vs-komodo']) rep(t(s), ['<a href="/product/surron-talaria-60v-spare-battery/" class="card-soft">60V Spare Battery Pack</a>', '<a href="/product/talaria-sting-r-mx5-pro/" class="card-soft">Talaria Sting R MX5 Pro</a>']);
for (const s of ['sur-ron-ultra-bee-vs-storm-bee']) rep(t(s), ['<a href="/product/surron-talaria-60v-spare-battery/" class="card-soft">60V Spare Battery Pack</a>', '<a href="/product/sur-ron-light-bee-x/" class="card-soft">Sur-Ron Light Bee X</a>']);
for (const x of T) mapStr(x, s => s.replaceAll('>60V Spare Battery Pack<', '>60V Light Bee Battery<').replaceAll('>60V Spare Battery<', '>60V Light Bee Battery<'));

for (const x of T) x.body = x.body.replaceAll('/images/products/bonnell-775-mx.webp', '/images/products/bonnell-775-mx-graphite-side.webp');
const all = JSON.stringify([P, T]); for (const re of [/3DF 5\.0/g, /\$12,500 price/g, /Universal 48V Commuter/g, /Compatible 60V Spare/g, /bonnell-775-mx(-\d)?\.webp/g, /surron-talaria-60v-spare-battery(-2)?\.webp/g]) for (const m of all.matchAll(re)) errs.push('LEFT ' + all.slice(m.index - 80, m.index + 60));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const med = c => { const a = P.filter(x => x.category === c).map(x => x.price).sort((x, y) => x - y); return [a.length, a[a.length >> 1]]; };
console.log(med('adult-electric-dirt-bikes'), med('electric-mountain-bikes'), P.filter(x => x.specs).length + '/' + P.length, P.filter(x => !x.specs).map(x => x.slug).join(' '));
wr('products.json', P); wr('posts.json', T);
