// One-off (2026-12-25), owner-approved: Talaria MX3 $3,200 / MX4 $3,800 / MX5 Pro $4,250, Powerfly FS 9 Equipped $5,400,
// plus specs batch 7 (Woom, Yeti, Zero, first gear items). Sources: docs/product-specs-research.md.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
const P = rd('products.json'), T = rd('posts.json'), errs = [];
const g = s => P.find(p => p.slug === s) || errs.push('no product ' + s), t = s => T.find(p => p.slug === s) || errs.push('no post ' + s);
const SKIP = new Set(['slug', 'sku', 'images', 'image']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push(o.slug + ' :: ' + a); } };

// ---- prices
g('talaria-sting-mx3-xxx').price = 3200; g('talaria-sting-r-mx4').price = 3800; g('talaria-sting-r-mx5-pro').price = 4250; g('trek-powerfly-fs-9-9').price = 5400;
for (const o of [...P, ...T]) mapStr(o, s => s.replaceAll('$2,799', '$3,200').replaceAll('$2,899', '$3,800').replaceAll('$3,700', '$4,250'));
rep(g('talaria-sting-mx3-xxx'), ["it's one of the lowest-priced full-size electric dirt bikes we carry", "it's one of the more affordable electric dirt bikes we carry"],
  ["Before you decide, look at the Sting R MX4. It costs only $100 more at $3,800 and brings an 8 kW peak motor and a bigger 60V 45Ah battery, for about 6 pounds of extra weight. The MX3 still makes sense if you want the lightest bike in the Sting line or the lowest price. Compared with the Sur-Ron Light Bee X at $4,400, the MX3 saves you $1,601.", "The next step up is the Sting R MX4 at $3,800. For $600 more it brings an 8 kW peak motor and a bigger 60V 45Ah battery, at the cost of about 6 pounds. The MX3 is the better choice if you want the lightest bike in the Sting line or would rather spend that $600 on a helmet, boots and body armor. Compared with the Sur-Ron Light Bee X at $4,400, the MX3 saves you $1,200."],
  ['For the extra $100, the MX4', 'For the extra $600, the MX4']);
rep(g('talaria-sting-r-mx4'), ['a clear step up from the Sting MX3 for $100 more', 'a clear step up from the Sting MX3 for $600 more'],
  ['At $3,800 it costs just $100 more than the entry Sting MX3, and it brings an 8 kW peak motor and a 60V 45Ah battery, up from 6 kW and 38.4Ah. That makes it the stronger buy of the two for most people.', "At $3,800 it costs $600 more than the entry Sting MX3, and it brings an 8 kW peak motor and a 60V 45Ah battery, up from 6 kW and 38.4Ah. If you plan to ride hard or often, that's money well spent."],
  ["The MX4 costs well under both and sits far below our $5,000 category median, which is why it's so often the value pick in this class.", "The MX4 costs less than both and sits well below our $5,000 category median, which is why it's so often the value pick in this class."], ['The Sting R MX4 is much cheaper, at', 'The Sting R MX4 is cheaper, at']);
rep(g('talaria-sting-r-mx5-pro'), ['it costs $801 more than the MX4', 'it costs $450 more than the MX4']);
rep(g('talaria-komodo-new-2026'), ['$1,999 above the Sting R MX5 Pro', '$1,449 above the Sting R MX5 Pro'], ['it costs $1,999 more than', 'it costs $1,449 more than']);
rep(g('e-ride-pro-ss-2-0'), ['a much cheaper 72V bike', 'a cheaper 72V bike']);
rep(g('ssr-sr-e8-pro'), ['Talaria Sting MX3 ($3,200) and MX4 ($3,800) cost less', 'Talaria Sting MX3 ($3,200) cost less']);
rep(g('ssr-sr-e8-pro'), ['The EMORTAL Rogue MX-01 ($959), HappyRun G300 Pro ($1,899) and Talaria', 'The EMORTAL Rogue MX-01 ($959), HappyRun G300 Pro ($1,899) and Talaria']);
rep(g('trek-powerfly-fs-9-9'), ['$6,500', '$5,400']); rep(g('trek-powerfly-fs-7'), ['$6,500', '$5,400']);
rep(g('cannondale-moterra-neo-carbon-2'), ['Trek Powerfly FS 9 Equipped ($6,500)', 'Trek Powerfly FS 9 Equipped ($5,400)']);
rep(g('giant-reign-eplus-pro'), ['It also sits one step below the Trek Powerfly FS 9 Equipped at $6,500', 'It also sits one step above the Trek Powerfly FS 9 Equipped at $5,400']);

let p = t('talaria-sting-mx3-vs-sting-r-mx4');
p.description = 'Talaria Sting MX3 vs Sting R MX4: $600 separates them, and the motor and battery are different. Here is how to decide where to start.';
rep(p, ['Both share the same basic platform, and only $100 separates them, so the decision comes down to motor, battery and weight.', 'Both share the same basic platform, and $600 separates them, so the decision comes down to how much you value extra power and range.'],
  ['For most people the Sting R MX4 is the one to buy. It costs $3,800 against $3,200 for the Sting MX3, and that $100 gets you an 8 kW peak motor instead of 6 kW and a 60V 45Ah battery instead of 38.4Ah. The MX3 is still a good bike, and at about 139 pounds it is around 6 pounds lighter. Choose it if you want the lightest Sting or the lowest price.', 'The Sting MX3 at $3,200 is the better value if this is your first electric dirt bike or you ride for an hour or two at a time. The Sting R MX4 at $3,800 is worth the extra $600 if you ride hard or ride long, because you get an 8 kW peak motor instead of 6 kW and a 60V 45Ah battery instead of 38.4Ah. The MX3 is also about 6 pounds lighter, at 139 pounds.'],
  ["The gap is small: $3,200 for the MX3 and $3,800 for the MX4 in our store. For that $100 you get about a third more peak power and roughly 420Wh of extra battery, which is far less than either upgrade would cost you later. Price alone shouldn't decide this one unless your budget really stops at the MX3.", "In our store the MX3 is $3,200 and the MX4 is $3,800. For that $600 you get about a third more peak power and roughly 420Wh of extra battery. Adding either one later usually costs more than buying it up front, so decide now whether you'll want it. If you still need a helmet, boots and body armor, though, spend the $600 there first."],
  ['matter more to you than saving $100 or 6 pounds', 'matter more to you than saving $600 and 6 pounds'],
  ['often ask whether the extra $100 is "worth it," and for most riders the honest answer is yes.', 'often ask whether the extra $600 is "worth it," and the honest answer depends on how you ride.'],
  ['is that the MX4 is the better buy for most riders. It costs $100 more and brings an 8 kW peak motor and a bigger battery, while the MX3 is about 6 pounds lighter.', 'is that the MX3 at $3,200 is the better value for new and occasional riders, while the MX4 at $3,800 suits people who ride harder or longer and want its 8 kW peak motor and bigger battery.'],
  ['With only $100 between them, most beginners will be happier with the MX4 in the long run.', "If the $600 matters to you, start with the MX3 and put the difference into protective gear."]);
rep(t('talaria-sting-r-mx4-vs-komodo'), ['so you could buy almost two MX4s for the price of one Komodo', 'a gap of $1,899'], ['for $801 more than the MX4', 'for $450 more than the MX4']);
rep(t('segway-xaber-300-vs-talaria'), ["the $1,599 to $2,400 you'd save on a Sting", "the $1,049 to $1,499 you'd save on a Sting"]);
rep(t('best-electric-dirt-bikes-under-5000'), ['for $3,200, less than most competitors offering similar performance', 'for $3,200, which undercuts most established names']);
p = t('trek-rail-7-vs-powerfly-fs-9-9'); rep(p, ['$6,500', '$5,400']);
rep(p, ['With the same motor output and battery size on both, that $1,000 mostly pays for equipment and everyday practicality, not trail performance. If trail performance is what you care about, the cheaper bike is the better one.', "With only $100 between them, and the same motor output and battery size on both, price shouldn't decide this one. You're choosing between longer travel and lower weight on the Rail, or a rack, fenders and lights on the Powerfly. Pick the one that matches how you'll ride most weeks."],
  ["If you'd use the rack every week, the Powerfly's higher price makes sense. If you'd take the fenders off, you're paying for parts you don't want.", "If you'd use the rack every week, the Powerfly is excellent value, because you'd pay extra to add all of this to a Rail 7. If you'd take the fenders off, you'd be better served by the Rail."]);
rep(t('best-electric-mountain-bikes-under-8000'), ['The Powerfly FS 9 Equipped costs more at $6,500 because it adds a rack, fenders and lights, which makes it', 'The Powerfly FS 9 Equipped at $5,400 adds a rack, fenders and lights, which makes it']);

// ---- specs
const YM = 'Shimano EP801 mid-drive, 85 Nm torque', YS = '170mm front, 160mm rear travel', FZ = 'Fazua Ride 50 Trail mid-drive, 250W (350W peak), 58 Nm torque';
const S = {
  'woom-up-5-ages-7-11-24': { weight: '~35 lbs', motorPower: FZ, battery: '250Wh, removable', topSpeed: '~15.5 mph assisted (European version)', riderHeight: '50-57 in', wheelSize: '24 in' },
  'woom-up-6-ages-9-14-26': { weight: '36.4 lbs without pedals', motorPower: FZ, battery: '250Wh, removable', topSpeed: '~15.5 mph assisted (European version)', riderHeight: '55-65 in', wheelSize: '26 in' },
  'yeti-160e-c2': { weight: '~50 lbs (size M)', motorPower: YM, battery: '630Wh', topSpeed: '20 mph (Class 1)', suspension: YS },
  'yeti-160e-c3': { weight: '50.2 lbs (claimed)', motorPower: YM, battery: '630Wh', topSpeed: '20 mph (Class 1)', suspension: YS },
  'yeti-160e-t2': { weight: '49.9 lbs (claimed)', motorPower: YM, battery: '630Wh', topSpeed: '20 mph (Class 1)', suspension: YS },
  'zero-fx': { weight: '~289 lbs', motorPower: '34 kW (46 hp) peak, 78 lb-ft torque', battery: '7.2 kWh maximum, 6.3 kWh nominal', topSpeed: '85 mph', range: 'up to 102 mi city claimed, 57-65 mi at highway speeds', chargeTime: '~9 hours (standard outlet)' },
  'zero-xb-2026': { weight: '139 lbs', motorPower: '7.5 kW (10 hp) peak, 42 Nm motor torque', battery: '2.4 kWh, swappable', topSpeed: '50 mph', range: '40 mi at a steady 31 mph', chargeTime: '~2.5 hours (to 95%)', seatHeight: '32.7 in' },
  'zero-xe-2026': { weight: '223 lbs', motorPower: '15.5 kW (20.8 hp) peak, 58 Nm motor torque', battery: '4.3 kWh, removable', topSpeed: '53-60 mph, depending on model year', range: '65 mi at a steady 31 mph', chargeTime: '~5.2 hours (to 95%)', seatHeight: '35.4 in' },
  'bell-moto-10-spherical': { weight: '1,600 g ±50 g (size M)', shell: 'Segmented 3K carbon', impactProtection: 'Spherical, powered by Mips', certification: 'DOT and Snell (US version)' },
  'fox-racing-v3-rs-carbon': { weight: '~1,230 g (size M, V3 RS)', shell: 'Carbon fiber', impactProtection: 'Mips Integra Split', certification: 'DOT and ECE 22.06' },
  'alpinestars-tech-7-boots': { weight: '2.2-3.3 kg per pair, depending on size', material: 'Microfiber with TPU protection', ankleSystem: 'Dual pivot', sole: 'Replaceable', certification: 'CE EN 13634:2017' },
  '100-percent-armega-goggles': { lens: 'Injection-molded, about 2 mm thick', frameFoam: 'Triple layer', lensChange: 'Quick-release system' },
  'klim-dakar-gloves': { palm: 'Synthetic suede', backOfHand: 'Stretch corded nylon', certification: 'CE EN 13594:2015, Level 1 KP' },
  'uswe-raw-12-hydration-pack': { weight: '~590 g without bladder', storageCapacity: '12 liters', bladder: '3 liters (100 oz), included', harness: 'NDM 1.2 bounce-free' },
  'specialized-levo-range-extender-battery': { weight: '~1,600 g (claimed)', battery: '280Wh', fits: 'Levo 4, Levo R, Vado 3 and Vado 3 X', doesNotFit: 'Turbo SL models', cable: 'Sold separately' },
  'giant-energypak-range-extender': { weight: '1,800 g', battery: '240-250Wh', mounting: 'Bottle cage position, mounting plate needed', worksWith: 'Giant and Liv E+ bikes with a 500Wh or 625Wh main battery' },
  'ecoflow-portable-power-station': { model: 'DELTA 3 series', weight: '27.6 lbs', capacity: '1,024Wh (LFP)', output: '1,800W, 3,600W surge', chargeTime: '~56 minutes from a wall outlet', cycleLife: '4,000 cycles to 80%' },
};
for (const [s, v] of Object.entries(S)) if (g(s)) g(s).specs = v;
g('zero-xe-2026').images = g('zero-xe-2026').images.filter(x => x !== 'zero-xe-2026-2.webp'); // that photo is the smaller XB
rep(g('specialized-levo-range-extender-battery'), ["It's built for the Turbo Levo platform, but exact compatibility can depend on your bike's specific configuration and model year.", "It fits the Levo 4 and other bikes on Specialized's 3.1 full-power system, including the Levo R, Vado 3 and Vado 3 X. It doesn't fit Turbo SL bikes or older Levos, and the connecting cable is sold separately."],
  ['Packs in this class from Specialized are commonly in the 280Wh range, adding', "It holds 280Wh and fits the current Levo 4 generation, adding"], ['Packs in this class are commonly in the 280Wh range, giving', 'It holds 280Wh, giving']);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const a = P.filter(x => x.category === 'adult-electric-dirt-bikes').map(x => x.price).sort((x, y) => x - y), m = P.filter(x => x.category === 'electric-mountain-bikes').map(x => x.price).sort((x, y) => x - y);
console.log('medians', a[14], m[14], 'specs', P.filter(x => x.specs).length, '/', P.length);
wr('products.json', P); wr('posts.json', T);
