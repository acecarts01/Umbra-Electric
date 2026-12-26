// One-off (2026-12-26), owner's price: Serial 1 Rush/Cty $3,800 -> $2,900, plus every comparison that used the old price.
import fs from 'fs';
const rd = f => JSON.parse(fs.readFileSync('src/data/' + f, 'utf8')), wr = (f, d) => fs.writeFileSync('src/data/' + f, JSON.stringify(d, null, 2) + '\n');
const P = rd('products.json'), T = rd('posts.json'), errs = [];
const g = s => P.find(p => p.slug === s) || errs.push('no product ' + s), t = s => T.find(p => p.slug === s) || errs.push('no post ' + s);
const SKIP = new Set(['slug', 'sku', 'images', 'image']);
const mapStr = (o, fn) => { for (const k in o) { if (SKIP.has(k)) continue; if (typeof o[k] === 'string') o[k] = fn(o[k]); else if (o[k] && typeof o[k] === 'object') mapStr(o[k], fn); } };
const rep = (o, ...pairs) => { for (const [a, b] of pairs) { let n = 0; mapStr(o, s => { if (!s.includes(a)) return s; n++; return s.split(a).join(b); }); if (!n) errs.push(o.slug + ' :: ' + a.slice(0, 90)); } };

let p = g('serial-1-rush-cty'); if (p.price !== 3800) errs.push('price ' + p.price); p.price = 2900;
rep(p, ["Serial 1's moto-styled commuter at $3,800 with a 706Wh battery, the top Serial 1 model we carry and often cross-shopped against the Trek Allant+ 9S.", "Serial 1's moto-styled commuter at $2,900, with the largest battery of the Serial 1 bikes we carry at 706Wh and a 90 Nm Brose mid-drive motor."],
  ['The Rush/Cty is the top Serial 1 model we carry at $3,800, above the Rush/Cty Step-Thru ($2,999) and the MOSH/CTY (Gen 2) ($2,499). Its 706Wh battery is the largest of the three, and it shares', "At $2,900, the Rush/Cty is the best value of the three Serial 1 bikes we carry if range matters to you. Its 706Wh battery is about a third larger than the 529Wh pack in the Rush/Cty Step-Thru ($2,999) and the MOSH/CTY (Gen 2) ($2,499). It shares"],
  ['undercuts the Allant+ 9S by $1,200', 'undercuts the Allant+ 9S by $2,100'], ['At $3,800, it\'s above', "At $2,900, it's above"], ["the Rush/Cty's $3,800 price", "the Rush/Cty's $2,900 price"], ['The Rush/Cty is $3,800 and the Allant+ 9S is $5,000.', 'The Rush/Cty is $2,900 and the Allant+ 9S is $5,000.']);
p = g('serial-1-rush-cty-step-thru');
rep(p, ['The Rush/Cty Step-Thru is $2,999, which is $801 less than the standard Rush/Cty at $3,800. The step-through carries a 529Wh battery and the standard bike carries 706Wh, so the choice comes down to an easier-mount frame and a lower price, or more battery.', 'The Rush/Cty Step-Thru is $2,999, $99 more than the standard Rush/Cty at $2,900. The standard bike also carries a larger battery, 706Wh against 529Wh, so choose the Step-Thru for its low frame, which is much easier to get on and off with a bag, a skirt or a stiff hip.'],
  ["It's $2,999, against $3,800 for the standard Rush/Cty.", "It's $2,999, against $2,900 for the standard Rush/Cty."]);
rep(g('serial-1-mosh-cty'), ['The Rush/Cty Step-Thru is $2,999 and the Rush/Cty is $3,800, and both suit', 'The Rush/Cty is $2,900 and the Rush/Cty Step-Thru is $2,999, and both suit']);
rep(g('electric-bike-company-model-s'), ["At a similar price point, it's worth comparing against the Serial 1 Rush/Cty ($3,800)", "It's worth comparing against the Serial 1 Rush/Cty ($2,900)"]);
rep(g('specialized-turbo-como-sl-5-0'), ['the Serial 1 Rush/Cty ($3,800) sit at the high end of what we carry in electric commuter bikes', 'the Serial 1 Rush/Cty ($2,900) sit above the middle of our electric commuter range'], ['the Serial 1 costs $700 less', 'the Serial 1 costs $1,600 less'], ['the Serial 1 Rush/Cty sit at the high end of what we carry in electric commuter bikes', 'the Serial 1 Rush/Cty sit above the middle of our electric commuter range, at $4,500 and $2,900']);
rep(g('specialized-turbo-vado-sl-5-0'), ['the Serial 1 Rush/Cty ($3,800) are premium electric bike brands in a similar price bracket — the', 'the Serial 1 Rush/Cty ($2,900) come from premium electric bike brands, with $1,600 between them — the'], ['the Serial 1 Rush/Cty are premium electric bike brands in a similar price bracket — the', 'the Serial 1 Rush/Cty come from premium electric bike brands, at $4,500 and $2,900 — the']);
rep(g('trek-allantplus-9s'), ['the Serial 1 Rush/Cty at $3,800', 'the Serial 1 Rush/Cty at $2,900'], ['the Allant+ 9S runs $1,200 higher', 'the Allant+ 9S runs $2,100 higher'], ['the Serial 1 Rush/Cty is $3,800', 'the Serial 1 Rush/Cty is $2,900']);

p = t('serial-1-vs-trek-allant');
p.description = 'Serial 1 vs Trek Allant+: two premium commuter ebikes, with the Rush/Cty at $2,900 and the Allant+ 7 at $3,500. Here is how to choose.';
rep(p, ["Trek's Allant+ 7 both landing around $3,500 to $3,800", "Trek's Allant+ 7 landing at $2,900 and $3,500"]);
p.body = p.body.replace(/2026-11-29 2026-12-04 &middot; Updated 2026-11-29middot; Updated 2026-11-29 &middot;/, '2026-11-29 &middot; Updated 2026-12-26 &middot;');

if (/2026-11-29middot/.test(p.body)) errs.push('byline');
const all = JSON.stringify([P, T]); for (const re of [/Rush\/Cty[^.]{0,60}\$3,800/g, /\$801/g, /\$3,500(-| to )\$3,800/g]) for (const m of all.matchAll(re)) errs.push('LEFT ' + all.slice(m.index - 60, m.index + 90));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
wr('products.json', P); wr('posts.json', T); console.log('ok', p.description.length, p.body.match(/<p class="muted"[^>]*>[^<]*/)[0].slice(-70));
