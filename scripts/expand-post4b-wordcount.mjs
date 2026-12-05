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
  `<h2 id="quick-answer">Best electric bike for kids: the quick answer</h2><p>The best electric bike for kids matches a speed-limited, properly sized bike to your child's actual age and skill, not the flashiest model available -- the <a href="/product/woom-up-5-ages-7-11-24/">Woom UP 5 (Ages 7-11, 24")</a> and <a href="/product/aventon-sinch-jr-kids-folding/">Aventon Sinch Jr. (Kids Folding)</a> both sit at the accessible, well-supervised end of the category for younger or newer riders.</p>`,
  `<h2 id="quick-answer">Best electric bike for kids: the quick answer</h2><p>The best electric bike for kids matches a speed-limited, properly sized bike to your child's actual age and skill, not the flashiest model available -- the <a href="/product/woom-up-5-ages-7-11-24/">Woom UP 5 (Ages 7-11, 24")</a> and <a href="/product/aventon-sinch-jr-kids-folding/">Aventon Sinch Jr. (Kids Folding)</a> both sit at the accessible, well-supervised end of the category for younger or newer riders. Both offer an adjustable speed limiter and a frame genuinely sized for a child rather than a scaled-down adult bike, which matters far more to real-world safety than any single headline spec.</p>`,
);

once(
  `<h2 id="budget-expectations-kids">Setting a realistic budget</h2><p>A genuinely well-built kids' electric bike like the <a href="/product/giant-talon-eplus-29-jr/">Giant Talon E+ 29 Jr.</a> sits well below premium adult pricing, and spending at the very top of the kids' category rarely buys meaningfully more safety than a solid mid-range option from an established brand. Prioritize brand support and build quality over chasing the most expensive listing.</p>`,
  `<h2 id="budget-expectations-kids">Setting a realistic budget</h2><p>A genuinely well-built kids' electric bike like the <a href="/product/giant-talon-eplus-29-jr/">Giant Talon E+ 29 Jr.</a> sits well below premium adult pricing, and spending at the very top of the kids' category rarely buys meaningfully more safety than a solid mid-range option from an established brand. Prioritize brand support and build quality over chasing the most expensive listing. Remember too that a child's actual riding window on any one size is limited to a few years before an upgrade is needed, which is worth factoring into how much you spend relative to adult equipment that's expected to last much longer.</p>`,
);

once(
  `<h2 id="final-word-kids">The final word for parents</h2><p>The best electric bike for kids is the one properly sized and speed-limited for your child's actual age and skill today, backed by a brand with real warranty support -- not the model with the biggest numbers on the spec sheet. Our sales desk can walk through sizing and speed-limiter options for any model in the current lineup.</p>`,
  `<h2 id="final-word-kids">The final word for parents</h2><p>The best electric bike for kids is the one properly sized and speed-limited for your child's actual age and skill today, backed by a brand with real warranty support -- not the model with the biggest numbers on the spec sheet. Start with the comparison table above as a reference point for your child's current age bracket, then talk to our sales desk about which specific model and speed-limiter setup fits their riding experience. Our sales desk can walk through sizing and speed-limiter options for any model in the current lineup.</p>`,
);

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
const text = p.body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const words = text.trim().split(/\s+/).filter(Boolean).length;
console.log('post4 new word count:', words);
