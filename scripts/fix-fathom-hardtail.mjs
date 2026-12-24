// The Giant Fathom E+ 1 Pro is a hardtail; site copy called it full-suspension.
// One-off content correction, run manually once.
import fs from 'fs';

const swap = (file, pairs) => {
  let t = fs.readFileSync(file, 'utf8');
  for (const [a, b] of pairs) {
    const n = t.split(a).length - 1;
    if (n !== 1) throw new Error(`${file}: expected 1 match, got ${n}: ${a.slice(0, 80)}`);
    t = t.replace(a, () => b);
  }
  JSON.parse(t);
  fs.writeFileSync(file, t);
};

swap('src/data/products.json', [
  ["giving riders a full-suspension entry point into Giant's electric mountain bike range.", "giving riders a hardtail entry point into Giant's electric mountain bike range."],
  ["It's Giant's other entry point into full-suspension eMTB riding, built with real suspension travel and pedal-assist power for trail use rather than as a stripped-down commuter dressed up with knobby tires.", "It's Giant's hardtail entry point into eMTB riding, pairing a front suspension fork and a rigid rear end with pedal-assist power for trail use rather than being a stripped-down commuter dressed up with knobby tires."],
  ["the $300 gap to the Trance X E+ Elite is small enough that geometry preference — the Fathom's more upright trail feel versus the Trance X E+'s slightly more aggressive stance — matters more than price when choosing between them.", "the $200 gap to the Trance X E+ Elite is small enough that suspension — the Fathom's simpler hardtail frame versus the Trance X E+'s added rear suspension for rougher trails — matters more than price when choosing between them."],
  ["another accessible full-suspension option worth cross-shopping.", "an accessible option worth cross-shopping if you decide you want full suspension."],
  ["and Trek Powerfly FS 7 ($4,500), all full suspension electric mountain bike options at the more accessible end of our range.", "and Trek Powerfly FS 7 ($4,500) at the more accessible end of our range. The main difference is suspension: the Fathom is a hardtail, while those two are full-suspension bikes."],
  ["The Giant Fathom E+ 1 Pro is a full-suspension eMTB built for trail riding, giving Giant's electric assist platform to riders who want genuine suspension travel without stepping up to the Trance X E+ or Reign E+ price points.", "The Giant Fathom E+ 1 Pro is a hardtail eMTB for riders on smoother trails, fire roads and mixed terrain who want Giant's electric assist platform with no rear shock to maintain. If your trails are rough, look at the full-suspension Trance X E+ or Reign E+."],
  ["Giant's electric lineup centers on full-suspension mountain bikes — the Trance X E+, Reign E+ and Fathom E+ — and", "Giant's electric lineup centers on mountain bikes — the full-suspension Trance X E+ and Reign E+, plus the hardtail Fathom E+ — and"],
  ["Giant's other accessible-tier full-suspension option, and comparing the two is worth doing before you decide between the Fathom's more trail-oriented geometry and the Trance X E+'s slightly more aggressive lean.", "Giant's accessible-tier hardtail, and comparing the two is worth doing before you decide between the Fathom's simpler frame with no rear shock and the Trance X E+'s full suspension for rougher trails."],
  ["are Giant's two most accessible full suspension electric mountain bike builds in our range, both entry points into their respective platforms. Our team can walk through the differences in geometry and build kit.", "are Giant's two most accessible electric mountain bike builds in our range. The key difference is suspension: the Trance X E+ is full suspension, while the Fathom is a hardtail. Our team can walk through geometry and build kit."],
]);

const pf = 'src/data/products.json';
const products = JSON.parse(fs.readFileSync(pf, 'utf8'));
const fathom = products.find((p) => p.slug === 'giant-fathom-eplus-1-pro');
const i = fathom.supportingKeywords.indexOf('full suspension electric mountain bike');
if (i < 0) throw new Error('keyword not found');
// Semrush pool: "hardtail emtb" | Commercial | vol 320 | KD 8 | unused elsewhere.
fathom.supportingKeywords[i] = 'hardtail emtb';
fs.writeFileSync(pf, JSON.stringify(products, null, 2) + '\n');

swap('src/data/brands.json', [
  ['covers full-suspension eMTBs (Trance X E+, Reign E+, Fathom E+, Defy Advanced E+), the Revolt E+ electric gravel bike', 'covers full-suspension eMTBs (Trance X E+, Reign E+), the hardtail Fathom E+, the Defy Advanced E+ road bike, the Revolt E+ electric gravel bike'],
]);

swap('src/data/posts.json', [
  ['with the Trance X E+ Elite and Fathom E+ 1 Pro delivering genuine full-suspension trail capability at the more accessible end, and', 'with the full-suspension Trance X E+ Elite and the simpler hardtail Fathom E+ 1 Pro covering the more accessible end of the lineup, and'],
  ['with the Trance X E+ Elite and Fathom E+ 1 Pro delivering genuine full-suspension capability at the more accessible end of the budget.', 'with the full-suspension Trance X E+ Elite and the hardtail Fathom E+ 1 Pro covering the more accessible end of the budget.'],
  ['Both are full-suspension builds from established brands with real dealer and warranty support,', 'The Powerfly is a full-suspension build and the Fathom is a simpler hardtail, and both come from established brands with real dealer and warranty support,'],
  ['<td style=\\"padding:.5rem\\">Value-focused full suspension</td><td style=\\"padding:.5rem\\">Full suspension</td>', '<td style=\\"padding:.5rem\\">Smoother trails, simpler upkeep</td><td style=\\"padding:.5rem\\">Hardtail</td>'],
]);
console.log('Fathom copy corrected');
