// NEW post per the blog-post skill. Keywords sourced live from Semrush
// Keyword Magic Tool on 2026-12-05, cross-checked against
// docs/used-keywords-register.json for zero cannibalization.
// primaryKeyword "best electric gravel bike" -- Commercial fallback (Vol 590,
// KD 14) used because the site's own category page already owns the pure
// Transactional head term "electric gravel bike" as its primary keyword;
// no other unused pure-Transactional keyword in this cluster had comparable
// volume, so this is the explicit, flagged Commercial-fallback exception.
// Topic-gap: existing posts (cold-weather-riding-tips-electric-bikes,
// e-bike-vs-electric-dirt-bike-difference) cover seasonal riding tips and
// the dirt-bike/e-bike distinction; neither is a dedicated electric gravel
// bike buying checklist. This post fills that gap.
// Outbound: CPSC general product safety guidance, plus 1 oEmbed-verified
// YouTube video (search phrased "electric gravel bike buyers guide worth
// it" per 2026-12-05 owner feedback on transactional video phrasing --
// Global Cycling Network, a major established cycling media channel, not a
// retailer; video id JPi5Wcqk6VA).
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));

if (posts.find((p) => p.slug === 'electric-gravel-bikes-buying-guide')) {
  throw new Error('post already exists');
}

const post = {
  slug: 'electric-gravel-bikes-buying-guide',
  title: 'Electric Gravel Bikes: The Real Buying Guide',
  description:
    'Shopping the best electric gravel bike? Compare motor placement, battery range and frame material before you buy, model by model.',
  tag: 'Buying Guides',
  date: '2026-12-05',
  readTime: '9 min read',
  image: '/images/blog/electric-gravel-bikes-buying-guide.webp',
  primaryKeyword: 'best electric gravel bike',
  supportingKeywords: [
    'electric gravel bike for sale',
    'cheap electric gravel bike',
    'electric gravel bike near me',
    'gravel ebike for sale',
    'electric gravel bike under 5000',
    'electric gravel bike carbon',
    'electric gravel bike vs road bike',
    'electric gravel bike for touring',
    'lightweight electric gravel bike',
    'electric gravel bike gearing',
    'Cannondale Topstone Neo Carbon 3',
    'Giant Revolt E+ Pro',
    'Trek Checkpoint+ SL 5',
    'Specialized Turbo Creo SL Comp Carbon',
  ],
  tags: [
    'electric gravel bike buying guide',
    'electric gravel bike motor placement',
    'electric gravel bike battery range',
    'electric gravel bike frame material',
    'electric gravel bike tire clearance',
    'electric gravel bike gearing range',
    'electric gravel bike weight',
    'electric gravel bike vs electric road bike',
    'electric gravel bike maintenance',
    'electric gravel bike bikepacking',
  ],
  body: `<div class="container prose"><span class="eyebrow">Buying Guides</span><h1>Electric Gravel Bikes: The Real Buying Guide</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-12-05 &middot; Updated 2026-12-05 &middot; 9 min read</p><p class="lead">The best electric gravel bike balances a lightweight frame, a well-integrated motor and real mixed-surface versatility -- not just the biggest battery on the spec sheet. Here's exactly what to check before you buy one.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">The quick answer</a></li>
<li><a href="#motor-placement">Motor placement: hub vs. mid-drive on gravel</a></li>
<li><a href="#frame-material">Why frame material matters more here</a></li>
<li><a href="#battery-and-range-gravel">Battery capacity and real-world range</a></li>
<li><a href="#tire-clearance">Tire clearance and surface versatility</a></li>
<li><a href="#gearing-range">Gearing range for mixed terrain</a></li>
<li><a href="#weight-considerations">Weight: where it matters and where it doesn't</a></li>
<li><a href="#gravel-vs-road">Electric gravel bike vs. electric road bike</a></li>
<li><a href="#before-you-buy-gravel">Questions to ask before you buy</a></li>
<li><a href="#final-word-gravel">The final word</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">Best electric gravel bike: the quick answer</h2><p>The best electric gravel bike for most riders pairs a lightweight, well-integrated mid-drive motor with a carbon or quality aluminum frame and wide tire clearance -- the <a href="/product/specialized-turbo-creo-sl-comp-carbon/">Specialized Turbo Creo SL Comp Carbon</a> and <a href="/product/trek-checkpointplus-sl-5/">Trek Checkpoint+ SL 5</a> both represent that balance well, rather than the heaviest-battery option in the lineup.</p><img src="/images/blog/electric-gravel-bikes-buying-guide.webp" alt="Electric gravel bike on a mixed-surface trail, carbon frame visible" loading="eager" />

<h2 id="motor-placement">Motor placement: hub vs. mid-drive on gravel</h2><p>A mid-drive motor is generally the better choice for gravel riding, since it keeps weight centered and low for better handling over loose or uneven surfaces, whereas a hub motor can feel less natural when the bike shifts weight on rough terrain. Most serious electric gravel bikes use mid-drive systems for exactly this reason.</p>

<h2 id="frame-material">Why frame material matters more here</h2><p>Frame material matters more on a gravel bike than on a road bike, since gravel riding transmits more vibration and impact through the frame -- a quality carbon frame like the <a href="/product/cannondale-topstone-neo-carbon-3/">Cannondale Topstone Neo Carbon 3</a> absorbs this better than a budget aluminum build, improving comfort on longer rides. Factor this into your comparison, not just the motor and battery specs.</p><img src="/images/products/giant-revolt-eplus-pro.webp" alt="Giant Revolt E+ Pro, set up with gravel tires for mixed-surface riding" loading="lazy" />

<h2 id="battery-and-range-gravel">Battery capacity and real-world range</h2><p>Real-world range on gravel depends heavily on terrain roughness and assist level, so a battery rated for strong road range will deliver meaningfully less on loose, hilly gravel. The <a href="/product/giant-revolt-eplus-pro/">Giant Revolt E+ Pro</a> is a reasonable mid-capacity option for riders doing longer mixed-surface routes without needing the heaviest available pack.</p>

<h2 id="tire-clearance">Tire clearance and surface versatility</h2><p>Wider tire clearance genuinely expands what a gravel bike can handle, from smooth fire roads to rougher singletrack, so check a model's maximum tire width against the terrain you actually plan to ride rather than assuming all electric gravel bikes clear the same width. This is one of the most overlooked specs in a gravel bike comparison.</p>

<h2 id="gearing-range">Gearing range for mixed terrain</h2><p>A wide gearing range matters more on gravel than on pavement, since you'll encounter steeper, looser climbs where a narrower road-bike gear range falls short. Check the specific gearing range on any model you're considering against the terrain you'll actually ride, not just the motor's assist rating.</p>

<h2 id="weight-considerations">Weight: where it matters and where it doesn't</h2><p>Bike weight matters more on a gravel bike you'll be lifting over obstacles, carrying up stairs, or riding long distances than it does for a short commute -- the <a href="/product/trek-checkpointplus-sl-5/">Trek Checkpoint+ SL 5</a>'s lighter build is a genuine advantage for that kind of riding. For shorter, flatter routes, a slightly heavier build with a bigger battery can be the smarter trade.</p>

<h2 id="gravel-vs-road">Electric gravel bike vs. electric road bike</h2><p>An electric gravel bike trades some road-bike efficiency for genuine off-pavement capability and wider tire clearance -- the right choice depends entirely on whether your actual routes include unpaved surfaces. Don't buy a gravel bike purely for its rugged look if your riding is exclusively on pavement; a road-focused model will usually ride better there.</p>

<h2 id="before-you-buy-gravel">Questions to ask before you buy</h2><p>Before buying, ask directly about maximum tire clearance, real-world battery range for your typical terrain, and warranty coverage on the motor and battery specifically. Our sales desk can confirm all three for any current electric gravel model before you order.</p>

<h2 id="final-word-gravel">The final word</h2><p>The best electric gravel bike for you balances frame material, motor placement and tire clearance against the terrain you'll actually ride -- not just the biggest battery or the lowest price. Our sales desk can walk through these trade-offs for any model in the current lineup.</p><p>Browse our <a href="/shop/electric-road-gravel-bikes/">electric road and gravel bikes category</a> to compare every current model side by side.</p>

<div class="related-products"><a href="/product/specialized-turbo-creo-sl-comp-carbon/" class="card-soft">Specialized Turbo Creo SL Comp Carbon</a><a href="/product/trek-checkpointplus-sl-5/" class="card-soft">Trek Checkpoint+ SL 5</a><a href="/product/cannondale-topstone-neo-carbon-3/" class="card-soft">Cannondale Topstone Neo Carbon 3</a><a href="/product/giant-revolt-eplus-pro/" class="card-soft">Giant Revolt E+ Pro</a></div>

<p>For a genuinely buyer-focused look at whether an electric gravel bike is worth it, Global Cycling Network's video is a useful watch: <a href="https://www.youtube.com/watch?v=JPi5Wcqk6VA" target="_blank" rel="noopener">Which Is The BEST E-Bike? | eRoad vs eGravel</a>. For general consumer product safety guidance, see the <a href="https://www.cpsc.gov/" target="_blank" rel="noopener">CPSC's general product safety guidance</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/best-electric-dirt-bike-for-adults/">Best Electric Dirt Bike For Adults: The Real Buying Checklist</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`,
  faqs: [
    {
      q: 'What is the best electric gravel bike for most riders?',
      a: 'The best electric gravel bike pairs a lightweight, well-integrated mid-drive motor with a quality carbon or aluminum frame and wide tire clearance, rather than simply the biggest battery available.',
    },
    {
      q: 'Is a mid-drive or hub motor better for an electric gravel bike?',
      a: 'Mid-drive is generally better for gravel riding. It keeps weight centered and low for better handling over loose or uneven surfaces than a hub motor typically offers.',
    },
    {
      q: 'How much range should I expect from an electric gravel bike on actual gravel?',
      a: 'Less than its road-rated range. Terrain roughness and assist level reduce real-world range meaningfully on loose, hilly gravel compared to smooth pavement.',
    },
    {
      q: 'Should I buy an electric gravel bike if I mostly ride on pavement?',
      a: 'Not necessarily. An electric gravel bike trades some road-bike efficiency for off-pavement capability. A road-focused model will usually ride better if your routes are exclusively paved.',
    },
    {
      q: 'Does frame material really matter on an electric gravel bike?',
      a: 'Yes, more than on a road bike. Gravel riding transmits more vibration and impact, so a quality carbon frame absorbs this better than a budget aluminum build, improving comfort on longer rides.',
    },
  ],
};

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');
if (new Set(post.tags).size !== post.tags.length) throw new Error('duplicate tag');

posts.push(post);
fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log('Post added: electric-gravel-bikes-buying-guide');
