// Search Console fixes: redirect removed financing URLs; add shippingDetails to product offers.
import fs from 'node:fs';
const R = 'src/data/redirects.json';
const list = JSON.parse(fs.readFileSync(R, 'utf8'));
for (const from of ['/financing/', '/finance-calculator/', '/blog/how-to-finance-a-premium-electric-dirt-bike/']) {
  if (!list.some((r) => r.from === from)) list.push({ from, to: '/reservation/' });
}
fs.writeFileSync(R, JSON.stringify(list, null, 2) + '\n');
const F = 'src/app/product/[slug]/page.jsx';
const s = fs.readFileSync(F, 'utf8');
const out = s.replace(/( *)hasMerchantReturnPolicy: \{/, (m, i) => `${i}shippingDetails: {
${i}  '@type': 'OfferShippingDetails',
${i}  shippingRate: { '@type': 'MonetaryAmount', value: String(p.price >= SITE.freeShipThreshold ? 0 : SITE.flatShip), currency: SITE.currency },
${i}  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
${i}},
${m}`);
if (out === s) throw new Error('no match');
fs.writeFileSync(F, out);
