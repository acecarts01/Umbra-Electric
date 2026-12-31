// Removes the gear-plus-bike bundle promotion and sponsorship wording from the whole site (2026-12-31).
import fs from 'node:fs';
const read = (f) => fs.readFileSync(f, 'utf8');
const PROMO = /bundle discount|gear-plus-bike|bundle promotion|bikes? 5% off|5% off (that|the) bike|5% off\b|automatic 5%|5% gear/i;
const NEUTRAL = [
  'Order it on its own or together with a bike, and our team confirms stock and fit by email before any payment is taken.',
  'Add it to the same order as your bike and both are confirmed together by email, including compatibility, before you pay.',
  'If you are unsure it suits your bike or rider, email us first and our team will check the details before you order.',
];
let n = 0;
const clean = (text) => {
  let used = 0;
  return text.split(/(?<=[.?!])\s+(?=["A-Z$])/).map((s) => {
    if (!PROMO.test(s)) return s;
    const clause = s.replace(/,? and (any bike in the same order|buying it with any bike)[^.]*\./i, '.');
    if (clause !== s && !PROMO.test(clause)) return clause;
    return NEUTRAL[(n++ + used++) % NEUTRAL.length];
  }).join(' ').replace(/favored by Klim's sponsored riders/g, 'Klim is known for')
    .replace(/that Klim's own sponsored off-road riders favor when they're/g, 'suited to riders who are')
    .replace(/and are favored by Klim's own sponsored off-road riders,/g, 'and suit hard off-road riding,')
    .replace(/Klim's sponsored riders put them through/g, 'hard trail and motocross riding puts them through')
    .replace(/current US sale price/g, 'current US price');
};
const walk = (v) => {
  if (typeof v === 'string') return clean(v);
  if (Array.isArray(v)) return v.map(walk);
  if (v && typeof v === 'object') {
    if (typeof v.q === 'string' && typeof v.a === 'string' && PROMO.test(`${v.q} ${v.a}`) && /bundle|5%|with a bike|alongside/i.test(v.q)) {
      return { ...v, q: 'Can I order this together with a bike?', a: 'Yes. Add both to the same order and our team confirms stock, sizing and compatibility for each by email before any payment is taken.' };
    }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
  }
  return v;
};
const F = 'src/data/products.json';
const P = walk(JSON.parse(read(F)));
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n');

const edit = (file, pairs) => {
  let s = read(file);
  for (const [from, to] of pairs) {
    const b = s.replace(from, to);
    if (b === s) console.log('NO MATCH', file, String(from).slice(0, 60));
    s = b;
  }
  fs.writeFileSync(file, s);
};
edit('src/lib/order/pricing.js', [
  [/  const accessorySub[\s\S]*?const bundleDiscount = [^\n]*\n/, ''],
  [' - bundleDiscount + shipping', ' + shipping'],
  ['subtotal, bundleDiscount, cryptoDiscount', 'subtotal, cryptoDiscount'],
]);
edit('src/components/CartView.jsx', [
  [/    const accessorySub[\s\S]*?const bundleDisc = [^\n]*\n/, ''],
  ['return { sub, disc, hasBundle, bundleDisc, ship, total: sub - disc - bundleDisc + ship };', 'return { sub, disc, ship, total: sub - disc + ship };'],
  [/        \{cart\.length > 0 && !totals\.hasBundle && \([\s\S]*?\n        \)\}\n/, ''],
  [/          \{totals\.hasBundle && \([\s\S]*?\n          \)\}\n/, ''],
]);
edit('src/lib/mcpExecutors.js', [[/    bundle: `Buying[^\n]*\n/, ''], [/    bundleDiscountPct: [^\n]*\n/, '']]);
edit('src/data/site.json', [[/  "bundleDiscountPct": 5,\r?\n/, '']]);
// Buy buttons above the long description.
edit('src/app/product/[slug]/page.jsx', [
  [/ *<p className="muted">\{p\.fullDescription\}<\/p>\r?\n/, ''],
  [/( *\{isDirtBike && \(\r?\n *<div className="compliance-warning">[\s\S]*?\n *\)\}\r?\n)/, '$1              <p className="muted">{p.fullDescription}</p>\n'],
]);
