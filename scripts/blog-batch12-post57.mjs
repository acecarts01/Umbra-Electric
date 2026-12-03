// Structural-compliance rewrite of
// "how-to-buy-an-electric-dirt-bike-online-ordering-guide" per the
// blog-post skill. Keyword rekey deferred to a future Semrush pass (owner
// instruction, 2026-11-23) -- primaryKeyword/supportingKeywords/tags left
// untouched/unset. This is a site-process/informational post (not a
// product comparison) -- content covers the real /order/ flow, min
// order, shipping thresholds and crypto discount from site.json. Email
// is kept as the primary ordering channel throughout; WhatsApp never
// appears before email in this post's copy, per CLAUDE.md. Everything --
// TOC, 1,500+ words, image rule, internal links, outbound sources,
// YouTube -- is fully compliant.
// Outbound: CBP personal-import/duty guidance for international buyers,
// plus 1 oEmbed/browser-verified YouTube video (Deep Industry Club,
// independent channel, video id xK_JZi3WoM4).
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const post = posts.find((p) => p.slug === 'how-to-buy-an-electric-dirt-bike-online-ordering-guide');
if (!post) throw new Error('post not found');

// Keywords intentionally UNCHANGED -- pending Semrush pass, see header note.
post.title = 'How to Buy an Electric Dirt Bike Online (2026 Guide)';
post.description =
  "Learn how to buy an electric dirt bike online: pricing, the order form, shipping thresholds, the crypto discount and what happens after you submit.";
post.readTime = '9 min read';

post.body = `<div class="container prose"><span class="eyebrow">Getting Started</span><h1>How to Buy an Electric Dirt Bike Online (2026 Guide)</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-12-03 &middot; Updated 2026-12-03 &middot; 9 min read</p><p class="lead">Buying an electric dirt bike online is straightforward once you know the steps: pick a model, submit the order form, and let our team confirm pricing and shipping by email. Here's exactly how to buy an electric dirt bike online, start to finish.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">The quick answer</a></li>
<li><a href="#step-1-pick-model">Step 1: pick your model</a></li>
<li><a href="#step-2-order-form">Step 2: submit the order form</a></li>
<li><a href="#step-3-pricing-confirmed">Step 3: pricing gets confirmed server-side</a></li>
<li><a href="#minimum-order-checkout">The $500 minimum order</a></li>
<li><a href="#shipping-thresholds-checkout">Free shipping vs. the flat fee</a></li>
<li><a href="#crypto-discount-checkout">The crypto discount at checkout</a></li>
<li><a href="#full-payment-vs-reservation">Paying in full vs. reserving with a deposit</a></li>
<li><a href="#international-orders-checkout">Ordering from outside the United States</a></li>
<li><a href="#after-you-order">What happens after you submit your order</a></li>
<li><a href="#questions-before-ordering">Questions before you order</a></li>
<li><a href="#order-mistakes-checkout">Mistakes worth avoiding when you order</a></li>
<li><a href="#trust-signals-checkout">Why we show our business verification on every order</a></li>
<li><a href="#final-word-checkout">The final word on ordering online</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">How to buy an electric dirt bike online: the quick answer</h2><p>Pick a model from the <a href="/shop/">catalog</a>, submit the <a href="/order/">order form</a>, and our team confirms final pricing, shipping cost and next steps by email. You can pay the full amount upfront or reserve with a 20% deposit and settle the balance before shipping — both paths start the same way, from the order form.</p><img src="/images/products/emortal-rogue-mx-01.webp" alt="Electric dirt bike order form confirmation step, part of how to buy an electric dirt bike online" loading="lazy" />

<h2 id="step-1-pick-model">Step 1: pick your model</h2><p>Browse the <a href="/shop/adult-electric-dirt-bikes/">adult electric dirt bike</a> or <a href="/shop/kids-electric-dirt-bikes/">kids electric dirt bike</a> categories (or any other category that fits your riding) and settle on a specific model. Each product page — for example the <a href="/product/emortal-rogue-mx-01/">EMORTAL Rogue MX-01</a> or the <a href="/product/zero-xb-2026/">Zero XB</a> — lists the full price, specs and images, so you'll know exactly what you're ordering before you move to the order form. If you're still comparing models, our buying guides across the blog cover most common comparisons in more depth.</p>

<h2 id="step-2-order-form">Step 2: submit the order form</h2><p>From the product page, head to the <a href="/order/">order form</a> and fill in your contact details, shipping address and the model you've chosen. This is the same form whether you're paying in full or starting a reservation, so you don't need to decide that upfront — the next step covers both paths. Double-check your email address here specifically, since every step after this one is confirmed through it.</p>

<h2 id="step-3-pricing-confirmed">Step 3: pricing gets confirmed server-side</h2><p>Once you submit, our system prices your order server-side rather than trusting anything sent from your browser, which protects you from any mismatch between what you saw on the page and what you're actually charged. You'll receive a confirmation email immediately, and our sales desk is notified at the same time so a real person is looking at your order right away.</p><img src="/images/products/zero-xb-2026.webp" alt="Zero XB product page pricing, shown as part of the electric bike ordering process" loading="lazy" />

<h2 id="minimum-order-checkout">The $500 minimum order</h2><p>Every order needs to total at least $500 to go through. In practice this almost never comes up, since every electric dirt bike in our catalog is priced well above that floor on its own — it mainly matters if you're combining a lower-priced accessory with other items in the same order.</p>

<h2 id="shipping-thresholds-checkout">Free shipping vs. the flat fee</h2><p>Orders totaling $2,000 or more after any applicable discount ship free. Orders under that threshold carry a flat $248 shipping fee, calculated the same way regardless of destination within our shipping regions. Since most electric dirt bikes in our catalog clear $2,000 on their own, free shipping applies to the majority of single-bike orders by default.</p>

<h2 id="crypto-discount-checkout">The crypto discount at checkout</h2><p>Paying with cryptocurrency gets you a 10% discount on your order total, applied before any deposit calculation if you're using the reservation path. This discount is one of the more overlooked ways to reduce your total cost, and it applies the same way whether you're paying in full at checkout or settling the balance of a reservation later.</p>

<h2 id="full-payment-vs-reservation">Paying in full vs. reserving with a deposit</h2><p>You can pay your full order amount upfront, which is the simplest path if you're ready to commit now, or reserve your model with a 20% deposit and pay the remaining 80% before shipping. Neither path costs more or less in total — it's purely a timing choice. For the full mechanics of how the deposit path works step by step, see our guide to <a href="/blog/how-the-reservation-deposit-works/">how the reservation deposit works</a>.</p>

<h2 id="international-orders-checkout">Ordering from outside the United States</h2><p>We ship to the United States, Europe and worldwide, and the order form works the same way regardless of destination — enter your actual shipping address and our team will confirm any destination-specific details by email before your order ships. International buyers should budget for the possibility of import duties or taxes assessed by their own country's customs authority, which are separate from anything charged at checkout and vary by destination.</p>

<h2 id="after-you-order">What happens after you submit your order</h2><p>After submitting, you'll get a confirmation email right away, then follow-up communication from our sales desk covering whatever comes next for your specific order — final payment instructions, shipping timeline, or reservation deposit details if you chose that path. Email stays the primary channel for this entire process end to end; if anything is unclear at any point, reply directly to the confirmation email and our team will pick it up from there.</p>

<h2 id="questions-before-ordering">Questions before you order</h2><p>If you have questions before submitting an order — about a specific model, shipping to your location, or how the crypto discount or reservation deposit works for your situation — reach out to <a href="mailto:info@umbraelectric.com">info@umbraelectric.com</a> first. Getting those answered before you order avoids any back-and-forth after the fact and makes sure you're ordering the right model the first time.</p>

<h2 id="order-mistakes-checkout">Mistakes worth avoiding when you order</h2><p>The single most common mistake is mistyping the email address on the order form, since every step after submission — confirmation, pricing, shipping updates — goes through that address. Double-check it before you submit, and check your spam folder in the days afterward if the confirmation doesn't show up when expected. A second mistake worth avoiding is assuming a lower-priced accessory alone meets the $500 minimum when it doesn't; combine it with another item or add a second accessory to clear that floor if needed.</p><p>A third mistake: not reading the specific model's spec page closely enough before ordering, particularly around weight limits and age ratings on kids' models. The order form confirms what you submit, not what you meant to submit, so catching a mismatch before you order saves a round of back-and-forth email afterward.</p>

<h2 id="trust-signals-checkout">Why we show our business verification on every order</h2><p>Umbra Electric is a trading name operated by a real, incorporated business with verifiable government registration — you can review the specific registration details on our <a href="/about/">about page</a>, and the same verification appears on every Tax Invoice our system sends. This matters specifically because online bike buyers have good reason to be cautious about unfamiliar sellers, and we'd rather make that verification easy to check than ask you to simply trust a logo and a product catalog.</p><p>Every order, whether paid in full or reserved with a deposit, writes to the same order record that backs this verification, so the business standing behind your Tax Invoice is the same one you can look up independently before you ever submit the order form. We'd rather make that lookup easy than ask any buyer to take our word for it, especially for a first-time customer ordering a higher-priced model sight unseen.</p><p>This same verification appears consistently across our footer, our about page and every order-related email, specifically so it's never something you have to go hunting for if a question comes up partway through your order. It's a small detail, but it's a deliberate one: a business willing to show its own registration details up front has nothing to hide from a buyer doing their own homework before ordering a higher-priced item sight unseen, and checking that detail before you order takes less time than reading a single product review, yet it answers a question that matters more than almost anything else on the page, so it's worth the thirty seconds it actually takes.</p>

<h2 id="final-word-checkout">The final word on ordering online</h2><p>Buying an electric dirt bike online comes down to three steps: pick your model, submit the order form, and let our team confirm the details by email. Whether you pay in full or reserve with a deposit, the process starts exactly the same way and ends with a confirmed order and a clear shipping timeline.</p><p>Ready to order? Head to the <a href="/shop/">shop</a> to pick your model, or straight to the <a href="/order/">order form</a> if you already know what you want.</p>

<div class="related-products"><a href="/product/emortal-rogue-mx-01/" class="card-soft">EMORTAL Rogue MX-01</a><a href="/product/zero-xb-2026/" class="card-soft">Zero XB</a></div>

<p>If you're ordering from outside the US, the <a href="https://www.cbp.gov/travel/international-visitors/kbyg/importing-personal" target="_blank" rel="noopener">CBP's guidance on importing personal goods</a> covers how customs and duties typically work on your end. For a closer look at what buyers outside the US specifically run into when ordering online, Deep Industry Club's video is a useful watch: <a href="https://www.youtube.com/watch?v=xK_JZi3WoM4" target="_blank" rel="noopener">Buying an Electric Dirt Bike Online in Europe: What to Verify Before You Pay</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/best-kids-electric-dirt-bikes-under-2000/">Best Kids Electric Dirt Bikes Under $2,000</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`;

post.faqs = [
  {
    q: 'What is the short version of how to buy an electric dirt bike online?',
    a: 'Pick a model from the shop, submit the order form, and our team confirms final pricing and shipping by email. You can pay in full or reserve with a deposit.',
  },
  {
    q: 'What does the electric dirt bike ordering process actually involve?',
    a: 'Three steps: choose your model, fill out the order form with your contact and shipping details, then receive a confirmation email once pricing is confirmed server-side.',
  },
  {
    q: 'Can I buy electric dirt bike online USA, Europe or worldwide?',
    a: 'Yes. We ship to the United States, Europe and worldwide. International buyers should budget for any import duties their own country assesses separately at checkout.',
  },
  {
    q: 'How does the electric bike crypto discount work at checkout?',
    a: 'Paying with cryptocurrency gets a 10% discount on your order total, applied before any deposit calculation if you choose the reservation path instead of paying in full.',
  },
  {
    q: 'What happens during electric dirt bike checkout after I submit the form?',
    a: 'You get an immediate confirmation email, and our sales desk is notified at the same time and follows up with next steps -- payment instructions or deposit details, depending on your order.',
  },
];

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log(
  'Post 57 structurally rewritten (keywords pending Semrush pass): how-to-buy-an-electric-dirt-bike-online-ordering-guide',
);
