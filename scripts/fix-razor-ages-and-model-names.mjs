// One-off content correction (owner-approved 2026-12-24), run manually once:
// 1. Razor MX ages now match Razor's owner's manuals (slugs unchanged).
// 2. Listings whose photos identify a real model get that model's name.
// 3. The Husqvarna EE 5 is no longer described as a teen/adult bike.
// Sources: docs/product-specs-research.md.
import fs from 'fs';

const load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const save = (f, d) => fs.writeFileSync(f, JSON.stringify(d, null, 2) + '\n');
const products = load('src/data/products.json');
const posts = load('src/data/posts.json');
const brands = load('src/data/brands.json');
const P = (slug) => products.find((x) => x.slug === slug) ?? (() => { throw new Error(slug); })();
const B = (slug) => posts.find((x) => x.slug === slug) ?? (() => { throw new Error(slug); })();

// Replace inside any string field of obj; every pair must match at least once.
const swap = (obj, pairs, label) => {
  const hits = pairs.map(() => 0);
  const walk = (o) => {
    for (const k of Object.keys(o)) {
      if (typeof o[k] === 'string') {
        pairs.forEach(([a, b], i) => {
          if (o[k].includes(a)) { hits[i] += o[k].split(a).length - 1; o[k] = o[k].split(a).join(b); }
        });
      } else if (o[k] && typeof o[k] === 'object') walk(o[k]);
    }
  };
  walk(obj);
  hits.forEach((n, i) => { if (!n) throw new Error(`${label}: no match for "${pairs[i][0].slice(0, 90)}"`); });
};
const faq = (p, i, q, a) => { p.faqs[i] = { q: q ?? p.faqs[i].q, a }; };

// ---------------------------------------------------------------- Razor
const m350 = P('razor-mx350-ages-7plus');
m350.name = m350.primaryKeyword = 'Razor MX350 (Ages 13+)';
m350.description = "At $399, the Razor MX350 is the most accessible bike in our youth electric dirt bike lineup, rated 13+ at full speed, with a parent-set 10 mph mode for ages 8 and up.";
m350.fullDescription = "Razor's MX line — MX350, MX400, MX500 and MX650 — is the most accessible entry point into youth electric dirt bikes in our range, and at $399 the MX350 shares the lowest price in it with the MX400. Age matters more than price here. Razor's owner's manual rates the MX350 for ages 13 and up at its full 14 mph speed. A parent-controlled switch limits it to 10 mph, and only in that low-speed setting does Razor list a minimum age of 8. Razor does not recommend it for children under 8, and the maximum rider weight is 140 pounds. The two sealed lead-acid batteries give up to 30 minutes of continuous riding and take up to 12 hours to recharge, so plan on one session per charge. The next step in the Razor line is the $499 MX500, rated for ages 14 and up. The MX350 is an off-highway vehicle for private land only, not street-legal, and it should be ridden under adult supervision on flat, dry ground with a properly fitted helmet and full protective gear; check your local OHV laws first. Paying with BTC or USDT earns a 10% discount. Because it falls under our $2,000 free-shipping threshold, it ships for a flat $248 to the US, Europe or worldwide — order through our email form or WhatsApp and our team confirms stock before payment.";
faq(m350, 3, 'What age is the Razor MX350 for?', "Razor's manual rates the MX350 for ages 13 and up at its full 14 mph speed. With the parent-controlled switch set to the 10 mph low-speed setting, the minimum age is 8. The maximum rider weight is 140 pounds in both settings, and Razor says age is only a guide, so consider your child's size and skill too.");

const m400 = P('razor-mx400-ages-12plus');
m400.name = m400.primaryKeyword = 'Razor MX400 (Ages 13+)';
m400.description = "The Razor MX400 matches the MX350 on price, speed and rider limits: $399, 14 mph, rated 13+ at full speed, with a parent-set 10 mph mode for ages 8 and up.";
m400.fullDescription = "The MX400 sits alongside the MX350 at the entry point of Razor's MX line. The two share the same $399 price, and Razor's owner's manual gives them the same limits: ages 13 and up at the full 14 mph speed, or ages 8 and up only when the parent-controlled switch is set to the 10 mph low-speed setting. Both carry a maximum rider weight of 140 pounds, both run for up to 30 minutes of continuous riding and both take up to 12 hours to recharge. That makes the choice between them mostly about styling and what's in stock, not about one suiting an older rider. Above them in the Razor line sit the $499 MX500, rated for ages 14 and up with a 175-pound limit, and the $649 MX650, rated for ages 16 and up with a 220-pound limit. Like every youth electric dirt bike we carry, the MX400 is an off-highway vehicle for private land only — not street-legal, and it should always be ridden under adult supervision with a properly fitted helmet and full protective gear, checked against your state's OHV rules beforehand. A 10% crypto discount applies for BTC or USDT payment. At $399 it ships for a flat $248 to the US, Europe or worldwide; place your order through our email form or WhatsApp and our team confirms pricing and stock first.";
faq(m400, 0, 'Is the Razor MX400 street-legal for my 13-year-old to ride to school?', m400.faqs[0].a);
faq(m400, 3, null, "Razor rates the MX400 for ages 13 and up at full speed with a 140-pound rider limit, at $399. The $499 Razor MX500 is rated for ages 14 and up with a 175-pound limit, a 36V motor and a slightly higher 15 mph top speed. Go by your rider's age, weight and experience when choosing between them.");

const m500 = P('razor-mx500-ages-13plus');
m500.name = 'Razor MX500 (Ages 14+)';
m500.description = 'The Razor MX500 (Ages 14+) is a $499 step up from the MX400, with a 36V motor, a 15 mph top speed and a 175-pound rider weight limit.';
m500.fullDescription = "The MX500 is the third rung in Razor's MX line. Razor's owner's manual rates it for ages 14 and up with a maximum rider weight of 175 pounds, and it's priced $100 above the $399 MX400. The step up is real but modest: a 36V system in place of the smaller bikes' 24V, a 15 mph top speed against 14 mph, and up to 40 minutes of continuous riding against 30. Unlike the MX350 and MX400, it has no lower age rating for younger children, so it isn't a bike to buy early for a child to grow into. It sits below the $649 MX650, which tops out the Razor lineup for ages 16 and up. Riders who want far more power than any Razor offers should look at a properly sized adult machine once they're old enough, not at the small kids' motocross bikes from KTM or Husqvarna, which are built for much younger children. The MX500 is an off-highway vehicle for private land, ridden under adult supervision with a properly fitted helmet and full protective gear — it is not street-legal, so check your state and local OHV laws before riding. Paying with BTC or USDT gets a 10% discount. At $499 it falls under our $2,000 free-shipping threshold and ships for a flat $248 to the US, Europe or worldwide — order through our email form or WhatsApp and our team confirms current stock and pricing before any payment is taken.";
swap(m500.faqs, [['(Ages 13+)', '(Ages 14+)']], 'mx500');
faq(m500, 3, null, "Yes — Razor rates the MX500 for ages 14 and up at $499, just above the $399 Razor MX400, which is rated for ages 13 and up at full speed. The MX500 also raises the rider weight limit from 140 to 175 pounds and runs a 36V motor instead of 24V.");

const m650 = P('razor-mx650-ages-14plus');
m650.name = 'Razor MX650 (Ages 16+)';
m650.description = "At $649, the Razor MX650 (Ages 16+) tops the Razor MX lineup, with a 17 mph top speed and a 220-pound rider weight limit.";
m650.fullDescription = "The MX650 is the top of the Razor MX line we carry. Razor's owner's manual rates it for ages 16 and up with a maximum rider weight of 220 pounds, and at $649 it's the highest priced of the four Razor models, though still far below most bikes in this category. It's also the fastest, at up to 17 mph, with up to 40 minutes of continuous riding per charge. That 16+ rating is two years above the MX500's, so it isn't the next bike for a 14-year-old who has just got comfortable on a smaller Razor. The higher weight limit makes it the one Razor here that suits many older teens and some adults. Riders who outgrow it should move to a properly sized adult electric dirt bike, not to the small kids' motocross bikes from KTM or Husqvarna, which are built for much younger children. The MX650 remains an off-highway vehicle intended for private land — not street-legal, and a properly fitted helmet with full protective gear is essential every time it's ridden; check local OHV laws beforehand. A 10% discount applies for BTC or USDT payment. At $649 it ships for a flat $248 to the US, Europe or worldwide, since it falls under our $2,000 free-shipping threshold; order through our email form or WhatsApp and our team confirms stock and pricing before anything is charged.";
faq(m650, 1, 'Can a 16-year-old ride the Razor MX650 on the street?', m650.faqs[1].a);
faq(m650, 3, null, "Razor rates the MX650 for ages 16 and up with a 220-pound rider limit at $649. The $499 Razor MX500 is rated for ages 14 and up with a 175-pound limit. The MX650 is also faster, at up to 17 mph against 15 mph, so it suits an older, more experienced teen.");

swap(P('ktm-sx-e-5-ages-4-10'), [['the $399 Razor MX350 is a lower-stakes starting point before working up', "the $399 Razor MX350 costs far less, but it's rated for ages 13 and up, or 8 and up only in its low-speed setting, so it doesn't suit younger children. Buy for the child you have now rather than working up"]], 'ktm');
swap(brands.Razor, [['sized and speed-limited by age from 7 and up', "with age ratings from Razor's own manuals: 13+ for the MX350 and MX400 (8+ in the low-speed setting), 14+ for the MX500 and 16+ for the MX650"]], 'brand razor');

// ---------------------------------------------------------------- Razor posts
const rz = B('best-kids-electric-dirt-bikes-under-2000');
swap(rz, [
  ['covers four age brackets from 7 and up. Here are the four Razor models that fit that budget by age.', 'means one of four Razor models. Here are the ages Razor rates each one for, plus weight limits and speeds.'],
  ['Razor MX350 (Ages 7+): the first bike', 'Razor MX350 (Ages 13+, or 8+ in low speed): the first bike'],
  ['Razor MX400 (Ages 12+): more power, same price', 'Razor MX400 (Ages 13+, or 8+ in low speed): same limits, same price'],
  ['Razor MX500 (Ages 13+): the step-up model', 'Razor MX500 (Ages 14+): the step-up model'],
  ['Razor MX650 (Ages 14+): the most capable of the four', 'Razor MX650 (Ages 16+): the most capable of the four'],
  ['(ages 7+), Razor MX400 (ages 12+), Razor MX500 (ages 13+) and', '(ages 13+), Razor MX400 (ages 13+), Razor MX500 (ages 14+) and'],
  ['Razor MX650</a> (ages 14+).', "Razor MX650</a> (ages 16+). Those ages come from Razor's owner's manuals. The MX350 and MX400 also have a parent-set 10 mph mode that lowers their minimum age to 8."],
  ['the entry-level kids electric dirt bike for ages 7 and up', 'the entry-level kids electric dirt bike, rated 13 and up at full speed'],
  ["The Razor MX350 is built for the youngest riders in this lineup, with a lower seat height, reduced top speed and lighter overall build suited to a first-time rider learning the basics. It's the right starting point for most families introducing a child to electric dirt bikes for the first time.", "The Razor MX350 tops out at 14 mph, and Razor rates it for ages 13 and up at that speed. For riders aged 8 to 12, a parent-controlled switch holds it to 10 mph, and that is the only setting they should use. Razor does not recommend it for children under 8, and the rider weight limit is 140 pounds."],
  ["The Razor MX400 steps up to the 12-and-up bracket while staying at essentially the same price point as the MX350, adding a bit more top speed and a larger frame to match an older, more experienced rider. Families with a child who's outgrown the MX350 often move directly to this model.", "The Razor MX400 shares its owner's manual with the MX350, and the limits are identical: 14 mph and ages 13 and up at full speed, 10 mph and ages 8 and up in the low-speed setting, and a 140-pound rider limit. Choose between the two on styling and availability. A child who has outgrown the MX350 has outgrown this one too."],
  ["moves into the 13-and-up bracket with a modest price increase over the two entry models, bringing more top speed and a sturdier frame built for a rider who's spent real time on a dirt bike already and is ready for more capability.", "is rated for ages 14 and up with a modest price increase over the two entry models. It runs a 36V system instead of 24V, reaches 15 mph and raises the rider weight limit to 175 pounds. It has no lower age rating for younger children."],
  ['the most capable kids electric dirt bike for ages 14 and up', 'the most capable of the four, rated for ages 16 and up'],
  ['tops this lineup for the 14-and-up bracket, with', 'tops this lineup for ages 16 and up, with'],
  ["It's the natural landing point for a teenager who's progressed through the earlier models and is ready for something closer to adult-level capability, while still staying well under a $2,000 ceiling.", "It reaches up to 17 mph and carries riders up to 220 pounds, which suits an older teen with real riding time, while still staying well under a $2,000 ceiling."],
  ["a tall, heavier 10-year-old might actually fit the MX400's weight capacity better than the MX350's, even though the age brackets suggest otherwise.", "a tall 13-year-old who weighs more than 140 pounds is already over the limit for the MX350 and MX400, even though the age rating fits. The limits are 140 pounds for the MX350 and MX400, 175 for the MX500 and 220 for the MX650."],
  ["since they all use broadly similar lithium battery technology regardless of which age bracket you're shopping in.", "since they all use sealed lead-acid batteries. Razor allows up to 12 hours for a recharge and advises charging after every ride and before long storage."],
  ["Buying slightly ahead of where your younger child currently sits can sometimes make more sense than buying twice in quick succession, provided their weight already clears the next bracket's listed minimum comfortably.", "Don't buy ahead of where your younger child currently sits, though: the age rating is a safety minimum, not a sizing suggestion."],
  ['The Razor MX350 (ages 7+) is built for the youngest riders in this lineup, with a lower seat height and reduced top speed suited to a child learning the basics.', "The Razor MX350 or MX400. Razor rates both for ages 13 and up at 14 mph, or ages 8 and up when a parent sets the switch to the 10 mph low-speed setting."],
], 'razor post');

swap(B('electric-dirt-bikes-for-kids-guide'), [
  ['An accessible entry point for ages 7 and up, with recommended age climbing with the model number.', 'An accessible entry point. Razor rates both for ages 13 and up at 14 mph, or ages 8 and up in the parent-set 10 mph mode.'],
  ['A step up for older kids and smaller teens.', 'A step up for teens, rated for ages 14 and up.'],
  ["The largest in Razor's MX line, for ages 14 and up.", "The largest in Razor's MX line, for ages 16 and up."],
  ["Younger riders do well on lower-powered models like the KTM SX-E 5 or Razor MX350; teens ready for more can step up to the Razor MX650 or a junior-class machine like the KTM Freeride E-XC Junior.", "Young children need a small motocross bike like the KTM SX-E 5. Razor's MX350 and MX400 start at age 8 in their low-speed setting and 13 at full speed, the MX500 is for ages 14 and up, and the MX650 is for ages 16 and up."],
  ["For a teenager ready to step up from a kids' bike but not yet onto a full adult machine, the KTM Freeride E-XC Junior and the Husqvarna EE 5 youth/adult crossover help bridge that gap &mdash; ask our team if you're not sure which tier fits your rider.", "A teenager who has outgrown a kids' bike needs a properly sized machine, not a bigger-sounding kids' model. The Husqvarna EE 5, for example, is a small kids' motocross bike in the same class as the KTM SX-E 5 &mdash; ask our team if you're not sure which tier fits your rider."],
  ['Razor’s MX350 starts around age 7, and the MX500 and MX650 step up through the young-teen range.', 'Razor rates the MX350 for ages 13 and up (8 and up in its low-speed setting), the MX500 for 14 and up, and the MX650 for 16 and up.'],
], 'kids guide');

swap(B('kids-electric-dirt-bike-buying-guide-by-age'), [
  ['and similar models in this tier give a growing rider', "(rated 13 and up at full speed, or 8 and up in its 10 mph setting) and similar models in this tier give a growing rider"],
  ['like the Razor MX500 or the <a href="/product/ktm-freeride-e-xc-junior/">', 'like the Razor MX500 (ages 14 and up) or the <a href="/product/ktm-freeride-e-xc-junior/">'],
], 'age guide');

// ---------------------------------------------------------------- Husqvarna EE 5
const ee5 = P('husqvarna-ee-5-youth-adult-crossover');
ee5.name = ee5.primaryKeyword = 'Husqvarna EE 5 (Youth Motocross)';
ee5.description = "The Husqvarna EE 5 is a small kids' electric motocross bike with six ride modes and an adjustable seat, in the same class as the KTM SX-E 5, at $3,999.";
ee5.fullDescription = "The Husqvarna EE 5 is a kids' electric motocross bike, not a teen or adult machine. It rolls on 12-inch front and 10-inch rear wheels, weighs about 89 pounds and has a standard seat height of 26.1 inches, so an older teenager or adult will be far too big for it. What it does well is grow with a child: the seat height is adjustable and six ride modes let a parent start gently and add power as skills build, up to a 5 kW peak. The 907 Wh battery charges fully in about 70 minutes, which keeps practice days moving. It's in the same class as the KTM SX-E 5 and GASGAS MC-E 5, and families often compare the three. We also list the EE 5 Kids at $3,199, so ask our team which version and model year each price covers before you order. For a teenager or adult, look at our full-size electric dirt bikes instead. As an off-highway vehicle, the EE 5 is intended for private-land and track use, not public roads, so always have the rider wear a helmet and full protective gear, supervise every session and check state OHV laws before heading out. It ships to the US, Europe and worldwide, free since the order clears our $2,000 threshold.";
faq(ee5, 0, 'Who is the Husqvarna EE 5 built for?', "Children learning motocross. The EE 5 is a small bike with 12-inch and 10-inch wheels, a 26.1-inch standard seat height and six ride modes a parent can step up over time. It's too small for older teens and adults. It is in the same class as, and often compared to, the KTM SX-E 5.");
faq(ee5, 3, null, "They only share a price. The Husqvarna EE 5 is a small kids' motocross bike, while the HappyRun G300 Pro is a full-size machine aimed at adults that reaches 50 mph. The G300 Pro isn't a bike for a child, and the EE 5 isn't one for an older teen or adult.");
swap(P('husqvarna-ee-5-kids'), [["The Husqvarna EE 5 Kids is the dedicated youth build in Husqvarna's EE 5 platform, which also spans a youth/adult crossover model — evidence of a lineup built to grow with a rider rather than get outgrown overnight.", "The Husqvarna EE 5 Kids is Husqvarna's small electric motocross bike for children, with an adjustable seat and six ride modes that let it grow with a young rider rather than get outgrown overnight."]], 'ee5 kids');
swap(P('happyrun-g300-pro'), [['Husqvarna EE 5 crossover, though the two serve very different riders: the EE 5 is sized to work as a youth/adult crossover, while', "Husqvarna EE 5, though the two serve very different riders: the EE 5 is a small kids' motocross bike, while"]], 'g300');
swap(brands.Husqvarna, [
  ['kids and youth/adult crossover models and worldwide shipping', "kids' electric motocross bikes with worldwide shipping"],
  ["Husqvarna's EE 5 platform covers both a dedicated kids build and a youth/adult crossover model, sharing DNA with — and frequently cross-shopped against — the KTM SX-E 5 and Freeride E-XC Junior.", "Husqvarna's EE 5 is a small electric motocross bike for children, sharing DNA with — and frequently cross-shopped against — the KTM SX-E 5 and GASGAS MC-E 5."],
], 'brand husqvarna');
swap(B('best-sur-ron-talaria-alternatives-under-5000'), [
  ['Husqvarna EE 5</a> both work as youth/adult crossover options, which matters if more than one rider in the same household will be using the bike.', "Husqvarna EE 5</a> suit completely different riders: the G300 Pro is a full-size adult bike, while the EE 5 is a small kids' motocross bike for a child in the same household."],
  ['the Husqvarna EE 5 for brand trust and crossover versatility,', "the Husqvarna EE 5 only if you're buying for a child,"],
], 'alternatives post');
swap(B('youth-to-adult-crossover-bikes-when-your-kid-outgrows-the-starter-model'), [
  ['A youth to adult crossover electric dirt bike like the <a href="/product/husqvarna-ee-5-youth-adult-crossover/">Husqvarna EE 5 (Youth/Adult Crossover)</a> uses', 'A youth to adult crossover electric dirt bike uses'],
  ['a pure starter bike like the <a href="/product/husqvarna-ee-5-kids/">Husqvarna EE 5 Kids</a> eventually forces.', 'a pure starter bike eventually forces. Don\'t confuse that with an adjustable kids\' bike: the <a href="/product/husqvarna-ee-5-youth-adult-crossover/">Husqvarna EE 5</a> has an adjustable seat and six ride modes, but with 12-inch and 10-inch wheels it stays a child\'s bike and won\'t fit an older teen or adult.'],
  ['Husqvarna EE 5 Youth/Adult Crossover, a bike designed to scale up as a young rider grows', "Husqvarna EE 5, a kids' motocross bike with adjustable seat height and power"],
  ['The <a href="/product/husqvarna-ee-5-kids/">Husqvarna EE 5 Kids</a> and the crossover EE 5 share real design DNA, but the crossover model is specifically built to extend that usable window rather than cap out quickly.', 'By that measure the <a href="/product/husqvarna-ee-5-kids/">Husqvarna EE 5 Kids</a> is a starter bike, not a crossover: its adjustments stretch the childhood years, and then the rider needs a bigger frame.'],
  ['class="card-soft">Husqvarna EE 5 (Youth/Adult Crossover)</a>', 'class="card-soft">Husqvarna EE 5 (Youth Motocross)</a>'],
  ['A youth to adult crossover electric dirt bike, like the Husqvarna EE 5 (Youth/Adult Crossover), uses', 'A youth to adult crossover electric dirt bike uses'],
], 'crossover post');

// ---------------------------------------------------------------- Giant Trance X Advanced E+ Elite 3
const tr = P('giant-trance-x-eplus-elite');
tr.name = tr.primaryKeyword = 'Giant Trance X Advanced E+ Elite 3';
swap(tr, [
  ["At $4,000, the Giant Trance X E+ Elite is the single most accessible full-suspension electric mountain bike in our entire 27-model lineup — the entry point into Giant's Trance X E+ platform.", "At $4,000, the Giant Trance X Advanced E+ Elite 3 is the lowest-priced bike in our 27-model electric mountain bike lineup, with a carbon front frame and full suspension."],
  ["it's the entry build in Giant's Trance X E+ platform, sitting below the higher-spec Trance X E+ 1 Pro, and it still delivers genuine full-suspension trail capability rather than a hybrid kit bike dressed up as an eMTB. It's the natural starting point for a rider new to electric mountain biking who wants to try the format before committing to carbon frames or premium component groups.", "it's the entry build in Giant's lighter Trance X Advanced E+ Elite platform, pairing a carbon composite frame and aluminum rear triangle with a slim 400 Wh battery and an 85 Nm SyncDrive Pro2 motor. That makes it lighter-feeling than a big-battery eMTB, at the cost of range: the aluminum Trance X E+ 1 Pro carries a larger 625 Wh pack. It suits trail riders who care more about handling than about all-day battery life."],
  ['giving riders entry into the Trance X E+ platform at a lower price than the 1 Pro build above it. Suspension, motor and battery specifics vary by build — confirm configuration with our team.', 'with a carbon front frame, an 85 Nm motor and a 400 Wh battery. It favors light, lively handling over maximum range. Confirm size, color and model year with our team.'],
], 'trance');
swap(tr, [['Trance X E+ Elite', 'Trance X Advanced E+ Elite 3']], 'trance names');
swap(tr, [["the Trance X E+ is full suspension, while the Fathom is a hardtail", 'the Trance is full suspension, while the Fathom is a hardtail']], 'trance faq');
for (const s of ['cannondale-moterra-neo-3', 'giant-fathom-eplus-1-pro', 'giant-trance-x-eplus-1-pro', 'santa-cruz-heckler-sl-cc-x0-axs']) swap(P(s), [['Trance X E+ Elite', 'Trance X Advanced E+ Elite 3']], s);
swap(P('giant-trance-x-eplus-1-pro'), [
  ['Above the entry-level Trance X Advanced E+ Elite 3 sits the Trance X E+ 1 Pro, Giant\'s higher-component build in the same platform, priced at $5,500.', "The Trance X E+ 1 Pro is Giant's aluminum-framed, bigger-battery Trance, priced at $5,500, where the Trance X Advanced E+ Elite 3 is the lighter carbon one with a smaller pack."],
  ["and it keeps the Trance X E+'s trail-focused geometry while stepping up the drivetrain and suspension components over the Elite.", "and its 625 Wh battery gives it more range than the Elite 3's 400 Wh pack for longer trail days."],
], 'trance 1 pro');
swap(B('best-electric-mountain-bikes-under-8000'), [['Trance X E+ Elite', 'Trance X Advanced E+ Elite 3']], 'emtb post');

// ---------------------------------------------------------------- Cannondale Synapse Neo Allroad 2
const sy = P('cannondale-synapse-neo-carbon-2');
sy.name = sy.primaryKeyword = 'Cannondale Synapse Neo Allroad 2';
swap(sy, [
  ["Cannondale's Synapse Neo Carbon electric road bike sits mid-pack in our road and gravel lineup at $4,500", "Cannondale's Synapse Neo Allroad 2 sits mid-pack in our electric road and gravel lineup at $4,500"],
  ["This is drop-bar, road-first geometry: quick handling and genuine pedaling effort, with the motor held in reserve for longer routes, extra climbing, or stringing together back-to-back long days rather than replacing the ride itself. If gravel and mixed surfaces are more your route than pavement, Cannondale's own Topstone Neo Carbon sits right in this same lineup as the adventure-ready counterpart.", "This is the all-road version of the carbon Synapse Neo: drop bars, endurance geometry, wider gravel-ready tires and a 12-speed Shimano GRX 800 drivetrain, with a 28 mph Bosch Performance Line Sprint motor and a 400 Wh battery built into the frame. It handles pavement and light gravel on the same ride. If rougher gravel is your main route, Cannondale's own Topstone Neo Carbon sits right in this same lineup as the more adventure-ready counterpart."],
  ["is Cannondale's electric road bike in a lineup", "is Cannondale's all-road electric bike in a lineup"],
], 'synapse');
swap(sy, [['Synapse Neo Carbon 2', 'Synapse Neo Allroad 2']], 'synapse names');
for (const s of ['specialized-turbo-creo-sl-expert-evo', 'trek-domaneplus-alr-5']) swap(P(s), [['Synapse Neo Carbon 2', 'Synapse Neo Allroad 2']], s);
swap(B('best-electric-gravel-road-bikes-under-6000'), [['while the Synapse Neo Carbon 2 leans toward road-oriented endurance geometry for riders whose routes stay mostly paved.', 'while the Synapse Neo Allroad 2 leans toward road-oriented endurance geometry with wider tires, for riders who mix pavement with some light gravel.']], 'gravel post');

save('src/data/products.json', products);
save('src/data/posts.json', posts);
save('src/data/brands.json', brands);
console.log('done');
