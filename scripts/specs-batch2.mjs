// Batch 2 (products 21-40) specs, plus corrections to batch 1 made after
// reading the cited pages directly. Sources: docs/product-specs-research.md.
// Not part of the build, run manually (after specs-batch1.mjs).
import fs from 'fs';
import path from 'path';

const FILE = path.resolve('src/data/products.json');
const products = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const BATCH2 = {
  'electric-bike-company-model-r': {
    weight: '57 lbs (25.9 kg)',
    motorPower: '500W nominal, 1,250W peak, 60 Nm torque',
    battery: '48V 11.6Ah (557Wh) standard, larger packs optional',
    topSpeed: '20 mph as shipped, programmable to 28 mph pedal-assist',
    range: '25-100 mi estimated (depends on battery option and assist level)',
    chargeTime: '3.5 hours (standard battery)',
  },
  'electric-bike-company-model-s': {
    weight: '60.6 lbs (27.5 kg)',
    motorPower: '500W nominal, 1,280W peak',
    battery: '48V 10Ah (480Wh) as reviewed, larger packs optional',
    topSpeed: '28 mph pedal-assist (Class 3)',
    range: '20-80 mi estimated (depends on battery option and assist level)',
    chargeTime: '5 hours (as reviewed)',
  },
  'electro-and-co-etm-rtr-pit-bike': {
    weight: '130 lbs',
    motorPower: '8,000W peak',
    battery: '72V 25Ah (~1,800Wh), hot-swappable',
    topSpeed: '55+ mph (dealer-listed)',
    range: 'up to 50 mi claimed',
    chargeTime: '1-4 hours (depends on charger)',
  },
  'gasgas-mc-e-5-ages-4-10': {
    weight: '40.5 kg (89 lbs)',
    motorPower: '2kW rated, 5kW peak, 13.8 Nm torque',
    battery: '48V 21Ah (907Wh)',
    chargeTime: '70 minutes (full), 45 minutes (80%)',
  },
  'giant-fathom-eplus-1-pro': {
    motorPower: 'Giant SyncDrive Pro mid-drive, 80 Nm torque',
    battery: 'Giant EnergyPak Smart, 625Wh',
  },
  'giant-reign-eplus-pro': {
    weight: '24.4 kg (53.8 lbs), size M without pedals',
    motorPower: 'Giant SyncDrive Pro mid-drive, 80 Nm torque',
    battery: 'Giant EnergyPak Smart, 500Wh',
    range: '31-99 mi (Giant estimate, extreme to ideal conditions)',
  },
  'giant-revolt-eplus-pro': {
    motorPower: 'Giant SyncDrive Pro mid-drive (powered by Yamaha)',
    battery: 'Giant EnergyPak Smart Compact, 375Wh',
    range: '21-68 mi (Giant estimate, extreme to ideal conditions)',
  },
  'giant-trance-x-eplus-1-pro': {
    weight: '~24.9 kg (54.9 lbs), size L as tested',
    motorPower: 'Giant SyncDrive Pro mid-drive, 80 Nm torque',
    battery: 'Giant EnergyPak Smart, 625Wh',
    range: '32-111 mi (Giant estimate, extreme to ideal conditions)',
  },
  'happyrun-g300-pro': {
    weight: '136.8 lbs',
    motorPower: '3,000W continuous, 6,500W peak, 120 Nm torque',
    battery: '72V 30Ah (2,160Wh)',
    topSpeed: '50 mph (off-road mode) / 28 mph (city mode)',
    range: '70+ mi claimed',
    chargeTime: '5-6 hours',
  },
  'husqvarna-ee-5-kids': {
    weight: '40.5 kg (89 lbs) dry',
    motorPower: '5kW peak, 13.8 Nm torque',
    battery: '48V, ~907Wh',
    chargeTime: '~70 minutes',
  },
  'juiced-crosscurrent-x': {
    weight: '~65 lbs with battery',
    motorPower: '750W nominal, 1,300W peak',
    battery: '52V 19.2Ah (~1,000Wh)',
    topSpeed: '28 mph (Class 3)',
    range: '65-80+ mi claimed',
  },
  'juiced-hyperscrambler-2': {
    weight: '119 lbs with both batteries (96 lbs without)',
    motorPower: '1,000W continuous, 2,000W peak',
    battery: 'Dual 52V 19.2Ah (~1,000Wh each)',
    topSpeed: '20 mph as shipped, 30+ mph in Race Mode (private property)',
    range: '100+ mi claimed (dual battery)',
  },
  'juiced-ripcurrent-s': {
    weight: '76-80 lbs with battery (varies by frame and test)',
    motorPower: '750W nominal, 1,300W peak, 80 Nm torque',
    battery: '52V 19.2Ah (~998Wh)',
    topSpeed: '28 mph (Class 3)',
    range: '70+ mi claimed',
    chargeTime: '8-10 hours (stock charger)',
  },
};

const BATCH1_CORRECTIONS = {
  'altis-sigma': {
    weight: '185-198 lbs with battery (dealer listings vary)',
    motorPower: '25kW (34 hp) peak',
    battery: '98V 35Ah (~3,400Wh)',
    topSpeed: 'up to 65 mph (MX) / up to 80 mph (Standard)',
    chargeTime: '~2 hours (20-80%)',
  },
  'e-ride-pro-sr': {
    weight: '183 lbs',
    motorPower: '25kW peak',
    battery: '72V 50Ah (3,600Wh)',
    topSpeed: '62 mph (dealer-listed)',
    range: '62 mi @ 25 mph, 100 mi @ 15 mph (dealer claim)',
    chargeTime: '3.5 hours (20-90%)',
  },
  'e-ride-pro-ss-2-0': {
    weight: '155 lbs (dealer-listed)',
    motorPower: '5kW rated, 12kW peak',
    battery: '72V 40Ah (2,880Wh)',
    topSpeed: '60 mph (off-road only)',
    range: '50+ mi @ 25 mph (dealer claim)',
    chargeTime: '2 hours (20-90%)',
  },
};

const get = (slug) => {
  const p = products.find((x) => x.slug === slug);
  if (!p) throw new Error(`product not found: ${slug}`);
  return p;
};
for (const [slug, specs] of Object.entries({ ...BATCH2, ...BATCH1_CORRECTIONS })) get(slug).specs = specs;
get('aventon-sinch-2-folding').specs.chargeTime = '4-5 hours';
// EU assist cut-off, wrong for a US listing.
delete get('cannondale-topstone-neo-carbon-1').specs.topSpeed;
// Specs came from a different, current Synapse Neo -- no "Carbon 2" model was found.
delete get('cannondale-synapse-neo-carbon-2').specs;

fs.writeFileSync(FILE, JSON.stringify(products, null, 2) + '\n');
console.log(`batch 2: ${Object.keys(BATCH2).length} added; products with specs: ${products.filter((p) => p.specs).length}/${products.length}`);
console.log('1-40 without specs:', products.slice(0, 40).filter((p) => !p.specs).map((p) => p.slug).join(', '));
