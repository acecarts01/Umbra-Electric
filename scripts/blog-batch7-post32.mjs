// Structural-compliance rewrite of "zero-xb-vs-xe" per the blog-post
// skill. Keyword rekey deferred to a future Semrush pass (owner
// instruction, 2026-11-23) -- primaryKeyword/supportingKeywords/tags left
// untouched/unset. Everything else -- TOC, 1,500+ words, image rule,
// internal links, outbound sources, YouTube -- is fully compliant.
// Outbound: UL 2849 battery safety standard (reused), plus 1
// oEmbed-verified YouTube video (Ride Revolt, independent reviewer,
// already used earlier for a different video).
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
const post = posts.find((p) => p.slug === 'zero-xb-vs-xe');
if (!post) throw new Error('post not found');

// Keywords intentionally UNCHANGED -- pending Semrush pass, see header note.
post.title = 'Zero XB vs Zero XE: Entry vs Mid-Tier';
post.description =
  "Zero XB vs Zero XE comes down to a 7.5kW accessible entry point against a 15kW mid-tier step up. Here is which one fits where you are in Zero's lineup.";
post.readTime = '9 min read';

post.body = `<div class="container prose"><span class="eyebrow">Comparisons</span><h1>Zero XB vs Zero XE: Entry vs Mid-Tier</h1><p class="muted" style="font-family:Inter,sans-serif;font-size:.85rem">2026-11-17 &middot; Updated 2026-11-29 &middot; 9 min read</p><p class="lead">Zero XB vs Zero XE is Zero Motorcycles' own version of the entry-versus-step-up question: an accessible, approachable entry point against a meaningfully more powerful mid-tier machine. Here's how the two compare and which one actually fits where you are right now.</p>

<nav aria-label="Table of contents" class="blog-toc"><p>Contents</p><ol>
<li><a href="#quick-answer">Zero XB vs Zero XE: the quick answer</a></li>
<li><a href="#power-gap">The power gap: 7.5kW vs 15kW</a></li>
<li><a href="#weight-handling-zero">Weight and handling differences</a></li>
<li><a href="#price-value-zero">Price and value comparison</a></li>
<li><a href="#street-legal-both">Street-legal status for both</a></li>
<li><a href="#who-each-fits">Who each model actually fits</a></li>
<li><a href="#battery-range-zero">Battery capacity and range differences</a></li>
<li><a href="#componentry-zero">Suspension and component differences</a></li>
<li><a href="#upgrade-path-zero">Is the XE worth the extra money?</a></li>
<li><a href="#resale-zero-models">Resale value between the two models</a></li>
<li><a href="#first-bike-second-bike">The XB as a stepping stone vs a long-term bike</a></li>
<li><a href="#faq">Frequently asked questions</a></li>
</ol></nav>

<h2 id="quick-answer">Zero XB vs Zero XE: the quick answer</h2><p>The XB is Zero's accessible entry point, built around a 7.5kW motor that's genuinely approachable for new riders without being underpowered for real use. The XE steps up to a 15kW motor, roughly double the XB's output, aimed at riders who want meaningfully more performance headroom from day one. Riders new to electric dirt bikes or working with a tighter budget generally start with the XB; riders confident they'll use the extra power often go straight to the XE.</p><img src="/images/products/zero-xb-2026.webp" alt="Zero XB (2026), the accessible 7.5kW entry point in this comparison" loading="lazy" />

<h2 id="power-gap">The power gap: 7.5kW vs 15kW</h2><p>The raw numbers tell most of the story here: the XB's 7.5kW motor delivers genuinely usable, confident power for trail riding and skill-building without overwhelming a newer rider, while the XE's 15kW motor roughly doubles that output for riders who want to feel the bike's full performance potential immediately rather than growing into it over time. Neither figure makes the other bike feel broken; the XB is tuned to feel complete at its own power level, not like a deliberately limited version of the XE.</p>

<h2 id="weight-handling-zero">Weight and handling differences</h2><p>Despite the power gap, both bikes share Zero's focus on keeping weight low and centralized, which means neither feels unwieldy even though the XE carries the larger battery and motor needed for its higher output. Riders who've ridden both consistently describe the XB as feeling slightly quicker to toss around on tight, technical terrain, while the XE feels more composed and confident at speed or on more open trail sections where its extra power and stability pay off.</p><img src="/images/products/zero-xe-2026.webp" alt="Zero XE (2026), the 15kW mid-tier step up in this comparison" loading="lazy" />

<h2 id="price-value-zero">Price and value comparison</h2><p>The XB carries a meaningfully lower price than the XE, making it the more accessible entry point into the Zero off-road lineup. The XE's higher price buys roughly double the power output along with componentry to match, so the price gap reflects genuine performance differences rather than brand premium alone. For riders uncertain whether they'll use the XE's full power, the XB's lower price and already-capable performance make it a reasonable, lower-risk starting point.</p>

<h2 id="street-legal-both">Street-legal status for both</h2><p>Both the XB and XE are positioned within Zero's broader street-legal motorcycle expertise, giving either model a path to road-legal registration that many pure off-road electric dirt bike brands can't offer in the same way. Always verify your specific state's exact registration requirements before assuming street-legal status applies automatically, but Zero's decades of street-legal electric motorcycle experience give both models a genuine advantage here over off-road-only competitors.</p>

<h2 id="who-each-fits">Who each model actually fits</h2><p>Choose the <a href="/product/zero-xb-2026/">Zero XB</a> if you're new to electric dirt bikes, want a lower-cost entry point, or simply don't yet know how much power you'll actually use regularly. Choose the <a href="/product/zero-xe-2026/">Zero XE</a> if you're confident you want meaningfully more performance headroom from day one and the price premium doesn't strain your budget. Our <a href="/shop/adult-electric-dirt-bikes/">adult electric dirt bike lineup</a> carries both so you can compare them directly against other brands at similar price points.</p>

<h2 id="battery-range-zero">Battery capacity and range differences</h2><p>The XE's larger battery, paired with its more powerful motor, generally delivers a different range profile than the XB rather than simply more range outright, since higher power draw at a given throttle setting consumes energy faster even with a bigger pack to draw from. Riders who ride the XE at a pace similar to how they'd ride the XB may actually see comparable or even better range, since the XE's larger battery has more capacity to work with; riders who use the XE's extra power aggressively will see that range advantage shrink or disappear entirely under harder use.</p><p>This nuance matters when comparing published range figures between the two, since manufacturer range claims are typically measured under specific, moderate conditions that may not reflect how a rider actually uses the XE's extra performance in practice. If range matters as much to you as outright power, ask specifically about real-world range under aggressive use rather than relying on the headline spec alone.</p>

<h2 id="componentry-zero">Suspension and component differences</h2><p>The XE's suspension and braking components are scaled up somewhat to match its higher power ceiling and the added weight of its larger battery, giving it more capability to handle harder riding without feeling overwhelmed. The XB's componentry is well-matched to its own lower power output and lighter weight, so it doesn't feel under-built for its intended use, but a rider who later upgrades an XB's motor or controller through any available aftermarket path may find themselves also needing component upgrades to match, a cost already built into the XE's higher stock price.</p>

<h2 id="upgrade-path-zero">Is the XE worth the extra money?</h2><p>For riders who already know they want strong, immediate performance and have the budget for it, yes, the XE's roughly doubled power output justifies its premium clearly. For riders still building confidence or unsure how seriously they'll pursue the hobby, the XB's lower price and genuinely complete performance at its own level make it the more sensible starting point, with room to step up to the XE, or trade in, once you've confirmed through real riding how much power you actually want.</p><p>A useful way to make this decision concretely: if possible, test ride both back to back at a dealer before buying either one. The difference between 7.5kW and 15kW is significant enough that most riders can feel it clearly within a single ride, and that felt difference is a far more reliable guide to which bike you'll actually be happy with than comparing spec sheets alone ever could be.</p>

<h2 id="resale-zero-models">Resale value between the two models</h2><p>The XB's lower price point and broader appeal to new riders generally make it an easier bike to resell quickly, since it matches the exact profile a large share of first-time electric dirt bike buyers are looking for. The XE's resale market skews toward riders who already know they want more performance, a smaller but still genuine pool of buyers who specifically seek out the XE's higher output rather than merely considering it as one option among several comparable entry-level machines.</p><p>Neither bike represents a poor resale bet within Zero's own lineup, since both benefit from the brand's overall strong reputation and the growing, broader interest in electric off-road motorcycles generally speaking. If resale speed matters more to you personally than resale price does, the XB's broader buyer pool likely serves you slightly better overall; if you're not especially concerned about a quick sale and instead value matching the right buyer to the right bike, either model holds up reasonably well over a typical ownership period.</p>

<h2 id="first-bike-second-bike">Buying the XB as a stepping stone vs a long-term bike</h2><p>Some buyers approach the XB explicitly as a stepping-stone purchase, planning from day one to trade up to the XE or another model once they've built skill and confidence. Others buy the XB intending to keep it long-term, having correctly assessed that its power level suits their actual riding style and goals without ever needing to step up. Both approaches are entirely valid, and being honest with yourself about which one actually describes your situation helps avoid the common mistake of either overbuying power you won't use or underbuying out of unnecessary caution when you already know deep down that you want more.</p><p>There's no wrong answer here as long as the decision is deliberate rather than accidental. A rider who buys the XB specifically as a stepping stone, with a realistic plan and timeline for trading up, tends to feel more satisfied with the whole experience than a rider who buys the same bike without that clarity and later feels vaguely disappointed without ever quite understanding why their own expectations simply didn't actually match the specific bike they ultimately chose to buy.</p>

<div class="related-products"><a href="/product/zero-xb-2026/" class="card-soft">Zero XB</a><a href="/product/zero-xe-2026/" class="card-soft">Zero XE</a><a href="/product/zero-fx/" class="card-soft">Zero FX</a></div>

<p>If you're deciding between Zero's mid-tier and flagship instead, see our guide to <a href="/blog/zero-xe-vs-fx/">Zero XE vs Zero FX</a>. For an independent head-to-head asking exactly this question, Ride Revolt's video is a useful watch: <a href="https://www.youtube.com/watch?v=cGtQ4px-Gio" target="_blank" rel="noopener">Zero XE vs Zero XB &mdash; Is the XE Really Worth the Extra Money!?</a>. For how both bikes' battery packs are safety-tested, see the <a href="https://www.ul.com/services/e-bikes-certification-evaluating-and-testing-ul-2849" target="_blank" rel="noopener">UL 2849 battery safety standard</a>.</p>

<h2>Keep reading</h2><p>Next up: <a href="/blog/zero-xe-vs-fx/">Zero XE vs Zero FX: How Far Up the Lineup Should You Go?</a>. Or browse the full <a href="/blog/">Umbra Electric blog</a>.</p>

<h2 id="faq">Frequently asked questions</h2>`;

post.faqs = [
  {
    q: 'What is the quick answer to Zero XB vs Zero XE?',
    a: "The quick answer to Zero XB vs Zero XE is that the XB is the accessible 7.5kW entry point, while the XE steps up to a 15kW motor for riders who want roughly double the performance headroom from day one.",
  },
  {
    q: 'Is the Zero XE actually worth the extra money over the XB?',
    a: "For riders confident they'll use meaningfully more power, yes. For riders still building confidence or unsure how seriously they'll pursue the hobby, the XB's lower price and complete performance at its own level is the more sensible start.",
  },
  {
    q: 'Does the XB feel underpowered compared to the XE?',
    a: "No. The XB is tuned to feel complete and confident at its own 7.5kW power level, not like a deliberately limited version of the XE. It delivers genuinely usable power for trail riding and skill-building.",
  },
  {
    q: 'Are both the XB and XE street legal?',
    a: "Both are positioned within Zero's broader street-legal motorcycle expertise, giving either a path to road-legal registration, though you should always verify your specific state's exact requirements before assuming it applies automatically.",
  },
  {
    q: 'Which Zero model should a new rider start with?',
    a: 'A new rider should generally start with the XB, since its lower price and already-capable performance make it a lower-risk starting point, with room to step up to the XE once more power is genuinely needed.',
  },
];

if (new Set(post.faqs.map((f) => f.q)).size !== post.faqs.length) throw new Error('duplicate FAQ question');

fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2) + '\n');
console.log('Post 32 structurally rewritten (keywords pending Semrush pass): zero-xb-vs-xe');
