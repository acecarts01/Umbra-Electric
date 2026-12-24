// Merges real, sourced specs (researched via parallel web-research agents,
// 2026-12-24) into products.json for batch 1 (products 1-20). Two products
// in this batch -- aventon-sinch-jr-kids-folding and cannondale-trail-neo-1-jr
// -- could not be verified as real products by two independent research
// passes (no official listing found anywhere for either "Jr." model), so no
// specs were added for them; see docs/product-specs-research.md for the full
// flag. Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const POSTS_PATH = path.resolve('src/data/products.json');
const products = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));

const SPECS = {
  '79bike-falcon-pro': {
    weight: '~130 lbs (59 kg) assembled',
    motorPower: '10,000W peak',
    battery: '72V 35Ah (~2,520Wh)',
    topSpeed: '~56 mph',
    range: '50-75 mi (retailer listings vary)',
  },
  'altis-sigma': {
    weight: '88 kg (194 lbs) with battery',
    motorPower: '23kW (31 hp) peak, 601 Nm torque',
    battery: '97.2V 35Ah (~3,402Wh)',
    chargeTime: '~2 hours (20-80%)',
  },
  'aventon-aventure-2-fat-tire': {
    weight: '77 lbs with battery',
    motorPower: '750W continuous, 1,130W peak',
    battery: '48V 15Ah (720Wh)',
    topSpeed: '20 mph (Class 2) / 28 mph (Class 3, app-unlockable)',
    range: 'up to 60 mi claimed',
    chargeTime: '5 hours (full charge)',
  },
  'aventon-level-3': {
    weight: '67 lbs',
    motorPower: '500W continuous, 864W peak, 60 Nm torque',
    battery: '36V 20Ah (733Wh)',
    topSpeed: '20 mph (Class 2) / 28 mph (Class 3, app-unlockable)',
    range: 'up to 70 mi claimed',
  },
  'aventon-pace-500-3': {
    weight: '54 lbs with battery',
    motorPower: '500W, 35 Nm torque',
    battery: '48V 12.8Ah (614Wh)',
    topSpeed: '20 mph (throttle) / 28 mph (Class 2/3, app-switchable)',
    range: 'up to 60 mi claimed',
  },
  'aventon-pace-500-3-step-through': {
    weight: '54 lbs with battery',
    motorPower: '500W nominal, 864W peak',
    battery: '48V 12.8Ah (614Wh)',
    topSpeed: '20 mph (Class 2) / 28 mph (Class 3, app-unlockable)',
    range: 'up to 60 mi claimed',
  },
  'aventon-sinch-2-folding': {
    weight: '68 lbs with battery',
    motorPower: '500W nominal, 750W peak',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '20 mph (Class 2)',
    range: 'up to 55 mi PAS claimed',
  },
  'aventon-soltera-2': {
    weight: '46 lbs with battery',
    motorPower: '350W nominal, 540W peak',
    battery: '36V 9.6Ah (~346Wh)',
    topSpeed: '20 mph (Class 2)',
    range: 'up to 46 mi claimed',
    chargeTime: '~4-5 hours (full charge)',
  },
  'bonnell-775-mx': {
    weight: '~75 lbs',
    motorPower: '6,000W peak, 280 Nm torque',
    battery: '1,300Wh',
    topSpeed: '40 mph claimed',
    range: '12-37 mi (wide range, terrain-dependent, manufacturer claim)',
  },
  'cannondale-moterra-neo-3': {
    motorPower: '250W nominal (Bosch Performance Line CX, 85 Nm)',
    battery: 'Bosch PowerTube, 750Wh',
  },
  'cannondale-moterra-neo-carbon-1': {
    motorPower: '250W nominal (Bosch Performance Line CX, 85 Nm)',
    battery: 'Bosch PowerTube, 625Wh',
    range: 'up to 108 km (67 mi) claimed',
  },
  'cannondale-moterra-neo-carbon-2': {
    motorPower: '250W nominal (Bosch Performance Line CX, 85 Nm)',
    battery: 'Bosch PowerTube, 625Wh',
    range: 'up to 108 km (67 mi) claimed',
  },
  'cannondale-synapse-neo-carbon-2': {
    motorPower: '600W (Bosch Performance Line Sprint, 55 Nm)',
    battery: 'Bosch Compact PowerTube, 400Wh (+250Wh range extender optional)',
    topSpeed: 'assist cuts out at 28 mph (US)',
  },
  'cannondale-topstone-neo-carbon-1': {
    weight: '17.8 kg (39.2 lbs)',
    motorPower: '250W nominal, 850W peak in Turbo (Bosch Performance Line CX, up to 85 Nm)',
    battery: 'Bosch PowerTube, 500Wh',
    topSpeed: 'assist cuts out at ~15.5 mph (25 km/h, EU spec)',
    range: '~45-141 km (28-88 mi) claimed, Turbo to Eco',
  },
  'cannondale-topstone-neo-carbon-3': {
    motorPower: '250W nominal (Bosch Performance Line, exact peak not published)',
    battery: 'Bosch PowerTube, 500Wh',
    range: '~78-110 mi (sources vary)',
  },
  'e-ride-pro-sr': {
    weight: '~183 lbs',
    motorPower: '10kW rated, 25kW peak (dealer listings vary: 10-16kW rated)',
    battery: '72V 50Ah (~3,600Wh)',
    topSpeed: '~60-70 mph (dealer listings vary)',
    range: '~62 mi @ 25 mph, 93+ mi @ 15 mph (dealer claim)',
    chargeTime: '~3.5 hours (20-90%)',
  },
  'e-ride-pro-ss-2-0': {
    weight: '~139 lbs',
    motorPower: '5kW rated, 12kW peak',
    battery: '72V 40Ah (~2,880Wh)',
    topSpeed: '60 mph (off-road) / 20 mph (city mode)',
    range: '50+ mi @ 25 mph, 90+ mi @ 15 mph (dealer claim)',
    chargeTime: '~2-3 hours (20-90%)',
  },
  'electric-bike-company-model-c': {
    weight: '56.8 lbs',
    motorPower: '500W nominal, 1,200W peak',
    battery: '48V 11.6Ah (~557Wh)',
    topSpeed: '28 mph (Class 3)',
    range: '25-50 mi estimated (up to 110 mi claimed with optional dual-battery)',
    chargeTime: '7.5 hours',
  },
};

let applied = 0;
let skipped = [];
for (const [slug, specs] of Object.entries(SPECS)) {
  const p = products.find((x) => x.slug === slug);
  if (!p) { console.error('NOT FOUND:', slug); continue; }
  p.specs = specs;
  applied++;
}
for (const slug of ['aventon-sinch-jr-kids-folding', 'cannondale-trail-neo-1-jr']) {
  const p = products.find((x) => x.slug === slug);
  if (p && !p.specs) skipped.push(slug);
}

fs.writeFileSync(POSTS_PATH, JSON.stringify(products, null, 2) + '\n');
console.log(`Batch 1: applied specs to ${applied} products. Skipped (unverifiable product): ${skipped.join(', ')}`);
