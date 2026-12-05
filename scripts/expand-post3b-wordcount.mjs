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
  `<h2 id="quick-answer">Electric mountain bike for beginners: the quick answer</h2><p>An electric mountain bike for beginners should pair a well-supported mid-drive motor with moderate suspension travel and a frame size that actually fits you -- the <a href="/product/trek-powerfly-fs-7/">Trek Powerfly FS 7</a> and <a href="/product/giant-fathom-eplus-1-pro/">Giant Fathom E+ 1 Pro</a> both sit in the accessible, trail-friendly range most new riders should start from, rather than a downhill-focused build you don't need yet.</p>`,
  `<h2 id="quick-answer">Electric mountain bike for beginners: the quick answer</h2><p>An electric mountain bike for beginners should pair a well-supported mid-drive motor with moderate suspension travel and a frame size that actually fits you -- the <a href="/product/trek-powerfly-fs-7/">Trek Powerfly FS 7</a> and <a href="/product/giant-fathom-eplus-1-pro/">Giant Fathom E+ 1 Pro</a> both sit in the accessible, trail-friendly range most new riders should start from, rather than a downhill-focused build you don't need yet. Both are full-suspension builds from established brands with real dealer and warranty support, which matters more to a first-time owner's actual experience than chasing the most aggressive geometry or the biggest battery in the lineup.</p>

<h2 id="comparison-table-emtb">Quick-pick comparison for a first eMTB</h2><p>Here's how three genuinely different starting points for a beginner stack up against each other on the factors that matter most for a first bike.</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0"><thead><tr style="border-bottom:2px solid #ddd"><th style="text-align:left;padding:.5rem">Model</th><th style="text-align:left;padding:.5rem">Best for</th><th style="text-align:left;padding:.5rem">Suspension</th><th style="text-align:left;padding:.5rem">Price tier</th></tr></thead><tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/trek-powerfly-fs-7/">Trek Powerfly FS 7</a></td><td style="padding:.5rem">All-round trail starting point</td><td style="padding:.5rem">Full suspension</td><td style="padding:.5rem">Accessible</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/giant-fathom-eplus-1-pro/">Giant Fathom E+ 1 Pro</a></td><td style="padding:.5rem">Value-focused full suspension</td><td style="padding:.5rem">Full suspension</td><td style="padding:.5rem">Accessible</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:.5rem"><a href="/product/cannondale-moterra-neo-3/">Cannondale Moterra Neo 3</a></td><td style="padding:.5rem">Riders wanting a bit more capability</td><td style="padding:.5rem">Full suspension</td><td style="padding:.5rem">Mid-range</td></tr>
</tbody></table>`,
);

once(
  `<h2 id="final-word-beginners">The final word for beginners</h2><p>An electric mountain bike for beginners should match your actual trails, size and budget rather than chasing the most capable bike in the lineup -- the right first bike builds confidence, not intimidation. Our sales desk can walk through sizing and motor options for any model before you order.</p>`,
  `<h2 id="final-word-beginners">The final word for beginners</h2><p>An electric mountain bike for beginners should match your actual trails, size and budget rather than chasing the most capable bike in the lineup -- the right first bike builds confidence, not intimidation. Start with the comparison table above as a reference point, then talk to our sales desk about which specific build fits your height, weight and the trails you actually plan to ride. Our sales desk can walk through sizing and motor options for any model before you order.</p>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
// Also add TOC entry for comparison table
const oldToc = `<li><a href="#motor-basics">Motor basics: what actually matters first</a></li>`;
const newToc = `<li><a href="#comparison-table-emtb">Quick-pick comparison for a first eMTB</a></li>\n<li><a href="#motor-basics">Motor basics: what actually matters first</a></li>`;
const c2 = p.body.split(oldToc).length - 1;
if (c2 !== 1) throw new Error('toc count ' + c2);
p.body = p.body.replace(oldToc, newToc);
fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');

const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post3 new word count:', words);
