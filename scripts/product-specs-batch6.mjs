// One-off (2026-12-24): product specs batch 6 (Sur-Ron Ultra Bee to Trek Rail 9.9 XTR). Sources: docs/product-specs-research.md.
import fs from 'fs';
const F = 'src/data/products.json', P = JSON.parse(fs.readFileSync(F, 'utf8')), errs = [];
const CX85 = 'Bosch Performance Line CX mid-drive, 250W, 85 Nm torque';
const S = {
  'sur-ron-ultra-bee': { weight: '195 lbs (HP model, claimed ready to ride)', motorPower: '21 kW peak (HP model)', battery: '74V 60Ah (4,440Wh)', topSpeed: '59 mph', range: 'up to 71 mi claimed', chargeTime: '~4 hours (2.5 hours for 20-80%)', seatHeight: '35.8 in' },
  'talaria-komodo-new-2026': { weight: '~216 lbs with battery', motorPower: '32 kW peak', battery: '96V 45Ah (~4,320Wh)', topSpeed: '65 mph', range: 'up to 71.5 mi claimed at a steady 28 mph', chargeTime: '~3-4 hours', seatHeight: '35.8 in' },
  'talaria-sting-mx3-xxx': { weight: '139 lbs with battery (MX3)', motorPower: '6 kW peak (MX3)', battery: '60V 38.4Ah (~2,280Wh, MX3)', topSpeed: '20 mph as shipped (limited), ~47 mph unrestricted', range: 'up to 44 mi claimed', seatHeight: '34.2 in' },
  'talaria-sting-r-mx4': { weight: '145 lbs with battery', motorPower: '8 kW peak', battery: '60V 45Ah (2,700Wh)', topSpeed: '20 mph as shipped (limited), ~53 mph unrestricted', range: '53-75 mi claimed, depending on speed', chargeTime: '~3 hours', seatHeight: '33 in' },
  'talaria-sting-r-mx5-pro': { weight: '159-165 lbs (varies by source)', motorPower: '13.4 kW peak', battery: '72V 40Ah (2,880Wh)', topSpeed: '~59 mph', seatHeight: '34.2 in' },
  'tork-base-model-72v-16-8kw': { weight: '150 lbs', motorPower: '16.8 kW peak', battery: '72V 45Ah (3,240Wh)', topSpeed: '65 mph', range: '70 mi at 25 mph, 100 mi at 15 mph claimed', chargeTime: '~3.5 hours (20-90%)' },
  'trek-allantplus-7': { weight: '47.4 lbs (tested)', motorPower: CX85, battery: '500Wh', topSpeed: '20 mph', range: '30-120 mi (tested estimate)', chargeTime: '~5.5 hours' },
  'trek-allantplus-9s': { weight: '~51-52 lbs', motorPower: 'Bosch Performance Line Speed mid-drive, 85 Nm torque', battery: '625Wh', topSpeed: '28 mph (Class 3)' },
  'trek-checkpointplus-sl-5': { weight: '30.45 lbs (size M/L)', motorPower: 'TQ HPR60 mid-drive, 250W continuous, 350W peak, 60 Nm torque', battery: '360Wh' },
  'trek-domaneplus-alr-5': { weight: '31.73 lbs (size ML)', motorPower: 'TQ HPR60 mid-drive, 350W peak, 60 Nm torque', battery: '360Wh' },
  'trek-domaneplus-hp': { weight: '37.7 lbs', motorPower: 'Bosch Performance Line Speed mid-drive, 75-85 Nm torque (varies by year)', battery: '500Wh', topSpeed: '28 mph (Class 3)' },
  'trek-domaneplus-lt-9': { weight: '~29.6-30 lbs', motorPower: 'Fazua Evation mid-drive, 250W, 55 Nm torque', battery: '250Wh, removable' },
  'trek-fxplus-2': { weight: '~40 lbs (tested)', motorPower: 'Hyena rear hub, 250W, 40 Nm torque', battery: '250Wh', topSpeed: '20 mph', range: 'up to 35 mi claimed' },
  'trek-powerfly-fs-7': { weight: '~59 lbs (size M)', motorPower: CX85, battery: '625Wh', topSpeed: '20 mph (Class 1)', suspension: '120mm front, 100mm rear travel' },
  'trek-rail-7': { weight: '~53 lbs (size M)', motorPower: CX85, battery: '625Wh', topSpeed: '20 mph (Class 1)' },
  'trek-rail-9-8-xt': { weight: '52.2 lbs (size M)', motorPower: CX85, battery: '750Wh (625Wh on some versions)', topSpeed: '20 mph (Class 1)', suspension: '160mm front, 150mm rear travel' },
  'trek-rail-9-9-xtr': { weight: '~48.5 lbs', motorPower: CX85, battery: '750Wh (625Wh on some versions)', topSpeed: '20 mph (Class 1)', suspension: '160mm front, 150mm rear travel' },
};
const swap = (s, pairs) => { const p = P.find(x => x.slug === s); let j = JSON.stringify(p); for (const [a, b] of pairs) { const q = x => JSON.stringify(x).slice(1, -1); if (!j.includes(q(a))) errs.push(s + ' :: ' + a); j = j.split(q(a)).join(q(b)); } Object.assign(p, JSON.parse(j)); };
for (const [s, v] of Object.entries(S)) { const p = P.find(x => x.slug === s); if (!p) errs.push(s); else p.specs = v; }
// Copy that the real figures contradict
swap('talaria-komodo-new-2026', [
  ['The Talaria Komodo is the newest addition to the Sting line for 2026, priced at $5,699', "The Talaria Komodo is Talaria's most powerful bike for 2026, with 32 kW of peak power and a 65 mph top speed, priced at $5,699"],
  ["the real decision comes down to whether you want Talaria's newest engineering or its most proven, longest-tested model in the Sting range", "the real decision comes down to power against weight. The Komodo peaks at 32 kW and weighs about 216 pounds, while the MX5 Pro peaks at 13.4 kW, weighs around 160 pounds and is the longer-tested design"],
  ['joining the Sting line as of 2026', 'sitting above the Sting line as of 2026'],
  ['The Komodo is the newest addition for 2026; the MX5 Pro is the established higher-spec Sting model. Ask our team how the two differ in ride feel.', "The Komodo is far more powerful, at 32 kW peak against 13.4 kW, but it's also roughly 55 pounds heavier. The MX5 Pro is easier to throw around on tight trails."],
]);
swap('talaria-sting-r-mx5-pro', [
  ["The choice between the MX5 Pro and the newer Komodo mostly comes down to whether you value Talaria's established, well-documented top-tier model or its freshest 2026 engineering", "The choice between the MX5 Pro and the newer Komodo mostly comes down to weight against power: the MX5 Pro is roughly 55 pounds lighter, while the Komodo has more than twice the peak output"],
  ['The MX5 Pro is the established higher-spec Sting model; the Komodo is the newest 2026 addition. Ask our team which fits your riding style.', 'The MX5 Pro peaks at 13.4 kW and is roughly 55 pounds lighter; the Komodo peaks at 32 kW and has the bigger battery. Ask our team which fits your riding style.'],
]);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n');
console.log('with specs', P.filter(p => p.specs).length, '/', P.length); console.log(P.filter(p => !p.specs).map(p => p.slug).join(' '));
