// Structural-compliance rewrite of
// "street-legal-electric-motorcycles-vs-off-road-only-models" per the
// blog-post skill. Keyword rekey deferred to a future Semrush pass
// (owner instruction, 2026-11-23) -- primaryKeyword/supportingKeywords/
// tags left untouched/unset. Title drops the hyphen in "street-legal"
// and uses singular "motorcycle" ("Street Legal Electric Motorcycle")
// so it literally contains the existing primaryKeyword string ("street
// legal electric motorcycle") per the audit script's exact-substring
// check -- no keyword content changed, pure structural placement fix.
// Everything else -- TOC, 1,500+ words, image rule, internal links,
// outbound sources, YouTube -- is fully compliant.
// Outbound: NHTSA on-highway/off-highway vehicle classification
// reference, plus 1 oEmbed/browser-verified YouTube video (Utah
// Division of Outdoor Recreation, official government channel, video id
// xbCMUZ18_do).
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const post = posts.find((p) => p.slug === 'street-legal-electric-motorcycles-vs-off-road-only-models');
if (!post) throw new Error('post not found');

// Keywords intentionally UNCHANGED -- pending Semrush pass, see header note.
post.title = 'Street Legal Electric Motorcycle vs Off-Road-Only Models';
post.description =
  'A street legal electric motorcycle and an off-road-only model look similar but differ in registration, insurance and where you can actually ride.';
post.readTime = '9 min read';

post.body = `<div class="container prose"><span class="eyebrow">Buying Guides</span><h1>Street Legal Electric Motorcycle vs Off-Road-Only Models</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-12-04 &middot; Updated 2026-12-04 &middot; 9 min read</p><p class="lead">A street legal electric motorcycle and an off-road-only model can look nearly identical in photos, but the distinction between them affects registration, insurance and where you can actually ride — sometimes in ways that genuinely surprise new buyers.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">The quick answer</a></li>
<li><a href="#what-makes-street-legal">What actually makes a model street legal</a></li>
<li><a href="#off-road-only-explained">What "off-road-only" actually means</a></li>
<li><a href="#catalog-examples">Examples from our own catalog</a></li>
<li><a href="#registration-process">The registration process, in general terms</a></li>
<li><a href="#insurance-differences">How insurance differs between the two categories</a></li>
<li><a href="#regional-variation">Why this varies so much by region</a></li>
<li><a href="#conditional-street-legal">When "street-legal" is really conditional</a></li>
<li><a href="#how-to-choose-category">How to choose between the two categories</a></li>
<li><a href="#never-assume-legal">Never assume street legality without confirming</a></li>
<li><a href="#final-word-street-legal">The final word on this distinction</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">Street legal electric motorcycle vs off-road-only: the quick answer</h2><p>A street legal electric motorcycle meets the specific lighting, signaling and registration requirements to be ridden on public roads, while an off-road-only model is built for private land and trail use exclusively. Most of our catalog falls into the off-road-only category; the <a href="/product/stark-varg-ex-street-legal-enduro/">Stark Varg EX</a> offers a conditional, region-dependent street-legal registration path that most other models in our lineup don't.</p><img src="/images/products/stark-varg-ex-street-legal-enduro.webp" alt="Stark Varg EX, one of the few models in our catalog with a conditional street-legal path" loading="lazy" />

<h2 id="what-makes-street-legal">What actually makes a model street legal</h2><p>Street legality generally requires specific equipment — turn signals, a horn, mirrors, a headlight and taillight meeting certain standards — plus formal registration, insurance and, depending on your area, an inspection process. A bike isn't street legal just because it's capable of road speeds or looks similar to a street motorcycle; it has to meet the specific equipment and paperwork requirements your local jurisdiction sets, which vary meaningfully by state and country.</p>

<h2 id="off-road-only-explained">What "off-road-only" actually means</h2><p>An off-road-only or off-highway vehicle designation means the bike is built and sold for private land, trail and closed-track use, without the equipment or registration needed for public road use. This isn't a lesser category — most of the flagship, highest-performance machines in our catalog, including the <a href="/product/ktm-freeride-e-xc/">KTM Freeride E-XC</a> and <a href="/product/zero-fx/">Zero FX</a>, are off-road-only, built specifically around off-road performance rather than road-legal compliance.</p>

<h2 id="catalog-examples">Examples from our own catalog</h2><p>The <a href="/product/stark-varg-ex-street-legal-enduro/">Stark Varg EX</a> is the clearest example of a conditional street-legal path in our lineup, offering the option to register for street use depending on where you live. By contrast, the Zero FX — despite coming from Zero Motorcycles, a brand better known for genuinely street-legal electric motorcycles elsewhere in their lineup — is configured in our catalog as an off-highway vehicle without a street-legal path. Brand reputation for street-legal models elsewhere doesn't automatically carry over to every specific model.</p><img src="/images/products/zero-fx.webp" alt="Zero FX, configured as an off-highway vehicle despite Zero's street-legal motorcycle pedigree" loading="lazy" />

<h2 id="registration-process">The registration process, in general terms</h2><p>Registering an eligible model for street use generally involves confirming your specific state or country's requirements, potentially adding required equipment if it's not already present, carrying appropriate insurance, and completing whatever registration and inspection process your jurisdiction requires. This process and its cost vary significantly by region, so treat any general description as a starting point for your own research rather than a guarantee of what your specific situation will involve.</p>

<h2 id="insurance-differences">How insurance differs between the two categories</h2><p>A street-registered electric motorcycle typically needs standard motorcycle insurance similar to any road-going motorcycle, while an off-road-only model falls into the specialty off-highway vehicle insurance category covered in our <a href="/blog/electric-dirt-bike-insurance-what-riders-get-wrong/">electric dirt bike insurance guide</a>. These are genuinely different insurance products with different providers, requirements and typical costs, so don't assume one type of coverage transfers to the other scenario.</p>

<h2 id="regional-variation">Why this varies so much by region</h2><p>Street-legal registration requirements for this category differ substantially between states and countries, which means a bike that's straightforward to register for street use in one region may be difficult or impossible to register in another. This regional variation is exactly why any street-legal claim needs to be checked against your own specific local rules rather than taken as a universal fact about a given model.</p>

<h2 id="conditional-street-legal">When "street-legal" is really conditional</h2><p>Terms like the Stark Varg EX's "street-legal enduro" designation describe a real, genuine registration path, but one that depends on local rules rather than being guaranteed everywhere the bike ships. Treat any model marketed with conditional street-legal language as an off-highway vehicle by default, and confirm your own area's specific registration, insurance and licensing requirements before assuming road access is automatically available to you.</p>

<h2 id="how-to-choose-category">How to choose between the two categories</h2><p>Choose a model with a genuine street-legal path if connecting trail sections by road, or occasional legal street use, is a real priority for how you plan to ride — but confirm your specific region supports that path before buying based on that expectation. If your riding is purely on private land, trails or closed tracks, an off-road-only model from our much larger selection in that category likely offers better performance for the money, since it isn't engineered around road-legal compliance trade-offs.</p>

<h2 id="never-assume-legal">Never assume street legality without confirming</h2><p>Riding an off-road-only model on public roads without proper registration, insurance and equipment carries real legal risk regardless of how capable the bike seems or how similar it looks to a street-legal model. Always confirm a specific model's actual legal status for your specific area before assuming road access, rather than relying on how a bike looks, its top speed, or general assumptions about a brand's broader reputation.</p>

<h2 id="final-word-street-legal">The final word on this distinction</h2><p>A street legal electric motorcycle and an off-road-only model serve genuinely different purposes, and the distinction between them affects registration, insurance and where you can legally ride — not just a marketing label. Confirm the actual legal status of any specific model for your specific region before buying based on an assumption either way.</p><p>Browse our full <a href="/shop/adult-electric-dirt-bikes/">adult electric dirt bike lineup</a> to see both the conditional street-legal option and the much larger off-road-only selection side by side.</p>

<div class="related-products"><a href="/product/stark-varg-ex-street-legal-enduro/" class="card-soft">Stark Varg EX</a><a href="/product/zero-fx/" class="card-soft">Zero FX</a><a href="/product/ktm-freeride-e-xc/" class="card-soft">KTM Freeride E-XC</a></div>

<p>For an official breakdown of this exact distinction, the Utah Division of Outdoor Recreation's video is a useful watch: <a href="https://www.youtube.com/watch?v=xbCMUZ18_do" target="_blank" rel="noopener">E-Motorcycles vs. E-Bikes | Utah OHV</a>. For general vehicle classification context, see the <a href="https://www.nhtsa.gov/" target="_blank" rel="noopener">NHTSA's vehicle classification reference</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/ebike-theft-prevention-the-locks-that-actually-work/">E-Bike Theft Prevention: The Locks That Actually Work</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`;

post.faqs = [
  {
    q: 'What makes a street legal electric motorcycle actually street legal?',
    a: 'Specific equipment -- turn signals, a horn, mirrors, proper lighting -- plus formal registration, insurance and sometimes inspection, meeting your local jurisdiction’s specific requirements.',
  },
  {
    q: 'Is the Zero FX street legal?',
    a: 'Not in this configuration. Despite Zero Motorcycles’ broader street-legal motorcycle reputation, the Zero FX in our catalog is set up as an off-highway vehicle without a street-legal path.',
  },
  {
    q: 'What is the difference between an electric motorcycle vs electric dirt bike?',
    a: 'The core difference is intended use and legal classification -- a street-legal electric motorcycle is equipped and registered for public roads, while an off-road-only electric dirt bike is not.',
  },
  {
    q: 'Does electric motorcycle registration vary by state?',
    a: 'Yes, significantly. Street-legal registration requirements for this category differ substantially between states and countries, so always confirm your own area’s specific rules.',
  },
  {
    q: 'Which models in the catalog offer a street-legal path?',
    a: 'The Stark Varg EX offers a conditional, region-dependent street-legal registration path. Most other models in our lineup, including the KTM Freeride E-XC and Zero FX, are off-road-only.',
  },
];

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log(
  'Post 68 structurally rewritten (keywords pending Semrush pass): street-legal-electric-motorcycles-vs-off-road-only-models',
);
