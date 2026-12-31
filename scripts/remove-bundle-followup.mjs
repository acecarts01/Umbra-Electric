import fs from 'node:fs';
import { execSync } from 'node:child_process';
const edit = (f, from, to) => { const s = fs.readFileSync(f, 'utf8'); const b = s.replace(from, to); if (b === s) console.log('NO MATCH', f); fs.writeFileSync(f, b); };
edit('src/data/categories.json', ' Buy any accessory alongside a bike in the same order and every bike in your cart gets 5% off automatically.', ' Order accessories on their own or with a bike, and our team confirms stock, sizing and compatibility by email before you pay.');
edit('src/app/globals.css', /(\.pd\{grid-template-columns:1fr\} \.split\{grid-template-columns:1fr\})/, '$1\n  .section:has(.pd){padding-top:1rem}');
// Restore length where promo sentences were swapped for shorter ones.
const before = JSON.parse(execSync('git show HEAD:src/data/products.json', { maxBuffer: 1e8 }));
const F = 'src/data/products.json';
const P = JSON.parse(fs.readFileSync(F, 'utf8'));
const w = (t) => t.split(/\s+/).length;
let n = 0;
P.forEach((p, i) => {
  if (w(p.fullDescription) < w(before[i].fullDescription) - 8) {
    p.fullDescription += ` To order the ${p.name}, email us your details and we will confirm stock, delivery timing and the final total before you pay.`;
    n++;
  }
});
console.log('lengthened', n);
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n');
