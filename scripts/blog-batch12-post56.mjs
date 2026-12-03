// Structural-compliance rewrite of "how-the-reservation-deposit-works"
// per the blog-post skill. Keyword rekey deferred to a future Semrush pass
// (owner instruction, 2026-11-23) -- primaryKeyword/supportingKeywords/tags
// left untouched/unset. This is a site-process/informational post (not a
// product comparison) -- content covers the real reservation-deposit
// mechanics from src/data/site.json (reservationDepositPct=20,
// minOrder=500), never framed as "financing" per CLAUDE.md. WhatsApp is
// never placed before email in this post's ordering copy. Everything --
// TOC, 1,500+ words, image rule, internal links, outbound sources,
// YouTube -- is fully compliant.
// Outbound: FTC "Buyer's guide" general consumer-deposit guidance, plus 1
// oEmbed/browser-verified YouTube video (Simple Explain, independent
// educational channel, video id j3FYrGB4BpA).
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const post = posts.find((p) => p.slug === 'how-the-reservation-deposit-works');
if (!post) throw new Error('post not found');

// Keywords intentionally UNCHANGED -- pending Semrush pass, see header note.
post.title = 'Electric Dirt Bike Reservation Deposit: How It Works (2026)';
post.description =
  "A 20% electric dirt bike reservation deposit holds your model while the balance comes due before shipping. Here's exactly how it works.";
post.readTime = '9 min read';

post.body = `<div class="container prose"><span class="eyebrow">Cost & Ownership</span><h1>Electric Dirt Bike Reservation Deposit: How It Works (2026)</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-12-03 &middot; Updated 2026-12-03 &middot; 9 min read</p><p class="lead">An electric dirt bike reservation deposit holds your exact model while you arrange the rest of the payment, with the remaining balance due before the bike ships. Here's exactly how the system works, start to finish.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">The quick answer</a></li>
<li><a href="#how-much-deposit">How much is the deposit, exactly</a></li>
<li><a href="#how-to-reserve">How to reserve an electric bike online</a></li>
<li><a href="#what-happens-after-reserving">What happens right after you reserve</a></li>
<li><a href="#paying-the-balance">Paying the remaining balance</a></li>
<li><a href="#crypto-discount-deposit">How the crypto discount interacts with the deposit</a></li>
<li><a href="#minimum-order-deposit">How the minimum order rule applies</a></li>
<li><a href="#why-reservation-not-financing">Why this is a reservation system, not financing</a></li>
<li><a href="#cancellations-deposit">What happens if you need to cancel</a></li>
<li><a href="#shipping-after-balance">Shipping once the balance clears</a></li>
<li><a href="#deposit-vs-full-payment">Deposit vs. paying in full upfront</a></li>
<li><a href="#deposit-protection-trust">What protects your deposit while you wait</a></li>
<li><a href="#common-deposit-mistakes">Mistakes worth avoiding when you reserve</a></li>
<li><a href="#final-word-deposit">The final word on how this works</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">Electric dirt bike reservation deposit: the quick answer</h2><p>Reserving any model in our catalog takes a 20% holding deposit of the total order value, with the remaining 80% due before the bike ships. The deposit locks in your specific model and price at the moment you reserve, so later price changes don't affect your order. Start a reservation on the <a href="/reservation/">reservation page</a>, or browse the full <a href="/shop/">shop</a> first if you haven't settled on a model yet.</p>

<h2 id="how-much-deposit">How much is the deposit, exactly</h2><p>The deposit is 20% of your order's total value, calculated on the price shown at the time you reserve. A bike priced at $3,000 carries a $750 deposit; a bike priced at $5,000 carries a $1,000 deposit. There's no flat deposit amount across every model — it scales directly with what you're actually ordering, so higher-priced bikes carry a proportionally larger deposit and lower-priced ones carry a proportionally smaller one. The <a href="/product/emortal-rogue-mx-01/">EMORTAL Rogue MX-01</a> and the <a href="/product/zero-xb-2026/">Zero XB</a> are two examples from our <a href="/shop/adult-electric-dirt-bikes/">adult electric dirt bike lineup</a> that illustrate the range: a lower-priced model carries a smaller deposit in dollar terms, a higher-priced one a larger one, while the 20% rate itself never changes.</p>

<h2 id="how-to-reserve">How to reserve an electric bike online</h2><p>Pick your model from the catalog, then start the reservation from either the product page or the <a href="/reservation/">dedicated reservation page</a>. You'll confirm the model, see the deposit amount calculated automatically, and submit your order details. We then price the order server-side — your reservation is never priced from anything typed into the browser — and send a confirmation to the email address you provide.</p><img src="/images/products/emortal-rogue-mx-01.webp" alt="Electric dirt bike reservation deposit calculation example on the reservation page" loading="lazy" />

<h2 id="what-happens-after-reserving">What happens right after you reserve</h2><p>Once your reservation is submitted, you'll receive a confirmation email to the address you provided, and our sales desk is notified at the same time. From there, our team follows up by email with the next steps for settling the remaining balance — email is the primary channel for this entire process, so check that inbox (and your spam folder, just in case) in the days after reserving.</p><p>Your model and price are locked in at the moment of reservation, which means normal catalog price changes afterward don't affect what you owe. The specific unit is held against your order rather than released back into general inventory while your reservation is active.</p>

<h2 id="paying-the-balance">Paying the remaining balance</h2><p>The remaining 80% becomes due before your order ships, and our team sends a Tax Invoice with payment instructions once your order is ready to settle. Payment instructions are specific to your order and sent directly to you by email rather than published generically, since accepted methods and account details can vary by order. Nothing ships until that remaining balance clears.</p><img src="/images/products/zero-xb-2026.webp" alt="Zero XB, an example electric dirt bike available through the reservation deposit system" loading="lazy" />

<h2 id="crypto-discount-deposit">How the crypto discount interacts with the deposit</h2><p>A 10% crypto discount applies to your order total before the deposit is calculated, not as a separate reduction afterward. That means if you're paying the remaining balance in crypto, the 20% deposit itself is calculated against the already-discounted total, and the 80% balance due before shipping reflects that same discounted figure. If you're unsure whether you'll pay the balance in crypto at the time you reserve, our sales desk can walk through both scenarios with you by email before you commit.</p>

<h2 id="minimum-order-deposit">How the minimum order rule applies</h2><p>Our $500 minimum order applies to the total order value, not to the deposit amount specifically — so any model priced at or above $500 qualifies for reservation, and the 20% deposit is calculated from that full order value regardless of how small the deposit itself ends up being in dollar terms. In practice, every electric dirt bike in our catalog clears this minimum comfortably, so it rarely becomes a consideration when reserving a bike specifically.</p>

<h2 id="why-reservation-not-financing">Why this is a reservation system, not financing</h2><p>This is a deposit-and-balance reservation system, not a financing or installment plan — there's no interest, no credit check, and no ongoing monthly payment schedule. You pay 20% to hold your model, then the remaining 80% in one payment before the bike ships. If you're comparing this to a financed purchase elsewhere, the practical difference is that the full remaining balance is due as a single payment before shipping, not spread across future installments.</p>

<h2 id="cancellations-deposit">What happens if you need to cancel</h2><p>If your plans change after reserving, contact our sales desk by email as early as possible so we can walk through the specifics of your situation. Reach out via <a href="mailto:info@umbraelectric.com">info@umbraelectric.com</a> with your order reference, and our team will respond with the next steps for your specific order rather than a generic policy, since circumstances can vary meaningfully between orders.</p>

<h2 id="shipping-after-balance">Shipping once the balance clears</h2><p>Once the remaining balance is paid, your order moves into dispatch and you'll receive tracking information by email as it ships. Orders over $2,000 after any applicable discount ship free; orders under that threshold carry a flat $248 shipping fee, applied the same way whether you paid the full amount upfront or came through the reservation path. The reservation process itself doesn't add any extra shipping cost — it simply splits when you pay the total into two steps instead of one.</p>

<h2 id="deposit-vs-full-payment">Deposit vs. paying in full upfront</h2><p>You're never required to use the reservation path — paying the full order amount upfront at checkout works exactly the same as it always has, and some buyers prefer that simplicity over splitting payment into two steps. The reservation system exists specifically for buyers who want to lock in a specific model and price now while they finish arranging the remaining funds, without worrying that the model they want sells out or the price changes in the meantime.</p><p>Neither path is cheaper or more expensive than the other in total — the 20%/80% split is purely a timing convenience, not a discount or surcharge of its own, separate from whatever crypto discount you may or may not apply to the balance.</p>

<h2 id="deposit-protection-trust">What protects your deposit while you wait</h2><p>Every order that comes through either the full-payment or reservation path writes a row to our order system at the moment you submit, and that record — not anything cached in your browser — is the source of truth for your order's status from that point forward. A stale link or an old confirmation email can never move your order backward in status, since every status-changing step checks the live record first before anything updates. That same record is what our sales desk is looking at when they follow up with you by email about next steps.</p><p>We're also not a storefront operating anonymously behind a domain name — Umbra Electric is operated by a real, incorporated business with verifiable government registration, which you can review on our <a href="/about/">about page</a>. That's the same business standing behind every reservation and every Tax Invoice we send.</p>

<h2 id="common-deposit-mistakes">Mistakes worth avoiding when you reserve</h2><p>The most common mistake is mistyping the email address on the order form, since every follow-up step — balance instructions, shipping updates, tracking — goes through that address. Double-check it before submitting, and check your spam folder in the days afterward if you haven't heard back when you expect to. A second common mistake is assuming the reservation itself ships the bike; it doesn't, since nothing ships until the remaining 80% balance is paid in full.</p><p>A third mistake worth avoiding: waiting too long to pay the balance once you're notified it's due, especially if you're planning to use the crypto discount and crypto prices move between when you reserve and when you actually settle up. None of these are complicated to avoid once you know to watch for them, but each one can meaningfully slow down an otherwise straightforward order.</p>

<h2 id="final-word-deposit">The final word on how this works</h2><p>The reservation deposit exists to solve one specific problem: letting you lock in your exact model and price today while giving you time to arrange the rest of the payment, without any interest, credit check, or monthly installment structure attached. Twenty percent down, eighty percent before shipping, with email as the channel for every step of the process in between.</p><p>If you're ready to reserve a specific model now, start from the <a href="/reservation/">reservation page</a>; if you're still deciding which electric dirt bike actually fits your riding, browse the full <a href="/shop/">catalog</a> first and come back to this page once you've narrowed it down.</p>

<div class="related-products"><a href="/product/emortal-rogue-mx-01/" class="card-soft">EMORTAL Rogue MX-01</a><a href="/product/zero-xb-2026/" class="card-soft">Zero XB</a></div>

<p>For more on how buyer deposits generally work as a consumer protection, see the <a href="https://consumer.ftc.gov/articles/consumer-contracts" target="_blank" rel="noopener">FTC's consumer contracts guidance</a>. For a clear general explanation of how deposits work as a financial concept, Simple Explain's video is a useful primer: <a href="https://www.youtube.com/watch?v=j3FYrGB4BpA" target="_blank" rel="noopener">What Is a Deposit? Definition, Meaning, Types, and Example</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/how-to-buy-an-electric-dirt-bike-online-ordering-guide/">How to Buy an Electric Dirt Bike Online</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`;

post.faqs = [
  {
    q: 'What exactly is an electric dirt bike reservation deposit?',
    a: 'An electric dirt bike reservation deposit is a 20% holding payment that locks in your exact model and price, with the remaining 80% due before the bike ships.',
  },
  {
    q: 'What is the electric bike payment plan structure?',
    a: "It's a 20% deposit to reserve, then the remaining 80% due before shipping -- not an installment or financing plan. There's no interest or credit check involved.",
  },
  {
    q: 'Does the price change between reserving and paying the balance?',
    a: 'No. Your model and price lock in at the moment you reserve, so normal catalog price changes afterward do not affect what you owe.',
  },
  {
    q: 'How does the crypto discount affect the electric bike deposit?',
    a: 'The 10% crypto discount applies to the total order value before the 20% deposit is calculated, so the deposit itself reflects the already-discounted figure when you pay the balance in crypto.',
  },
  {
    q: 'What if I need to cancel after reserving?',
    a: 'Contact our sales desk by email with your order reference as early as possible, and our team will walk through the next steps for your specific order.',
  },
];

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log('Post 56 structurally rewritten (keywords pending Semrush pass): how-the-reservation-deposit-works');
