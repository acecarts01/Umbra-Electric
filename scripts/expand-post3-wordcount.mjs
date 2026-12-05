import fs from 'fs';
import path from 'path';
const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const p = posts.find((x) => x.slug === 'electric-mountain-bike-for-beginners');
if (!p) throw new Error('not found');

function once(oldStr, newStr) {
  const c = p.body.split(oldStr).length - 1;
  if (c !== 1) throw new Error('expected 1 occurrence, found ' + c + ': ' + oldStr.slice(0, 50));
  p.body = p.body.replace(oldStr, newStr);
}

once(
  `<li><a href="#common-beginner-mistakes">Common mistakes first-time buyers make</a></li>`,
  `<li><a href="#common-beginner-mistakes">Common mistakes first-time buyers make</a></li>\n<li><a href="#maintenance-emtb">What ongoing maintenance to expect</a></li>`,
);

once(
  `<h2 id="motor-basics">Motor basics: what actually matters first</h2><p>A mid-drive motor from an established maker is the right default for a first eMTB, since it places weight low and central for a natural ride feel and has years of dealer support and spare parts behind it. Don't get distracted by peak-wattage marketing numbers at this stage; consistent, well-tuned power delivery matters more to a new rider than a bigger headline figure.</p>`,
  `<h2 id="motor-basics">Motor basics: what actually matters first</h2><p>A mid-drive motor from an established maker is the right default for a first eMTB, since it places weight low and central for a natural ride feel and has years of dealer support and spare parts behind it. Don't get distracted by peak-wattage marketing numbers at this stage; consistent, well-tuned power delivery matters more to a new rider than a bigger headline figure. The assist modes a motor offers also matter in practice -- a lower, smoother assist setting is genuinely useful while you're still learning to read terrain and manage momentum, and having that option available (rather than only full-power assist) makes the learning curve noticeably gentler.</p>`,
);

once(
  `<h2 id="battery-and-real-range">Battery and real-world range</h2><p>Real-world eMTB range depends heavily on terrain, assist level and rider weight, so treat any manufacturer range figure as a best-case number rather than a guarantee for your actual rides. For a beginner doing shorter local trail loops, a mid-capacity battery is usually plenty -- you don't need to pay for maximum range before you know how far you'll actually ride.</p>`,
  `<h2 id="battery-and-real-range">Battery and real-world range</h2><p>Real-world eMTB range depends heavily on terrain, assist level and rider weight, so treat any manufacturer range figure as a best-case number rather than a guarantee for your actual rides. For a beginner doing shorter local trail loops, a mid-capacity battery is usually plenty -- you don't need to pay for maximum range before you know how far you'll actually ride. As you build fitness and confidence and start riding longer loops or steeper terrain, you'll have a much better sense of what range you actually need, which is a smarter basis for an upgrade decision than guessing upfront.</p>`,
);

once(
  `<h2 id="suspension-travel">How much suspension travel you actually need</h2><p>Most beginner and intermediate trail riding is well served by 130-150mm of suspension travel, and more travel than that generally adds weight and cost without adding benefit until you're riding genuinely rough, technical terrain. Match travel to the trails you'll actually ride, not to the most aggressive bike in the lineup.</p>`,
  `<h2 id="suspension-travel">How much suspension travel you actually need</h2><p>Most beginner and intermediate trail riding is well served by 130-150mm of suspension travel, and more travel than that generally adds weight and cost without adding benefit until you're riding genuinely rough, technical terrain. Match travel to the trails you'll actually ride, not to the most aggressive bike in the lineup. A bike with excessive travel for mellow terrain also tends to feel less responsive and more sluggish on moderate trails, so more travel is not simply a safety margin -- it's a genuine trade-off that should match the terrain you'll realistically be riding most weekends.</p>`,
);

once(
  `<h2 id="full-vs-hardtail">Full suspension vs. hardtail for a first bike</h2><p>A full-suspension eMTB like the <a href="/product/cannondale-moterra-neo-3/">Cannondale Moterra Neo 3</a> gives a more forgiving, confidence-building ride on varied trail surfaces, which is genuinely valuable while you're still building skills. A hardtail eMTB can be a reasonable lower-cost entry if your local trails are smoother, but most new riders progress faster and more comfortably on full suspension.</p>`,
  `<h2 id="full-vs-hardtail">Full suspension vs. hardtail for a first bike</h2><p>A full-suspension eMTB like the <a href="/product/cannondale-moterra-neo-3/">Cannondale Moterra Neo 3</a> gives a more forgiving, confidence-building ride on varied trail surfaces, which is genuinely valuable while you're still building skills. A hardtail eMTB can be a reasonable lower-cost entry if your local trails are smoother, but most new riders progress faster and more comfortably on full suspension. A hardtail is also lighter and generally cheaper to maintain since there's no rear shock to service, which is worth weighing if budget and simplicity matter more to you than maximum comfort on rough terrain.</p>`,
);

once(
  `<h2 id="sizing-and-fit">Getting sizing and fit right from the start</h2><p>Correct frame sizing matters more on an eMTB than on a standard bike, since the added weight makes an ill-fitting frame noticeably harder to control on technical terrain. Always check the manufacturer's height-based size chart and, where possible, test ride before committing rather than guessing from a single measurement.</p>`,
  `<h2 id="sizing-and-fit">Getting sizing and fit right from the start</h2><p>Correct frame sizing matters more on an eMTB than on a standard bike, since the added weight makes an ill-fitting frame noticeably harder to control on technical terrain. Always check the manufacturer's height-based size chart and, where possible, test ride before committing rather than guessing from a single measurement. Standover height and reach both matter beyond just saddle height -- a frame that's technically the "right size" by height chart alone can still feel cramped or stretched out depending on your proportions, so a real test ride is worth the effort whenever one is available.</p>`,
);

once(
  `<h2 id="budget-expectations">Setting a realistic first-bike budget</h2><p>A genuinely capable entry-level eMTB for beginners is available well under the premium end of the category, and spending at the very top of the market rarely benefits a new rider who hasn't yet discovered their own preferences. Set a realistic budget around a well-supported mid-range build like the <a href="/product/specialized-turbo-levo-sl-comp-carbon/">Specialized Turbo Levo SL Comp Carbon</a> rather than assuming more expensive automatically means better for you right now.</p>`,
  `<h2 id="budget-expectations">Setting a realistic first-bike budget</h2><p>A genuinely capable entry-level eMTB for beginners is available well under the premium end of the category, and spending at the very top of the market rarely benefits a new rider who hasn't yet discovered their own preferences. Set a realistic budget around a well-supported mid-range build like the <a href="/product/specialized-turbo-levo-sl-comp-carbon/">Specialized Turbo Levo SL Comp Carbon</a> rather than assuming more expensive automatically means better for you right now. It's worth setting aside a little of your budget for basic protective gear and a proper bike fit as well, rather than spending every available dollar on the bike itself and skipping the setup that actually makes it safe and comfortable to ride.</p>`,
);

once(
  `<h2 id="common-beginner-mistakes">Common mistakes first-time buyers make</h2><p>The most common beginner mistakes are buying more travel and power than needed, skipping a proper size check, and underestimating how heavy an eMTB feels when lifting it onto a rack or over an obstacle. Avoid all three by being honest about your actual trails and physical handling needs before you buy, not after.</p>`,
  `<h2 id="common-beginner-mistakes">Common mistakes first-time buyers make</h2><p>The most common beginner mistakes are buying more travel and power than needed, skipping a proper size check, and underestimating how heavy an eMTB feels when lifting it onto a rack or over an obstacle. Avoid all three by being honest about your actual trails and physical handling needs before you buy, not after. A related mistake is assuming any bike rack or vehicle setup that worked for a standard bike will handle an eMTB's extra weight without issue -- check your rack's weight rating before your first trip to the trailhead, since eMTBs are meaningfully heavier than a standard mountain bike.</p>\n\n<h2 id="maintenance-emtb">What ongoing maintenance to expect</h2><p>An eMTB needs the same drivetrain, brake and suspension maintenance as a standard mountain bike, plus periodic firmware updates and battery care specific to the electric system. Keep the battery within the manufacturer's recommended charge range for storage, have suspension serviced on the maker's recommended interval, and budget for brake pad and tire wear that can come slightly faster than on a non-assisted bike due to the added weight and speed. None of this is difficult, but going in aware of it helps you budget realistically for the first year of ownership beyond the purchase price itself.</p>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post3 new word count:', words);
