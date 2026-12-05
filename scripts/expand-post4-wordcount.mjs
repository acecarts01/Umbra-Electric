import fs from 'fs';
import path from 'path';
const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const p = posts.find((x) => x.slug === 'best-electric-bike-for-kids');
if (!p) throw new Error('not found');

function once(oldStr, newStr) {
  const c = p.body.split(oldStr).length - 1;
  if (c !== 1) throw new Error('expected 1 occurrence, found ' + c + ': ' + oldStr.slice(0, 50));
  p.body = p.body.replace(oldStr, newStr);
}

once(
  `<li><a href="#before-you-buy-kids">Questions to ask before you buy</a></li>`,
  `<li><a href="#before-you-buy-kids">Questions to ask before you buy</a></li>\n<li><a href="#comparison-table-kids">Quick-pick comparison by age bracket</a></li>`,
);

once(
  `<h2 id="age-brackets">Matching the bike to your child's age bracket</h2><p>Electric bikes for kids are generally built around specific age and height brackets, and a bike sized for an older child is genuinely harder and less safe for a younger one to control, regardless of how capable the bike is on paper. Always check the manufacturer's age and height recommendation first, before comparing features.</p>`,
  `<h2 id="age-brackets">Matching the bike to your child's age bracket</h2><p>Electric bikes for kids are generally built around specific age and height brackets, and a bike sized for an older child is genuinely harder and less safe for a younger one to control, regardless of how capable the bike is on paper. Always check the manufacturer's age and height recommendation first, before comparing features. Age brackets typically span a few years precisely because kids within that range vary in height and strength, so use your child's actual current height against the manufacturer's chart rather than relying on age alone -- a tall 7-year-old and a smaller 9-year-old may fit entirely different models.</p>`,
);

once(
  `<h2 id="speed-limiting">Why a speed limiter matters more than top speed</h2><p>An adjustable speed limiter that lets you cap a young or new rider's top speed is a more important safety feature than the bike's maximum speed rating, since it lets the bike grow with your child's skill rather than exposing a beginner to full power immediately. Look specifically for this feature and confirm it before buying, not just the headline top speed number.</p>`,
  `<h2 id="speed-limiting">Why a speed limiter matters more than top speed</h2><p>An adjustable speed limiter that lets you cap a young or new rider's top speed is a more important safety feature than the bike's maximum speed rating, since it lets the bike grow with your child's skill rather than exposing a beginner to full power immediately. Look specifically for this feature and confirm it before buying, not just the headline top speed number. A good speed limiter setup lets you start your child at a genuinely slow, controlled pace for the first several rides and raise the ceiling gradually as their confidence and bike-handling skill actually improve, rather than forcing an all-or-nothing choice on day one.</p>`,
);

once(
  `<h2 id="sizing-and-growth-room">Sizing and growth room</h2><p>A bike with some adjustable seat and bar height gives a little genuine growth room without forcing an early upgrade, but don't buy deliberately oversized "to grow into" -- an ill-fitting bike is harder to control safely right now, which matters more than saving on a future upgrade. Check the manufacturer's height chart against your child's current height, not a hoped-for future one.</p>`,
  `<h2 id="sizing-and-growth-room">Sizing and growth room</h2><p>A bike with some adjustable seat and bar height gives a little genuine growth room without forcing an early upgrade, but don't buy deliberately oversized "to grow into" -- an ill-fitting bike is harder to control safely right now, which matters more than saving on a future upgrade. Check the manufacturer's height chart against your child's current height, not a hoped-for future one. Your child should be able to place both feet flat on the ground while seated and reach the brake levers comfortably without stretching -- if either of those isn't true at the shop or on delivery, the bike is the wrong size regardless of what the age label says.</p>`,
);

once(
  `<h2 id="safety-features">Safety features actually worth paying for</h2><p>Reliable mechanical or hydraulic disc brakes, reflective elements, and a properly functioning speed limiter are the safety features genuinely worth paying for on a kids' electric bike -- flashy extras like app connectivity add little to actual safety. Prioritize these fundamentals over cosmetic features when comparing similarly priced models.</p>`,
  `<h2 id="safety-features">Safety features actually worth paying for</h2><p>Reliable mechanical or hydraulic disc brakes, reflective elements, and a properly functioning speed limiter are the safety features genuinely worth paying for on a kids' electric bike -- flashy extras like app connectivity add little to actual safety. Prioritize these fundamentals over cosmetic features when comparing similarly priced models. A properly fitted, certified helmet paired to the bike matters just as much as anything on the bike itself, and shouldn't be treated as a separate afterthought purchase -- budget for it as part of the total cost of getting your child riding safely.</p>`,
);

once(
  `<h2 id="battery-handling">Battery handling for a young rider</h2><p>A removable, moderate-capacity battery is usually the right choice for a kids' bike, since it keeps total bike weight manageable for a young rider to handle on and off the bike, at curbs, or loading into a vehicle. A bigger battery adds weight and cost without adding real benefit for typical short, supervised rides.</p>`,
  `<h2 id="battery-handling">Battery handling for a young rider</h2><p>A removable, moderate-capacity battery is usually the right choice for a kids' bike, since it keeps total bike weight manageable for a young rider to handle on and off the bike, at curbs, or loading into a vehicle. A bigger battery adds weight and cost without adding real benefit for typical short, supervised rides. A removable battery also makes charging and storage simpler for a parent to manage directly, rather than needing to move or plug in the entire bike, and makes it easier to keep the battery out of a young child's reach when it's charging.</p>`,
);

once(
  `<h2 id="supervision-and-where-to-ride">Supervision and where kids should actually ride</h2><p>Direct adult supervision and riding in appropriate, low-traffic areas matter more to actual safety outcomes than any single feature on the bike itself. Set clear ground rules on where and how your child can ride before the first ride, not after.</p>`,
  `<h2 id="supervision-and-where-to-ride">Supervision and where kids should actually ride</h2><p>Direct adult supervision and riding in appropriate, low-traffic areas matter more to actual safety outcomes than any single feature on the bike itself. Set clear ground rules on where and how your child can ride before the first ride, not after. Driveways, empty parking lots and dedicated bike paths are far better starting environments than a street with any real traffic, and a first few supervised sessions focused purely on braking and the speed limiter's lowest setting pay off enormously in confidence and safety later.</p>`,
);

once(
  `<h2 id="before-you-buy-kids">Questions to ask before you buy</h2><p>Before buying, ask directly about the adjustable speed limiter range, warranty coverage, and whether replacement parts (brake pads, tires) are easily available for the specific model. Our sales desk can confirm all three for any current kids' model before you order.</p>`,
  `<h2 id="before-you-buy-kids">Questions to ask before you buy</h2><p>Before buying, ask directly about the adjustable speed limiter range, warranty coverage, and whether replacement parts (brake pads, tires) are easily available for the specific model. Our sales desk can confirm all three for any current kids' model before you order. It's also worth asking whether the bike arrives mostly assembled or requires significant setup, since a bike that needs extensive assembly may be better handled by an experienced adult or a local shop rather than attempted as a surprise on delivery day.</p>

<h2 id="comparison-table-kids">Quick-pick comparison by age bracket</h2><p>Here's how four current kids' models compare across the age brackets most parents are shopping for.</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0"><thead><tr style="border-bottom:2px solid #ddd"><th style="text-align:left;padding:.5rem">Model</th><th style="text-align:left;padding:.5rem">Best age bracket</th><th style="text-align:left;padding:.5rem">Style</th><th style="text-align:left;padding:.5rem">Price tier</th></tr></thead><tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/woom-up-5-ages-7-11-24/">Woom UP 5</a></td><td style="padding:.5rem">Ages 7-11</td><td style="padding:.5rem">Pedal-assist, lightweight</td><td style="padding:.5rem">Mid-range</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/aventon-sinch-jr-kids-folding/">Aventon Sinch Jr.</a></td><td style="padding:.5rem">Older kids, folding/portable needs</td><td style="padding:.5rem">Folding, pedal-assist</td><td style="padding:.5rem">Accessible</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/cannondale-trail-neo-1-jr/">Cannondale Trail Neo 1 Jr.</a></td><td style="padding:.5rem">Growing, trail-curious riders</td><td style="padding:.5rem">Pedal-assist trail</td><td style="padding:.5rem">Mid-range</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/giant-talon-eplus-29-jr/">Giant Talon E+ 29 Jr.</a></td><td style="padding:.5rem">Older, off-road-curious kids</td><td style="padding:.5rem">Pedal-assist trail</td><td style="padding:.5rem">Mid-range</td></tr>
</tbody></table>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post4 new word count:', words);
