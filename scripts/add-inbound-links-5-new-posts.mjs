import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));

function getPost(slug) {
  const p = posts.find((x) => x.slug === slug);
  if (!p) throw new Error('post not found: ' + slug);
  return p;
}

function replaceOnce(post, oldStr, newStr) {
  if (!post.body.includes(oldStr)) throw new Error('anchor text not found in ' + post.slug + ': ' + oldStr.slice(0, 60));
  const count = post.body.split(oldStr).length - 1;
  if (count !== 1) throw new Error('expected exactly 1 occurrence in ' + post.slug + ', found ' + count);
  post.body = post.body.replace(oldStr, newStr);
}

// 1. entry-level-electric-dirt-bikes-what-separates-the-good-ones -> links to post1 + post2
{
  const p = getPost('entry-level-electric-dirt-bikes-what-separates-the-good-ones');
  replaceOnce(
    p,
    `<h2>Keep reading</h2><p>Next up: <a href="/blog/sur-ron-alternatives-what-youre-actually-trading-off/">Sur-Ron Alternatives: What You're Actually Trading Off</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
    `<p>Also worth reading: our <a href="/blog/best-electric-dirt-bike-for-adults/">full buying checklist for adult electric dirt bikes</a>, and our <a href="/blog/sur-ron-electric-bike-for-sale-buying-guide/">Sur-Ron buying guide</a> if you're specifically weighing that platform.</p>\n\n<h2>Keep reading</h2><p>Next up: <a href="/blog/sur-ron-alternatives-what-youre-actually-trading-off/">Sur-Ron Alternatives: What You're Actually Trading Off</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
  );
}

// 2. sur-ron-alternatives-what-youre-actually-trading-off -> link to post2
{
  const p = getPost('sur-ron-alternatives-what-youre-actually-trading-off');
  replaceOnce(
    p,
    `<h2>Keep reading</h2><p>Next up: <a href="/blog/are-electric-dirt-bikes-street-legal/">Street Legal Electric Motorcycle For Sale: What Actually Qualifies</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
    `<p>Also worth reading: our <a href="/blog/sur-ron-electric-bike-for-sale-buying-guide/">Sur-Ron electric bike buying guide</a> for a model-by-model pricing breakdown.</p>\n\n<h2>Keep reading</h2><p>Next up: <a href="/blog/are-electric-dirt-bikes-street-legal/">Street Legal Electric Motorcycle For Sale: What Actually Qualifies</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
  );
}

// 3. are-electric-dirt-bikes-street-legal -> add link to post1 in its existing "Also worth reading" sentence
{
  const p = getPost('are-electric-dirt-bikes-street-legal');
  replaceOnce(
    p,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our breakdown of <a href="/blog/street-legal-electric-motorcycles-vs-off-road-only-models/">street-legal electric motorcycles vs. off-road-only models</a>, and our <a href="/blog/how-to-buy-an-electric-dirt-bike-online-ordering-guide/">guide to ordering an electric dirt bike online</a> once you've confirmed which category fits your state.</p>`,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our breakdown of <a href="/blog/street-legal-electric-motorcycles-vs-off-road-only-models/">street-legal electric motorcycles vs. off-road-only models</a>, our <a href="/blog/how-to-buy-an-electric-dirt-bike-online-ordering-guide/">guide to ordering an electric dirt bike online</a>, and our <a href="/blog/best-electric-dirt-bike-for-adults/">best electric dirt bike for adults checklist</a> once you've confirmed which category fits your state.</p>`,
  );
}

// 4. how-to-choose-premium-emtb -> add link to post3
{
  const p = getPost('how-to-choose-premium-emtb');
  replaceOnce(
    p,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/choosing-the-right-size-electric-mountain-bike/">electric mountain bike sizing guide</a>, and our <a href="/blog/carbon-vs-alloy-electric-mountain-bikes/">deeper carbon vs alloy comparison</a>.</p>`,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/choosing-the-right-size-electric-mountain-bike/">electric mountain bike sizing guide</a>, our <a href="/blog/carbon-vs-alloy-electric-mountain-bikes/">deeper carbon vs alloy comparison</a>, and our <a href="/blog/electric-mountain-bike-for-beginners/">electric mountain bike for beginners guide</a> if you're newer to the category.</p>`,
  );
}

// 5. choosing-the-right-size-electric-mountain-bike -> add link to post3
{
  const p = getPost('choosing-the-right-size-electric-mountain-bike');
  replaceOnce(
    p,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/how-to-choose-premium-emtb/">premium eMTB buying guide</a>, and our <a href="/blog/carbon-vs-alloy-electric-mountain-bikes/">carbon vs alloy comparison</a>.</p>`,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/how-to-choose-premium-emtb/">premium eMTB buying guide</a>, our <a href="/blog/carbon-vs-alloy-electric-mountain-bikes/">carbon vs alloy comparison</a>, and our <a href="/blog/electric-mountain-bike-for-beginners/">electric mountain bike for beginners guide</a>.</p>`,
  );
}

// 6. electric-dirt-bikes-for-kids-guide -> add link to post4
{
  const p = getPost('electric-dirt-bikes-for-kids-guide');
  replaceOnce(
    p,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/essential-gear-for-electric-dirt-bike-riding/">essential gear guide</a>, and our <a href="/blog/kids-electric-dirt-bike-buying-guide-by-age/">buying guide broken down by age</a> for a deeper dive into sizing.</p>`,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/essential-gear-for-electric-dirt-bike-riding/">essential gear guide</a>, our <a href="/blog/kids-electric-dirt-bike-buying-guide-by-age/">buying guide broken down by age</a> for a deeper dive into sizing, and our <a href="/blog/best-electric-bike-for-kids/">best electric bike for kids checklist</a> if you're weighing a pedal-assist model instead.</p>`,
  );
}

// 7. e-bike-vs-electric-dirt-bike-difference -> add links to post4 AND post5
{
  const p = getPost('e-bike-vs-electric-dirt-bike-difference');
  replaceOnce(
    p,
    `<h2>Keep reading</h2><p>Next up: <a href="/blog/throttle-emotos-vs-pedal-assist-emtbs/">Throttle E-Motos vs Pedal-Assist E-MTBs: Which Fits Your Riding Style?</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
    `<p>Also worth reading: our <a href="/blog/best-electric-bike-for-kids/">best electric bike for kids checklist</a> and our <a href="/blog/electric-gravel-bikes-buying-guide/">electric gravel bikes buying guide</a>.</p>\n\n<h2>Keep reading</h2><p>Next up: <a href="/blog/throttle-emotos-vs-pedal-assist-emtbs/">Throttle E-Motos vs Pedal-Assist E-MTBs: Which Fits Your Riding Style?</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>`,
  );
}

// 8. cold-weather-riding-tips-electric-bikes -> add link to post5
{
  const p = getPost('cold-weather-riding-tips-electric-bikes');
  replaceOnce(
    p,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/electric-dirt-bike-battery-care-guide/">battery care guide</a>, and our <a href="/blog/electric-fat-tire-bikes-for-snow-and-sand/">fat-tire e-bikes for snow and sand guide</a>.</p>`,
    `<h2 id="faq-heading">Frequently asked questions</h2><p>Also worth reading: our <a href="/blog/electric-dirt-bike-battery-care-guide/">battery care guide</a>, our <a href="/blog/electric-fat-tire-bikes-for-snow-and-sand/">fat-tire e-bikes for snow and sand guide</a>, and our <a href="/blog/electric-gravel-bikes-buying-guide/">electric gravel bikes buying guide</a>.</p>`,
  );
}

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log('Inbound links added to 8 existing posts, covering all 5 new posts with >=2 inbound links each.');
