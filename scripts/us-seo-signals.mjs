// Points search-facing signals at the US. Visible shipping copy is deliberately left as is.
import fs from 'node:fs';
const errs = [];
const edit = (file, fn) => {
  const a = fs.readFileSync(file, 'utf8');
  const b = fn(a);
  if (a === b) errs.push(`unchanged ${file}`);
  else fs.writeFileSync(file, b);
};
const us = (s) => s.replace(/Worldwide shipping/g, 'US shipping').replace(/worldwide shipping/g, 'US shipping').replace(/worldwide delivery/g, 'US delivery');
const country = "areaServed: { '@type': 'Country', name: 'United States' },";

edit('src/app/layout.jsx', (s) => us(s).replace('<html lang="en" ', '<html lang="en-US" ').replace('areaServed: SITE.areaServed,', country));
edit('src/app/reservation/page.jsx', (s) => s.replace('areaServed: SITE.areaServed,', country));
edit('src/app/page.jsx', (s) => s.split('\n').map((l) => (/^\s*(description:|'Premium electric)/.test(l) ? us(l) : l)).join('\n'));
edit('src/app/product/[slug]/page.jsx', (s) => s.split('\n').map((l) => (/for sale — \$\{fmtPrice/.test(l) ? us(l) : l)).join('\n'));
for (const f of ['src/app/shop/page.jsx', 'src/app/shop/brand/page.jsx', 'src/app/shop/brand/[brand]/page.jsx']) {
  edit(f, (s) => s.split('\n').map((l) => (/description|`Shop \$\{brand\.count\}/.test(l) ? us(l) : l)).join('\n'));
}
edit('src/app/shipping/page.jsx', (s) => s
  .replace("title: 'Electric Bike Shipping — USA, Europe & Worldwide',", "title: 'Electric Bike Shipping in the USA',")
  .replace('delivery information for the United States, Europe and worldwide.`', 'delivery information for riders in the United States.`'));
for (const f of ['src/data/brands.json', 'src/data/categories.json']) {
  edit(f, (s) => s.split('\n').map((l) => (l.includes('"metaDescription"') ? us(l) : l)).join('\n'));
}
if (errs.length) console.log(errs.join('\n'));
