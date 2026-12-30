import fs from 'node:fs';
const FILE = new URL('../src/data/posts.json', import.meta.url);
const posts = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const ADD = {
  'riding-gear-by-season-what-changes-and-what-doesnt': '<p>A simple habit helps: check your gear at the start of each season, and replace anything cracked, torn or packed down before the riding conditions change.</p>',
  'gps-and-ride-tracking-for-electric-bikes-worth-it-or-not': '<p>Whichever option you choose, charge it on the same routine as your bike battery and confirm it is recording before you leave.</p>',
  'new-for-2026-whats-actually-different-on-this-years-models': '<p>Before paying extra for a newer model year, compare the two spec sheets line by line and note which changes affect the way you actually ride.</p>',
  'high-voltage-explained-what-72v-actually-means-for-riders': '<p>When in doubt, ask us for the full spec sheet so you can compare voltage, amp-hours and peak power together.</p>',
};
for (const [slug, para] of Object.entries(ADD)) {
  const p = posts.find((x) => x.slug === slug);
  const at = p.body.indexOf('<div class="related-products">');
  if (at < 0) throw new Error(`no anchor ${slug}`);
  p.body = p.body.slice(0, at) + para + '\n\n' + p.body.slice(at);
}
fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + '\n');
