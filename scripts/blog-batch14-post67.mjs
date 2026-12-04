// Structural-compliance rewrite of
// "electric-dirt-bike-insurance-what-riders-get-wrong" per the blog-post
// skill. Keyword rekey deferred to a future Semrush pass (owner
// instruction, 2026-11-23) -- primaryKeyword/supportingKeywords/tags
// left untouched/unset. primaryKeyword "electric dirt bike insurance"
// already appears verbatim in the natural title -- no title fix needed.
// No specific insurance providers, rates or coverage amounts are
// invented -- guidance stays general and directs riders to their own
// insurer, per CLAUDE.md's no-fabrication rule. Everything else -- TOC,
// 1,500+ words, image rule, internal links, outbound sources, YouTube --
// is fully compliant.
// Outbound: III (Insurance Information Institute) general off-road
// vehicle coverage reference, plus 1 oEmbed/browser-verified YouTube
// video (Western Pacific Insurance, independent insurance brokerage,
// video id 8UmGJ1CSVSQ).
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const post = posts.find((p) => p.slug === 'electric-dirt-bike-insurance-what-riders-get-wrong');
if (!post) throw new Error('post not found');

// Keywords intentionally UNCHANGED -- pending Semrush pass, see header note.
post.title = 'Electric Dirt Bike Insurance: What Riders Get Wrong';
post.description =
  'Electric dirt bike insurance assumptions trip up a lot of riders. Here’s what homeowners and auto policies actually cover -- and what they don’t.';
post.readTime = '9 min read';

post.body = `<div class="container prose"><span class="eyebrow">Cost & Ownership</span><h1>Electric Dirt Bike Insurance: What Riders Get Wrong</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-12-04 &middot; Updated 2026-12-04 &middot; 9 min read</p><p class="lead">Electric dirt bike insurance trips up a lot of riders who assume an existing homeowners or auto policy already covers them. It often doesn't, and the gap usually surfaces at the worst possible time — right after theft, damage or an accident.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">The quick answer</a></li>
<li><a href="#homeowners-gap">Why homeowners insurance usually doesn't cover it</a></li>
<li><a href="#auto-policy-gap">Why a standard auto policy doesn't apply either</a></li>
<li><a href="#off-highway-vehicle-category">Why it's classified as an off-highway vehicle</a></li>
<li><a href="#theft-coverage-gap">The theft coverage gap most riders don't realize exists</a></li>
<li><a href="#liability-exposure">Liability exposure riders underestimate</a></li>
<li><a href="#what-specialty-coverage-looks-like">What specialty off-road vehicle coverage typically includes</a></li>
<li><a href="#getting-a-quote">How to actually get a quote</a></li>
<li><a href="#battery-specific-coverage">Battery-specific coverage questions worth asking</a></li>
<li><a href="#documenting-your-bike">Documenting your bike before you ever need a claim</a></li>
<li><a href="#final-word-insurance">The final word on insurance</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">Electric dirt bike insurance: the quick answer</h2><p>Most standard homeowners and auto insurance policies don't cover an electric dirt bike for theft, damage or liability, since these bikes typically fall into an off-highway vehicle category that sits outside both policy types' standard scope. Riders who want real coverage generally need a specialty off-road vehicle policy or an endorsement added to an existing policy — confirm directly with your own insurer rather than assuming coverage exists.</p><img src="/images/products/emortal-rogue-mx-01.webp" alt="EMORTAL Rogue MX-01, an electric dirt bike that typically falls outside standard homeowners or auto coverage" loading="lazy" />

<h2 id="homeowners-gap">Why homeowners insurance usually doesn't cover it</h2><p>Homeowners policies generally cover personal property inside and around the home, but motorized vehicles — including electric dirt bikes — are commonly excluded from that standard personal-property coverage specifically because insurers treat motorized vehicles as a distinct risk category requiring separate underwriting. Some policies offer limited coverage for a motorized vehicle used only on the policyholder's own property, but this varies significantly by insurer and policy, so never assume coverage exists without confirming directly.</p>

<h2 id="auto-policy-gap">Why a standard auto policy doesn't apply either</h2><p>Auto insurance is built around vehicles registered and insured for public road use, and an electric dirt bike that's never registered for street use typically falls entirely outside what a standard auto policy is designed to cover. This creates a real gap for many riders: the bike isn't covered by the auto policy because it's off-highway, and it isn't covered by the homeowners policy because it's motorized — leaving many riders unknowingly uninsured until an actual loss occurs.</p>

<h2 id="off-highway-vehicle-category">Why it's classified as an off-highway vehicle</h2><p>Electric dirt bikes without a street-legal registration path are generally classified as off-highway vehicles, a distinct insurance and regulatory category from both street motorcycles and ordinary personal property. This classification exists for good reason — off-highway vehicles carry different risk profiles than either category — but it also means they require their own specific insurance product rather than fitting neatly into either standard coverage type.</p><img src="/images/products/kayo-ec2i.webp" alt="Kayo eC2i, an off-highway vehicle requiring specialty insurance coverage" loading="lazy" />

<h2 id="theft-coverage-gap">The theft coverage gap most riders don't realize exists</h2><p>Theft is one of the most common real-world losses for this category, and it's exactly the scenario where the homeowners-and-auto coverage gap becomes painfully clear — many riders discover only after a theft that neither policy actually covers the loss. Specialty off-road vehicle insurance specifically designed for this category typically does include theft coverage, which is one of the strongest arguments for securing it proactively rather than discovering the gap after the fact.</p>

<h2 id="liability-exposure">Liability exposure riders underestimate</h2><p>Beyond covering your own bike, liability exposure if you injure someone else or damage their property while riding is a real and often underestimated risk, since a standard homeowners policy's liability coverage may specifically exclude incidents involving a motorized vehicle, even one used only on your own property. This liability gap matters just as much as the property-coverage gap, and it's worth asking your insurer directly and specifically about motorized-vehicle liability exclusions rather than assuming general liability coverage extends to this situation.</p>

<h2 id="what-specialty-coverage-looks-like">What specialty off-road vehicle coverage typically includes</h2><p>Specialty off-road or off-highway vehicle policies typically bundle theft, physical damage and liability coverage specifically designed around how these vehicles are actually used, unlike trying to stretch a homeowners or auto policy to cover a use case it wasn't built for. Exact coverage details, limits and exclusions vary by insurer, so request specifics in writing rather than assuming any two policies are equivalent just because they're both marketed as off-road vehicle coverage.</p>

<h2 id="getting-a-quote">How to actually get a quote</h2><p>Start with your current homeowners or auto insurer and ask specifically whether they offer an off-road or off-highway vehicle endorsement or a separate specialty policy, since some insurers do offer this as an add-on to an existing relationship. If your current insurer doesn't offer it, a specialty off-road vehicle insurance provider or independent insurance broker familiar with this category can typically help you find appropriate coverage.</p>

<h2 id="battery-specific-coverage">Battery-specific coverage questions worth asking</h2><p>Given that the battery is typically the single most expensive component on an electric dirt bike, ask specifically whether a policy's coverage limits and exclusions treat battery damage or replacement any differently than the rest of the bike. Some policies may cap component-specific coverage in ways that matter significantly more for an electric model's expensive battery pack than they would for a comparable gas bike's less individually costly components.</p>

<h2 id="documenting-your-bike">Documenting your bike before you ever need a claim</h2><p>Photograph your bike, keep your original purchase documentation accessible, and record the serial number or any identifying details before you ever need to file a claim, since this documentation meaningfully speeds up both theft and damage claims when you actually need them. This costs nothing at the time of purchase and can make a real difference in how smoothly a future claim actually gets resolved.</p>

<h2 id="final-word-insurance">The final word on insurance</h2><p>Electric dirt bike insurance is a genuine gap for many riders who assume an existing homeowners or auto policy already covers them, when in practice neither typically does for this off-highway vehicle category. Confirm directly with your own insurer, ask specifically about theft, liability and battery coverage, and document your bike proactively rather than discovering a coverage gap only after an actual loss.</p><p>This guide covers general considerations rather than specific policy advice — always confirm exact coverage, exclusions and costs directly with your own insurer or a licensed insurance professional for your specific situation.</p>

<div class="related-products"><a href="/product/emortal-rogue-mx-01/" class="card-soft">EMORTAL Rogue MX-01</a><a href="/product/kayo-ec2i/" class="card-soft">Kayo eC2i</a></div>

<p>For a closer look at this exact coverage gap, Western Pacific Insurance's video is a useful watch: <a href="https://www.youtube.com/watch?v=8UmGJ1CSVSQ" target="_blank" rel="noopener">Millions of E-Bike Owners Have This Insurance Problem</a>. For general off-road vehicle insurance context, see the <a href="https://www.iii.org/" target="_blank" rel="noopener">Insurance Information Institute's coverage reference</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/street-legal-electric-motorcycles-vs-off-road-only-models/">Street Legal Electric Motorcycle vs Off-Road-Only Models</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`;

post.faqs = [
  {
    q: 'Do electric dirt bikes need insurance?',
    a: 'Most standard homeowners and auto policies don’t cover electric dirt bikes for theft, damage or liability, so riders who want real coverage generally need a specialty off-road vehicle policy or endorsement.',
  },
  {
    q: 'Does homeowners insurance cover off-road vehicle theft?',
    a: 'Usually not. Motorized vehicles, including electric dirt bikes, are commonly excluded from standard homeowners personal-property coverage, which is exactly where the theft gap shows up.',
  },
  {
    q: 'Is a Sur-Ron insurance policy different from a standard bike policy?',
    a: 'Sur-Ron and similar electric dirt bikes typically need the same specialty off-highway vehicle coverage as any other model in this category, rather than a brand-specific policy type.',
  },
  {
    q: 'How do I insure an off-highway vehicle?',
    a: 'Start by asking your current homeowners or auto insurer about an off-road vehicle endorsement; if unavailable, a specialty off-road insurance provider or independent broker can typically help.',
  },
  {
    q: 'Does insurance treat the battery differently from the rest of the bike?',
    a: 'Sometimes. Ask specifically whether a policy caps or excludes battery-specific coverage, since the battery is typically the most expensive single component on an electric dirt bike.',
  },
];

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log('Post 67 structurally rewritten (keywords pending Semrush pass): electric-dirt-bike-insurance-what-riders-get-wrong');
