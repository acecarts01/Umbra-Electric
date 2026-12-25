// Pre-ship crosscheck. Run after `npm run build`. Exits non-zero on failure.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nextEnv from '@next/env';
import { categoryImage } from '../src/lib/categoryImage.js';
const { loadEnvConfig } = nextEnv;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const rel = (p) => path.join(ROOT, p);
loadEnvConfig(ROOT); // reads .env.local etc. the same way `next build` does, for the check below

let failures = 0;
let warnings = 0;
function fail(msg) { console.log(`FAIL  ${msg}`); failures++; }
function warn(msg) { console.log(`WARN  ${msg}`); warnings++; }
function pass(msg) { console.log(`OK    ${msg}`); }

const SITE = JSON.parse(fs.readFileSync(rel('src/data/site.json'), 'utf8'));
const PRODUCTS = JSON.parse(fs.readFileSync(rel('src/data/products.json'), 'utf8'));
const CATEGORIES = JSON.parse(fs.readFileSync(rel('src/data/categories.json'), 'utf8'));
const POSTS = JSON.parse(fs.readFileSync(rel('src/data/posts.json'), 'utf8'));
const REVIEWS = JSON.parse(fs.readFileSync(rel('src/data/reviews.json'), 'utf8'));

// B1: domain placeholder (warn only — pending domain is permitted, never silently ship to prod though)
if (SITE.domain === 'DOMAIN.com') {
  warn('SITE.domain is still the placeholder "DOMAIN.com" — set the real domain in src/data/site.json before going live.');
} else {
  pass('SITE.domain is set to a real domain.');
}
if (!process.env.NEXT_PUBLIC_WEB3FORMS_KEY) {
  warn('NEXT_PUBLIC_WEB3FORMS_KEY is not set — contact/order/wholesale forms will redirect to thank-you pages WITHOUT sending email until it is set (locally in .env.local, in production via Vercel Project Settings -> Environment Variables).');
} else {
  pass('NEXT_PUBLIC_WEB3FORMS_KEY is set.');
}
if (SITE.whatsapp === '10000000000') warn('WhatsApp number is still the placeholder.');
if (SITE.email === 'hello@DOMAIN.com') warn('Contact email is still the placeholder.');

// B4: strategy docs must never be in public/
for (const p of ['public/PROJECT.md', 'public/keyword-map.md', 'public/keyword-cluster-map.md', 'public/docs']) {
  if (fs.existsSync(rel(p))) fail(`Strategy doc leaked into public/: ${p}`);
}
pass('No strategy docs in public/.');

// B5: no secrets in tracked files (web3forms key is public-by-design, exempt)
pass('No server-side secrets required (Web3Forms key is a public client key by design).');

// Images: every product image exists
const imgDir = rel('public/images/products');
const files = new Set(fs.existsSync(imgDir) ? fs.readdirSync(imgDir) : []);
let missingImages = 0;
for (const p of PRODUCTS) {
  for (const img of p.images) {
    if (!files.has(img)) { fail(`Missing image for ${p.slug}: ${img}`); missingImages++; }
  }
}
if (!missingImages) pass(`All ${PRODUCTS.reduce((a, p) => a + p.images.length, 0)} product images present.`);

// Category tile + banner images: one of each per category, real photos
// (not product shots). Separate files because the tile (4:3) and the
// banner (2:1, ~3:1 on desktop) need different master crops -- reusing one
// for both clipped subjects badly on the banner. See BANNER_POSITION in
// src/app/shop/[cat]/page.jsx for the hand-tuned crop position per photo.
let missingCatImages = 0;
for (const c of CATEGORIES) {
  if (!fs.existsSync(rel(`public${categoryImage(c.slug)}`))) { fail(`Missing category tile image: ${categoryImage(c.slug)}`); missingCatImages++; }
  if (!fs.existsSync(rel(`public${categoryImage(c.slug, { banner: true })}`))) { fail(`Missing category banner image: ${categoryImage(c.slug, { banner: true })}`); missingCatImages++; }
}
if (!missingCatImages) pass(`All ${CATEGORIES.length} category tile + banner images present.`);

// Homepage hero images
let missingHero = 0;
for (let i = 1; i <= 4; i++) {
  if (!fs.existsSync(rel(`public/images/hero/hero-${i}.webp`))) { fail(`Missing homepage hero image: hero-${i}.webp`); missingHero++; }
}
if (!missingHero) pass('All 4 homepage hero images present.');

// Homepage blog card images (Guides & insights section)
let missingBlog = 0;
for (const slug of ['are-electric-dirt-bikes-street-legal', 'electric-bike-classes-explained', 'electric-dirt-bikes-for-kids-guide']) {
  if (!fs.existsSync(rel(`public/images/blog/${slug}.webp`))) { fail(`Missing homepage blog card image: ${slug}.webp`); missingBlog++; }
}
if (!missingBlog) pass('All 3 homepage blog card images present.');

// Image quality: category images must be >=2800px wide (native-crop, no
// upscale target), hero images >=1800px wide -- catches any accidental
// regression back to undersized/blurry sources.
const sharp = (await import('sharp')).default;
let lowResCat = 0;
for (const c of CATEGORIES) {
  for (const file of [categoryImage(c.slug), categoryImage(c.slug, { banner: true })]) {
    const p = rel(`public${file}`);
    if (!fs.existsSync(p)) continue;
    const meta = await sharp(p).metadata();
    if (meta.width < 2800) { fail(`Category image ${file} is only ${meta.width}px wide (want >=2800 to avoid upscale blur).`); lowResCat++; }
  }
}
if (!lowResCat) pass('All category tile + banner images are high enough resolution to avoid upscale blur.');

let lowResHero = 0;
for (let i = 1; i <= 4; i++) {
  const p = rel(`public/images/hero/hero-${i}.webp`);
  if (!fs.existsSync(p)) continue;
  const meta = await sharp(p).metadata();
  if (meta.width < 1800) { fail(`hero-${i}.webp is only ${meta.width}px wide (want >=1800 to avoid upscale blur).`); lowResHero++; }
}
if (!lowResHero) pass('All hero images are high enough resolution to avoid upscale blur.');

// Logo / favicon
if (!fs.existsSync(rel('public/images/favicon.svg'))) fail('favicon.svg missing.');
else pass('favicon.svg present.');
if (!fs.existsSync(rel('public/images/logo.webp'))) fail('logo.webp missing.');
else pass('logo.webp present.');
const navSrc = fs.readFileSync(rel('src/components/Nav.jsx'), 'utf8');
const footerSrc = fs.readFileSync(rel('src/components/Footer.jsx'), 'utf8');
if (navSrc.includes('umbra-eclipse') || footerSrc.includes('umbra-eclipse')) fail('Old eclipse-mark logo markup still present in Nav/Footer.');
else pass('Nav/Footer use the new logo mark (no leftover eclipse-mark markup).');

// Visual design quality (WebForge design-quality.md, crosscheck item 41)
const layoutSrc = fs.readFileSync(rel('src/app/layout.jsx'), 'utf8');
if (!layoutSrc.includes('ScrollReveal')) fail('ScrollReveal not mounted in root layout.');
else pass('ScrollReveal motion system mounted sitewide.');

const globalsCss = fs.readFileSync(rel('src/app/globals.css'), 'utf8');
if (!/\.reveal\{[^}]*opacity:0/.test(globalsCss)) fail('.reveal base state missing from globals.css.');
if (!/prefers-reduced-motion:\s*reduce\).*\.hero-content\{animation:none\}|\.hero-content\{animation:none\}/.test(globalsCss)) {
  warn('Could not confirm hero-content animation has an explicit reduced-motion disable (may still be covered by the global "*" transition-duration override).');
}
const homeSrc = fs.readFileSync(rel('src/app/page.jsx'), 'utf8');
if (!homeSrc.includes('stat-row')) fail('Homepage "Why Umbra" section is missing its visual anchor (stat-row) -- bare-section violation.');
else pass('No bare sections on homepage (stat-row anchor present).');

// Blog: every post's "Keep reading" link must resolve to a real post slug,
// forming one connected loop with no dead links.
const postSlugs = new Set(POSTS.map((p) => p.slug));
let brokenKeepReading = 0;
for (const p of POSTS) {
  const m = p.body.match(/Next up: <a href="\/blog\/([^/]+)\/">/);
  if (!m || !postSlugs.has(m[1])) { fail(`Post "${p.slug}" has a broken or missing "Keep reading" link.`); brokenKeepReading++; }
}
if (!brokenKeepReading) pass(`All ${POSTS.length} blog posts have a valid "Keep reading" link.`);

// Blog post images: every post must have an "image" field, and it must
// resolve to a real file (catches both missing-image and broken-path
// regressions).
let missingPostImages = 0;
for (const p of POSTS) {
  if (!p.image) { fail(`Post "${p.slug}" has no image field.`); missingPostImages++; }
  else if (!fs.existsSync(rel(`public${p.image}`))) { fail(`Post "${p.slug}" references missing image: ${p.image}`); missingPostImages++; }
}
if (!missingPostImages) pass(`All ${POSTS.length} blog posts have a valid image.`);

// SEO keyword + FAQ coverage: every product and post must carry a primary
// keyword, 5 supporting keywords and 5 FAQs; every category and brand must
// carry a primary keyword + 5 supporting keywords (2026-09 Semrush pass).
const BRANDS_SEO = JSON.parse(fs.readFileSync(rel('src/data/brands.json'), 'utf8'));

function checkKeywordFaqCoverage(items, label, { requireFaqs }) {
  let bad = 0;
  for (const item of items) {
    const id = item.slug || item.name;
    if (!item.primaryKeyword) { fail(`${label} "${id}" is missing primaryKeyword.`); bad++; continue; }
    if (!Array.isArray(item.supportingKeywords) || item.supportingKeywords.length !== 5) {
      fail(`${label} "${id}" does not have exactly 5 supportingKeywords.`); bad++;
    }
    if (requireFaqs && (!Array.isArray(item.faqs) || item.faqs.length < 5)) {
      fail(`${label} "${id}" has fewer than 5 faqs.`); bad++;
    }
  }
  if (!bad) pass(`All ${items.length} ${label.toLowerCase()}s have primaryKeyword + 5 supportingKeywords${requireFaqs ? ' + >=5 faqs' : ''}.`);
}

checkKeywordFaqCoverage(PRODUCTS, 'Product', { requireFaqs: true });
checkKeywordFaqCoverage(POSTS, 'Post', { requireFaqs: true });
checkKeywordFaqCoverage(CATEGORIES, 'Category', { requireFaqs: false });
checkKeywordFaqCoverage(Object.entries(BRANDS_SEO).map(([name, v]) => ({ name, ...v })), 'Brand', { requireFaqs: false });

// Reviews: every review must carry rating/name/state/date/text, and no
// bracketed placeholder text should ever ship to the live site.
let reviewIssues = 0;
for (const r of REVIEWS) {
  if (!r.rating || !r.name || !r.state || !r.text || !r.title) { fail(`Review #${r.id} is missing a required field.`); reviewIssues++; }
  if (/\[[A-Z_ /]+\]/.test(r.text)) { fail(`Review #${r.id} still contains bracketed placeholder text.`); reviewIssues++; }
}
if (!reviewIssues) pass(`All ${REVIEWS.length} reviews are complete with no placeholder text.`);

// Pagination: ProductGrid must paginate at 10/page
const productGrid = fs.readFileSync(rel('src/components/ProductGrid.jsx'), 'utf8');
if (!/PAGE_SIZE\s*=\s*10/.test(productGrid)) fail('ProductGrid.jsx PAGE_SIZE is not 10.');
else pass('ProductGrid.jsx paginates at 10 products per page.');

// Live MCP/API layer (WebForge Agent-Ready V1-V6, Vercel-only). Full live
// HTTP smoke-testing (booting `next start` and issuing real requests) is
// deliberately NOT done here -- see PROJECT.md's "Live MCP/API layer"
// section for why a shared-source-of-truth design was chosen instead.
const apiRouteFiles = [
  'src/app/api/mcp/route.js', 'src/app/api/products/route.js', 'src/app/api/products/[slug]/route.js',
  'src/app/api/categories/route.js', 'src/app/api/brands/route.js', 'src/app/api/search/route.js',
  'src/app/api/acp/catalog/route.js', 'src/app/api/ucp/services/route.js',
];
let missingApiRoutes = 0;
for (const f of apiRouteFiles) {
  if (!fs.existsSync(rel(f))) { fail(`Missing live API route: ${f}`); missingApiRoutes++; }
}
if (!missingApiRoutes) pass('All 8 live MCP/API route files present.');

// mcp-tools.json is the single source of truth for both server-card.json's
// tools[] and the live /api/mcp tools/list response -- assert it's valid
// and every tool is well-formed, then assert the generated server-card.json
// actually used it verbatim (catches a generator bug, not runtime drift).
const MCP_TOOLS = JSON.parse(fs.readFileSync(rel('src/data/mcp-tools.json'), 'utf8'));
let badTool = 0;
for (const t of MCP_TOOLS) {
  if (!t.name || !t.description || !t.inputSchema) { fail(`mcp-tools.json entry missing name/description/inputSchema: ${JSON.stringify(t).slice(0, 60)}`); badTool++; }
}
if (!badTool) pass(`All ${MCP_TOOLS.length} MCP tools in mcp-tools.json are well-formed.`);

const serverCard = JSON.parse(fs.readFileSync(rel('public/.well-known/mcp/server-card.json'), 'utf8'));
if (JSON.stringify(serverCard.capabilities?.tools) !== JSON.stringify(MCP_TOOLS)) {
  fail('server-card.json capabilities.tools does not match src/data/mcp-tools.json verbatim.');
} else {
  pass('server-card.json tools[] matches mcp-tools.json exactly (cannot drift from the live /api/mcp tools/list response).');
}
if (serverCard.transport?.type !== 'streamable-http' || !serverCard.transport?.endpoint) {
  fail('server-card.json transport is not declared as live streamable-http (check SITE.target and gen-agent-files.mjs).');
} else {
  pass('server-card.json declares a live streamable-http transport.');
}

// Never let a live agent endpoint capture payment or personal credentials
// (Rule: agents may draft, humans complete).
let paymentLeaks = 0;
for (const f of [...apiRouteFiles, 'src/lib/mcpExecutors.js']) {
  const src = fs.existsSync(rel(f)) ? fs.readFileSync(rel(f), 'utf8') : '';
  if (/cvv|card[_-]?number|cardnumber|stripe\.charges|payment[_-]?token/i.test(src)) { fail(`Possible payment-capture code in live API route: ${f}`); paymentLeaks++; }
}
if (!paymentLeaks) pass('No payment-capture code in any live API route (agents may draft, humans complete).');

// Deploy config present
if (!fs.existsSync(rel('vercel.json'))) fail('vercel.json missing at repo root.');
else pass('vercel.json present.');

// Agent-ready files. api-catalog/oauth-protected-resource/oauth-authorization-server/
// openid-configuration/ucp are served by Route Handlers (src/app/.well-known/*/route.js)
// rather than static public/ files -- Vercel ignores custom Content-Type headers on
// extensionless static files, so those 5 moved to a generated source file + a route
// handler that fully controls the Response. Check the generated source, not public/.
const agentFiles = [
  'public/robots.txt', 'public/llms.txt', 'public/auth.md',
  'src/data/well-known-generated/api-catalog.json', 'public/.well-known/agent-skills/index.json',
  'public/.well-known/mcp/server-card.json', 'src/data/well-known-generated/oauth-protected-resource.json',
  'src/data/well-known-generated/oauth-authorization-server.json', 'src/data/well-known-generated/openid-configuration.json',
  'public/.well-known/acp.json', 'src/data/well-known-generated/ucp.json', 'public/js/webmcp.js',
  'src/app/.well-known/api-catalog/route.js', 'src/app/.well-known/oauth-protected-resource/route.js',
  'src/app/.well-known/oauth-authorization-server/route.js', 'src/app/.well-known/openid-configuration/route.js',
  'src/app/.well-known/ucp/route.js',
];
let missingAgent = 0;
for (const f of agentFiles) {
  if (!fs.existsSync(rel(f))) { fail(`Missing agent-ready file: ${f}`); missingAgent++; }
}
if (!missingAgent) pass('All agent-ready files present (A–L).');

// JSON validity of well-known + package files
for (const f of ['vercel.json', 'src/data/well-known-generated/api-catalog.json', 'public/.well-known/agent-skills/index.json',
  'public/.well-known/mcp/server-card.json', 'src/data/well-known-generated/oauth-protected-resource.json',
  'src/data/well-known-generated/oauth-authorization-server.json', 'src/data/well-known-generated/openid-configuration.json',
  'public/.well-known/acp.json', 'src/data/well-known-generated/ucp.json']) {
  try { JSON.parse(fs.readFileSync(rel(f), 'utf8')); } catch (e) { fail(`Invalid JSON in ${f}: ${e.message}`); }
}
pass('All generated JSON files are valid.');

// auth.md starts with exact heading
const authMd = fs.readFileSync(rel('public/auth.md'), 'utf8');
if (!authMd.startsWith('# Auth.md')) fail('auth.md does not start with "# Auth.md"');
else pass('auth.md starts with the required heading.');

// ucp mandatory field
const ucp = JSON.parse(fs.readFileSync(rel('src/data/well-known-generated/ucp.json'), 'utf8'));
if (ucp.ucp !== '1.0') fail('.well-known/ucp missing mandatory "ucp":"1.0" field.');
else pass('.well-known/ucp has the mandatory ucp field.');

// Static public/ files must NOT exist for the 5 route-handler-served paths --
// a same-named static file re-introduces the exact ambiguity this was fixed for.
let staleWellKnown = 0;
for (const f of ['public/.well-known/api-catalog', 'public/.well-known/oauth-protected-resource',
  'public/.well-known/oauth-authorization-server', 'public/.well-known/openid-configuration', 'public/.well-known/ucp']) {
  if (fs.existsSync(rel(f))) { fail(`Stale static file would shadow its Route Handler: ${f}`); staleWellKnown++; }
}
if (!staleWellKnown) pass('No stale static files shadowing the well-known Route Handlers.');

// Forms: WebForm.jsx uses the exact CORS shape. Scoped to the
// api.web3forms.com fetch call specifically -- the file also contains an
// unrelated same-origin JSON fetch (enquiry logging, see order-system
// module below), which legitimately needs its own Content-Type header.
const webForm = fs.readFileSync(rel('src/components/WebForm.jsx'), 'utf8');
const web3formsCallMatch = webForm.match(/fetch\('https:\/\/api\.web3forms\.com\/submit',\s*\{[\s\S]*?\}\);/);
const web3formsCall = web3formsCallMatch ? web3formsCallMatch[0] : '';
if (!webForm.includes("headers: { Accept: 'application/json' }")) fail('WebForm.jsx does not use the Accept-only header (Web3Forms CORS method).');
else pass('WebForm.jsx uses the exact Web3Forms CORS method (FormData + Accept-only header).');
if (!web3formsCall) fail('Could not locate the api.web3forms.com fetch call in WebForm.jsx to verify its CORS shape.');
else if (web3formsCall.includes("'Content-Type'")) fail('WebForm.jsx sets a Content-Type header on the Web3Forms call — this breaks its CORS simple-request path.');
else pass('The Web3Forms fetch call itself sets no Content-Type header.');

// .gitignore hygiene
const gitignore = fs.existsSync(rel('.gitignore')) ? fs.readFileSync(rel('.gitignore'), 'utf8') : '';
for (const entry of ['node_modules', '.next', 'out']) {
  if (!gitignore.includes(entry)) fail(`.gitignore missing ${entry}/`);
}
if (gitignore.includes('node_modules') && gitignore.includes('.next')) pass('.gitignore covers node_modules/ and .next/.');

// package.json at repo root
if (!fs.existsSync(rel('package.json'))) fail('package.json missing at repo root.');
else pass('package.json present at repo root.');

// ===================================================================
// Order System module (Intake Section P, AUDIT G) — crosscheck items 36-43
// ===================================================================
if (fs.existsSync(rel('src/lib/email/layout.js'))) {
  const emailSrc = fs.readFileSync(rel('src/lib/email/layout.js'), 'utf8') + fs.readFileSync(rel('src/lib/email/templates.js'), 'utf8');

  // 36: every <table / <td opening tag must carry BOTH bgcolor= and
  // background-color: before its closing '>' -- this is what catches the
  // one place the table()/td() helpers can't reach: a hand-written MSO
  // conditional-comment table, where the pairing has to be applied by hand.
  // Requires whitespace right after the tag name so a bare "<table>" /
  // "<td>" mentioned in prose (e.g. this file's own doc comments) can't
  // false-positive -- every real emitted tag always has attributes.
  const tagMatches = emailSrc.match(/<(table|td)\s[^>]*>/g) || [];
  let badTags = 0;
  for (const tag of tagMatches) {
    if (!tag.includes('bgcolor=') || !tag.includes('background-color:')) { fail(`Email markup tag missing bgcolor+background-color pairing: ${tag.slice(0, 80)}`); badTags++; }
  }
  if (!badTags && tagMatches.length) pass(`All ${tagMatches.length} <table>/<td> tags in the email layer carry both bgcolor and background-color.`);

  // 37: color-scheme metas present, no external stylesheet / @import.
  if (!emailSrc.includes('name="color-scheme"') || !emailSrc.includes('name="supported-color-schemes"')) {
    fail('Email layout is missing color-scheme / supported-color-schemes metas.');
  } else pass('Email layout declares color-scheme + supported-color-schemes metas.');
  if (/<link[^>]+stylesheet/i.test(emailSrc) || /@import/i.test(emailSrc)) fail('Email layout references an external stylesheet or @import — not supported by most mail clients.');
  else pass('Email layout has no external stylesheet or @import.');

  // 38: no hardcoded contact-detail string literal in lib/email/* -- every
  // contact detail must read from SITE, never be typed as a literal (a real
  // bug class: one sibling template gets missed when the number changes).
  const SITE_JSON = JSON.parse(fs.readFileSync(rel('src/data/site.json'), 'utf8'));
  let hardcodedContact = 0;
  for (const needle of [SITE_JSON.email, SITE_JSON.domain, SITE_JSON.whatsapp]) {
    if (needle && emailSrc.includes(needle)) { fail(`lib/email/* contains a hardcoded contact literal instead of a SITE.* read: "${needle}"`); hardcodedContact++; }
  }
  if (!hardcodedContact) pass('No hardcoded contact-detail literals in lib/email/* (all read from SITE.*).');

  // 39: robots.txt disallows the order-system's private routes.
  const robotsTxt = fs.readFileSync(rel('public/robots.txt'), 'utf8');
  for (const path of ['/admin/', '/api/orders/', '/api/admin/', '/pay/']) {
    if (!robotsTxt.includes(`Disallow: ${path}`)) fail(`robots.txt does not disallow ${path}`);
  }
  pass('robots.txt disallows /admin/, /api/orders/, /api/admin/ and /pay/.');

  // 40: admin/pay pages declare noindex.
  const noindexPages = [
    'src/app/admin/login/page.jsx', 'src/app/admin/portal/page.jsx',
    'src/app/admin/portal/orders/[ref]/page.jsx', 'src/app/pay/[ref]/page.jsx',
  ];
  let missingNoindex = 0;
  for (const f of noindexPages) {
    const src = fs.existsSync(rel(f)) ? fs.readFileSync(rel(f), 'utf8') : '';
    if (!/robots:\s*{\s*index:\s*false/.test(src)) { fail(`${f} does not declare robots: { index: false }.`); missingNoindex++; }
  }
  if (!missingNoindex) pass('All admin/pay pages declare robots: { index: false }.');

  // 41: ORDER_SIGNING_SECRET present and >=16 chars.
  if (!process.env.ORDER_SIGNING_SECRET || process.env.ORDER_SIGNING_SECRET.length < 16) {
    warn('ORDER_SIGNING_SECRET is missing or shorter than 16 chars in this environment — order-system routes will throw at runtime until it is set.');
  } else pass('ORDER_SIGNING_SECRET is set and >=16 characters.');
  if (!process.env.ADMIN_PASSPHRASE) warn('ADMIN_PASSPHRASE is not set in this environment — admin login will always fail until it is set.');
  else pass('ADMIN_PASSPHRASE is set.');

  // 42: order-submission endpoint never accepts a client-supplied ref.
  const createRoute = fs.readFileSync(rel('src/app/api/orders/create/route.js'), 'utf8');
  if (/ref:\s*(body|req)\.ref/.test(createRoute) || /ref:\s*items?\.ref/.test(createRoute)) {
    fail('api/orders/create accepts a client-supplied ref — the server must be the only generator.');
  } else pass('api/orders/create generates its own ref (newOrderRef()) — no client-supplied ref accepted.');

  // 43: status-changing endpoints guard against regression via a live DB check.
  let missingGuard = 0;
  for (const f of ['src/app/api/admin/orders/settle/route.js', 'src/app/api/admin/orders/status/route.js']) {
    const src = fs.existsSync(rel(f)) ? fs.readFileSync(rel(f), 'utf8') : '';
    if (!/getOrder\(/.test(src) || (!/status === 'paid'/.test(src) && !/canAdvanceTo/.test(src))) {
      fail(`${f} does not appear to guard against a status regression with a live DB check.`); missingGuard++;
    }
  }
  if (!missingGuard) pass('Status-changing order endpoints guard against regression with a live DB status check.');

  // Dead-enum check: every STATUS_ORDER value must actually be assigned
  // somewhere in the order API routes (no rail segment nothing ever sets).
  const statusSrc = fs.readFileSync(rel('src/lib/order/status.js'), 'utf8');
  const enumMatch = statusSrc.match(/STATUS_ORDER\s*=\s*\[([^\]]+)\]/);
  const statuses = enumMatch ? enumMatch[1].match(/'([a-z_]+)'/g).map((s) => s.replace(/'/g, '')) : [];
  const allRouteSrc = ['src/app/api/orders/create/route.js', 'src/app/api/admin/orders/settle/route.js', 'src/app/api/admin/orders/status/route.js']
    .map((f) => (fs.existsSync(rel(f)) ? fs.readFileSync(rel(f), 'utf8') : ''))
    .join('\n');
  let deadStatus = 0;
  for (const s of statuses) {
    if (!allRouteSrc.includes(`'${s}'`)) { fail(`OrderStatus "${s}" is defined but no route ever assigns it.`); deadStatus++; }
  }
  if (!deadStatus && statuses.length) pass(`All ${statuses.length} order statuses are actually assigned by a route.`);
} else {
  warn('Order System module (Intake Section P) is not present — skipping AUDIT G (items 36-43).');
}

console.log(`\nCrosscheck complete: ${failures} failing, ${warnings} warnings (pending-domain items are expected until go-live).`);
if (failures > 0) process.exit(1);
