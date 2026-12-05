import fs from 'fs';
import path from 'path';
const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const p = posts.find((x) => x.slug === 'electric-gravel-bikes-buying-guide');
if (!p) throw new Error('not found');

function once(oldStr, newStr) {
  const c = p.body.split(oldStr).length - 1;
  if (c !== 1) throw new Error('expected 1 occurrence, found ' + c + ': ' + oldStr.slice(0, 50));
  p.body = p.body.replace(oldStr, newStr);
}

once(
  `<li><a href="#before-you-buy-gravel">Questions to ask before you buy</a></li>`,
  `<li><a href="#before-you-buy-gravel">Questions to ask before you buy</a></li>\n<li><a href="#maintenance-gravel">Ongoing maintenance to expect</a></li>\n<li><a href="#comparison-table-gravel">Quick-pick comparison table</a></li>`,
);

once(
  `<h2 id="motor-placement">Motor placement: hub vs. mid-drive on gravel</h2><p>A mid-drive motor is generally the better choice for gravel riding, since it keeps weight centered and low for better handling over loose or uneven surfaces, whereas a hub motor can feel less natural when the bike shifts weight on rough terrain. Most serious electric gravel bikes use mid-drive systems for exactly this reason.</p>`,
  `<h2 id="motor-placement">Motor placement: hub vs. mid-drive on gravel</h2><p>A mid-drive motor is generally the better choice for gravel riding, since it keeps weight centered and low for better handling over loose or uneven surfaces, whereas a hub motor can feel less natural when the bike shifts weight on rough terrain. Most serious electric gravel bikes use mid-drive systems for exactly this reason. A mid-drive system also works with the bike's existing gearing, delivering assist proportional to how hard you're pedaling rather than a fixed push, which feels far more natural on the kind of punchy, variable-grade climbs gravel routes tend to include.</p>`,
);

once(
  `<h2 id="frame-material">Why frame material matters more here</h2><p>Frame material matters more on a gravel bike than on a road bike, since gravel riding transmits more vibration and impact through the frame -- a quality carbon frame like the <a href="/product/cannondale-topstone-neo-carbon-3/">Cannondale Topstone Neo Carbon 3</a> absorbs this better than a budget aluminum build, improving comfort on longer rides. Factor this into your comparison, not just the motor and battery specs.</p>`,
  `<h2 id="frame-material">Why frame material matters more here</h2><p>Frame material matters more on a gravel bike than on a road bike, since gravel riding transmits more vibration and impact through the frame -- a quality carbon frame like the <a href="/product/cannondale-topstone-neo-carbon-3/">Cannondale Topstone Neo Carbon 3</a> absorbs this better than a budget aluminum build, improving comfort on longer rides. Factor this into your comparison, not just the motor and battery specs. Carbon layup quality varies between brands and price tiers too, so a genuinely well-engineered carbon frame at a mid-range price can outperform a lower-quality carbon build at a similar cost -- read beyond the headline "carbon frame" marketing claim when comparing two similarly priced options.</p>`,
);

once(
  `<h2 id="battery-and-range-gravel">Battery capacity and real-world range</h2><p>Real-world range on gravel depends heavily on terrain roughness and assist level, so a battery rated for strong road range will deliver meaningfully less on loose, hilly gravel. The <a href="/product/giant-revolt-eplus-pro/">Giant Revolt E+ Pro</a> is a reasonable mid-capacity option for riders doing longer mixed-surface routes without needing the heaviest available pack.</p>`,
  `<h2 id="battery-and-range-gravel">Battery capacity and real-world range</h2><p>Real-world range on gravel depends heavily on terrain roughness and assist level, so a battery rated for strong road range will deliver meaningfully less on loose, hilly gravel. The <a href="/product/giant-revolt-eplus-pro/">Giant Revolt E+ Pro</a> is a reasonable mid-capacity option for riders doing longer mixed-surface routes without needing the heaviest available pack. If you're planning genuinely long bikepacking-style routes with limited charging access, range extenders or a second battery may be worth factoring into your total budget rather than assuming the stock battery alone will cover a full multi-hour day on rough terrain.</p>`,
);

once(
  `<h2 id="tire-clearance">Tire clearance and surface versatility</h2><p>Wider tire clearance genuinely expands what a gravel bike can handle, from smooth fire roads to rougher singletrack, so check a model's maximum tire width against the terrain you actually plan to ride rather than assuming all electric gravel bikes clear the same width. This is one of the most overlooked specs in a gravel bike comparison.</p>`,
  `<h2 id="tire-clearance">Tire clearance and surface versatility</h2><p>Wider tire clearance genuinely expands what a gravel bike can handle, from smooth fire roads to rougher singletrack, so check a model's maximum tire width against the terrain you actually plan to ride rather than assuming all electric gravel bikes clear the same width. This is one of the most overlooked specs in a gravel bike comparison. Running slightly wider tires at lower pressure also improves comfort and grip on loose surfaces without adding meaningful rolling resistance on smoother sections, so don't assume a narrower, road-like tire is automatically the faster or better choice for genuinely mixed-surface riding.</p>`,
);

once(
  `<h2 id="gearing-range">Gearing range for mixed terrain</h2><p>A wide gearing range matters more on gravel than on pavement, since you'll encounter steeper, looser climbs where a narrower road-bike gear range falls short. Check the specific gearing range on any model you're considering against the terrain you'll actually ride, not just the motor's assist rating.</p>`,
  `<h2 id="gearing-range">Gearing range for mixed terrain</h2><p>A wide gearing range matters more on gravel than on pavement, since you'll encounter steeper, looser climbs where a narrower road-bike gear range falls short. Check the specific gearing range on any model you're considering against the terrain you'll actually ride, not just the motor's assist rating. A wide-range single-chainring (1x) drivetrain is common on electric gravel bikes specifically because it simplifies shifting on technical terrain while still covering a genuinely wide gear range, which is one reason many models in this category have moved away from the double-chainring setups still common on pure road bikes.</p>`,
);

once(
  `<h2 id="weight-considerations">Weight: where it matters and where it doesn't</h2><p>Bike weight matters more on a gravel bike you'll be lifting over obstacles, carrying up stairs, or riding long distances than it does for a short commute -- the <a href="/product/trek-checkpointplus-sl-5/">Trek Checkpoint+ SL 5</a>'s lighter build is a genuine advantage for that kind of riding. For shorter, flatter routes, a slightly heavier build with a bigger battery can be the smarter trade.</p>`,
  `<h2 id="weight-considerations">Weight: where it matters and where it doesn't</h2><p>Bike weight matters more on a gravel bike you'll be lifting over obstacles, carrying up stairs, or riding long distances than it does for a short commute -- the <a href="/product/trek-checkpointplus-sl-5/">Trek Checkpoint+ SL 5</a>'s lighter build is a genuine advantage for that kind of riding. For shorter, flatter routes, a slightly heavier build with a bigger battery can be the smarter trade. Total system weight also affects how the bike feels when the motor assist cuts out at higher speeds or on a dead battery, so a lighter overall build genuinely rides better unassisted than a heavier one, which matters if you ever plan longer rides beyond the battery's range.</p>`,
);

once(
  `<h2 id="gravel-vs-road">Electric gravel bike vs. electric road bike</h2><p>An electric gravel bike trades some road-bike efficiency for genuine off-pavement capability and wider tire clearance -- the right choice depends entirely on whether your actual routes include unpaved surfaces. Don't buy a gravel bike purely for its rugged look if your riding is exclusively on pavement; a road-focused model will usually ride better there.</p>`,
  `<h2 id="gravel-vs-road">Electric gravel bike vs. electric road bike</h2><p>An electric gravel bike trades some road-bike efficiency for genuine off-pavement capability and wider tire clearance -- the right choice depends entirely on whether your actual routes include unpaved surfaces. Don't buy a gravel bike purely for its rugged look if your riding is exclusively on pavement; a road-focused model will usually ride better there. If your riding is a genuine mix -- commuting on pavement during the week, exploring fire roads or trails on weekends -- a gravel bike's versatility is usually the better long-term choice even if it gives up a small amount of pure-road efficiency compared to a dedicated road model.</p>`,
);

once(
  `<h2 id="before-you-buy-gravel">Questions to ask before you buy</h2><p>Before buying, ask directly about maximum tire clearance, real-world battery range for your typical terrain, and warranty coverage on the motor and battery specifically. Our sales desk can confirm all three for any current electric gravel model before you order.</p>`,
  `<h2 id="before-you-buy-gravel">Questions to ask before you buy</h2><p>Before buying, ask directly about maximum tire clearance, real-world battery range for your typical terrain, and warranty coverage on the motor and battery specifically. Our sales desk can confirm all three for any current electric gravel model before you order. It's also worth asking what accessory mounts (racks, fenders, bottle cages) the frame supports, especially if you're planning longer bikepacking-style trips rather than shorter recreational rides.</p>

<h2 id="maintenance-gravel">Ongoing maintenance to expect</h2><p>An electric gravel bike needs the same drivetrain and brake maintenance as any quality bike, plus firmware updates and battery care specific to the motor system. Gravel riding tends to expose the drivetrain to more dirt and grit than road riding, so more frequent chain cleaning and lubrication is worth budgeting for if you're riding rougher routes regularly. Keep the battery within its recommended storage charge range during the off-season, and have the motor and suspension (if equipped) serviced on the manufacturer's recommended interval to keep the bike performing reliably for years.</p>

<h2 id="comparison-table-gravel">Quick-pick comparison table</h2><p>Here's how four current electric gravel models compare on the factors that matter most for mixed-surface riding.</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0"><thead><tr style="border-bottom:2px solid #ddd"><th style="text-align:left;padding:.5rem">Model</th><th style="text-align:left;padding:.5rem">Best for</th><th style="text-align:left;padding:.5rem">Frame</th><th style="text-align:left;padding:.5rem">Price tier</th></tr></thead><tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/specialized-turbo-creo-sl-comp-carbon/">Specialized Turbo Creo SL Comp Carbon</a></td><td style="padding:.5rem">Lightweight, long rides</td><td style="padding:.5rem">Carbon</td><td style="padding:.5rem">Premium</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/trek-checkpointplus-sl-5/">Trek Checkpoint+ SL 5</a></td><td style="padding:.5rem">Weight-conscious mixed-surface riding</td><td style="padding:.5rem">Carbon</td><td style="padding:.5rem">Mid-range</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/cannondale-topstone-neo-carbon-3/">Cannondale Topstone Neo Carbon 3</a></td><td style="padding:.5rem">Comfort on rougher gravel</td><td style="padding:.5rem">Carbon</td><td style="padding:.5rem">Mid-range</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/giant-revolt-eplus-pro/">Giant Revolt E+ Pro</a></td><td style="padding:.5rem">Longer mixed-surface routes</td><td style="padding:.5rem">Aluminum/Carbon</td><td style="padding:.5rem">Mid-range</td></tr>
</tbody></table>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post5 new word count:', words);
