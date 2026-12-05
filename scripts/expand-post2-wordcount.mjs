import fs from 'fs';
import path from 'path';
const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const p = posts.find((x) => x.slug === 'sur-ron-electric-bike-for-sale-buying-guide');
if (!p) throw new Error('not found');

function once(oldStr, newStr) {
  const c = p.body.split(oldStr).length - 1;
  if (c !== 1) throw new Error('expected 1 occurrence, found ' + c + ': ' + oldStr.slice(0, 50));
  p.body = p.body.replace(oldStr, newStr);
}

once(
  `<li><a href="#shipping-and-support">Shipping and support on a Sur-Ron order</a></li>`,
  `<li><a href="#shipping-and-support">Shipping and support on a Sur-Ron order</a></li>\n<li><a href="#maintenance-sur-ron">Ongoing maintenance to budget for</a></li>`,
);

once(
  `<h2 id="which-model">Which Sur-Ron model actually fits you</h2><p>The Light Bee X is the lightest and most accessible entry into the platform, the Ultra Bee is the mid-size bike most people picture when they think "Sur-Ron," and the Storm Bee is the flagship for riders who want maximum power and range. Matching the right size to your weight and riding plans matters more than chasing the top-of-range model by default.</p>`,
  `<h2 id="which-model">Which Sur-Ron model actually fits you</h2><p>The Light Bee X is the lightest and most accessible entry into the platform, the Ultra Bee is the mid-size bike most people picture when they think "Sur-Ron," and the Storm Bee is the flagship for riders who want maximum power and range. Matching the right size to your weight and riding plans matters more than chasing the top-of-range model by default. A lighter, newer rider or someone planning mostly casual trail riding is usually better served by the Light Bee X's lower seat height and more forgiving power delivery, while a heavier or more experienced rider chasing serious trail or enduro performance will get more actual value from the Ultra Bee or Storm Bee's higher power ceiling. Think about your typical ride -- tight technical trails versus open, faster terrain -- before deciding which end of the lineup actually fits.</p>`,
);

once(
  `<h2 id="price-expectations">What realistic Sur-Ron pricing looks like</h2><p>Real Sur-Ron pricing varies meaningfully by model tier, and a listing priced dramatically below every other dealer's price for the same model is worth treating with real suspicion rather than excitement. Compare current pricing across a couple of established dealers before assuming any one listing is a genuine deal.</p>`,
  `<h2 id="price-expectations">What realistic Sur-Ron pricing looks like</h2><p>Real Sur-Ron pricing varies meaningfully by model tier, and a listing priced dramatically below every other dealer's price for the same model is worth treating with real suspicion rather than excitement. Compare current pricing across a couple of established dealers before assuming any one listing is a genuine deal. Pricing also shifts with configuration -- a bike with the larger battery option, upgraded suspension, or factory-fitted accessories will carry a real premium over a base configuration of the same model, so make sure you're comparing like-for-like specs, not just the headline model name, when weighing two listings against each other.</p>`,
);

once(
  `<h2 id="new-vs-used">New vs. used Sur-Ron: what changes</h2><p>A used Sur-Ron can be a legitimate way to save money, but battery health and remaining warranty coverage matter far more on a used unit than cosmetic condition does -- ask directly about battery cycle count and whether any manufacturer warranty actually transfers to a new owner. A new Sur-Ron from an authorized dealer removes most of that uncertainty at a higher upfront price.</p>`,
  `<h2 id="new-vs-used">New vs. used Sur-Ron: what changes</h2><p>A used Sur-Ron can be a legitimate way to save money, but battery health and remaining warranty coverage matter far more on a used unit than cosmetic condition does -- ask directly about battery cycle count and whether any manufacturer warranty actually transfers to a new owner. A new Sur-Ron from an authorized dealer removes most of that uncertainty at a higher upfront price. When buying used, also ask whether the bike has been de-restricted or had its controller modified, since an unofficial tune can affect both reliability and whether a warranty claim will actually be honored. A clean service history and clear answers to direct questions are better signals of a sound used bike than a low price alone.</p>`,
);

once(
  `<h2 id="aftermarket">Why the aftermarket ecosystem is part of the price</h2><p>Sur-Ron's genuinely vast aftermarket parts and tuning ecosystem, built up over years of the platform's popularity, is a real part of what you're paying for versus a newer brand -- replacement parts, tuning options and mod support are all meaningfully easier to find than for most alternative brands. Factor this into any price comparison against a cheaper, newer-brand alternative.</p>`,
  `<h2 id="aftermarket">Why the aftermarket ecosystem is part of the price</h2><p>Sur-Ron's genuinely vast aftermarket parts and tuning ecosystem, built up over years of the platform's popularity, is a real part of what you're paying for versus a newer brand -- replacement parts, tuning options and mod support are all meaningfully easier to find than for most alternative brands. Factor this into any price comparison against a cheaper, newer-brand alternative. This depth matters most in the years after purchase: when a brake lever, battery connector or suspension component eventually needs replacing, having a wide pool of compatible aftermarket parts and knowledgeable owners to ask keeps the bike on the trail instead of sitting in a garage waiting on a hard-to-source factory part.</p>`,
);

once(
  `<h2 id="cheap-listings">Why an unusually cheap Sur-Ron listing is a red flag</h2><p>A price dramatically below the going rate for a specific Sur-Ron model is more often a sign of a damaged battery, an unofficial grey-market import, or an outright scam listing than a genuine bargain. If a deal looks too good relative to every other dealer's pricing for the same model, verify the seller's legitimacy before paying anything.</p>`,
  `<h2 id="cheap-listings">Why an unusually cheap Sur-Ron listing is a red flag</h2><p>A price dramatically below the going rate for a specific Sur-Ron model is more often a sign of a damaged battery, an unofficial grey-market import, or an outright scam listing than a genuine bargain. If a deal looks too good relative to every other dealer's pricing for the same model, verify the seller's legitimacy before paying anything. Ask for photos of the actual unit, proof of purchase if it's used, and be wary of any seller unwilling to answer specific questions about battery condition or warranty status -- a legitimate dealer will always be able to confirm these details directly rather than deflecting.</p>`,
);

once(
  `<h2 id="alternatives">When a Sur-Ron alternative makes more sense</h2><p>A Sur-Ron alternative like the <a href="/product/segway-xaber-300-black-diamond/">Segway Xaber 300 — Black Diamond</a> can make sense for a buyer prioritizing a known consumer-tech brand name or a lower upfront price, trading off some of the Sur-Ron platform's aftermarket depth in exchange. It's a legitimate choice for the right buyer, not a downgrade by default.</p>`,
  `<h2 id="alternatives">When a Sur-Ron alternative makes more sense</h2><p>A Sur-Ron alternative like the <a href="/product/segway-xaber-300-black-diamond/">Segway Xaber 300 — Black Diamond</a> can make sense for a buyer prioritizing a known consumer-tech brand name or a lower upfront price, trading off some of the Sur-Ron platform's aftermarket depth in exchange. It's a legitimate choice for the right buyer, not a downgrade by default. If you value a recognizable brand name with its own dedicated support channel over the biggest aftermarket parts pool, or you're specifically drawn to a different suspension or power delivery feel, an alternative is a genuinely reasonable choice rather than a compromise -- just go in understanding what you're trading off either way.</p>`,
);

once(
  `<h2 id="shipping-and-support">Shipping and support on a Sur-Ron order</h2><p>A dealer who ships worldwide and backs every order with manufacturer warranty support is a meaningfully safer buy than a private or unofficial listing, even at a slightly higher price, because you have real recourse if something goes wrong after delivery. Confirm shipping coverage to your location and warranty terms before placing an order.</p>`,
  `<h2 id="shipping-and-support">Shipping and support on a Sur-Ron order</h2><p>A dealer who ships worldwide and backs every order with manufacturer warranty support is a meaningfully safer buy than a private or unofficial listing, even at a slightly higher price, because you have real recourse if something goes wrong after delivery. Confirm shipping coverage to your location and warranty terms before placing an order. Ask specifically how the bike is shipped (partially assembled vs. boxed), what assembly is required on arrival, and what happens if the unit arrives with shipping damage -- a dealer with a clear, documented process for all three is a much safer bet than one who can't answer until something actually goes wrong.</p>\n\n<h2 id="maintenance-sur-ron">Ongoing maintenance to budget for</h2><p>A Sur-Ron needs less routine maintenance than a gas-powered dirt bike, but regular chain tension checks, brake pad inspection, and following the manufacturer's recommended battery charging range all matter for long-term reliability. Because the aftermarket is so active, replacement parts and consumables (tires, pads, chains) are generally easy to source and reasonably priced compared to a less established platform. Budgeting modestly for these basics, and keeping the battery in its recommended charge range during storage rather than leaving it fully depleted or fully charged for long periods, will keep the bike running well for years.</p>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post2 new word count:', words);
