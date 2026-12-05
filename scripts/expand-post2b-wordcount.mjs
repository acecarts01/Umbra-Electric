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
  `<h2 id="before-you-buy">Questions to ask before you buy</h2><p>Before buying any Sur-Ron, ask directly about current battery health (new or used), what warranty coverage actually applies, and expected shipping timeline, since these specifics matter more to long-term satisfaction than the headline spec sheet. Our sales desk can confirm all three for any current Sur-Ron model before you order.</p>`,
  `<h2 id="before-you-buy">Questions to ask before you buy</h2><p>Before buying any Sur-Ron, ask directly about current battery health (new or used), what warranty coverage actually applies, and expected shipping timeline, since these specifics matter more to long-term satisfaction than the headline spec sheet. Our sales desk can confirm all three for any current Sur-Ron model before you order. It's also worth asking what's actually included in the box -- some listings bundle a charger, basic tools and a short accessory kit, while others sell the bare bike only, which changes your real total cost once you add those items separately.</p>`,
);

once(
  `<h2 id="final-word">The final word</h2><p>A Sur-Ron electric bike for sale is worth buying from a dealer who can confirm model, condition and warranty clearly -- match the right size platform to your weight and riding plans, and treat an unusually cheap listing as a reason to verify, not a reason to rush. Our sales desk can walk through current Sur-Ron pricing and availability for any model in the lineup.</p>`,
  `<h2 id="final-word">The final word</h2><p>A Sur-Ron electric bike for sale is worth buying from a dealer who can confirm model, condition and warranty clearly -- match the right size platform to your weight and riding plans, and treat an unusually cheap listing as a reason to verify, not a reason to rush. The platform's long track record and deep aftermarket support are real, tangible advantages that a newer or lesser-known brand simply hasn't had time to build yet, and that's worth factoring into your decision alongside the sticker price. Our sales desk can walk through current Sur-Ron pricing and availability for any model in the lineup.</p>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post2 new word count:', words);
