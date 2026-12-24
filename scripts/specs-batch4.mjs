// Batch 4 (products 61-80) specs, plus specs for earlier listings whose real
// model has now been identified. Sources: docs/product-specs-research.md.
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const FILE = path.resolve('src/data/products.json');
const products = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const get = (slug) => {
  const p = products.find((x) => x.slug === slug);
  if (!p) throw new Error(`product not found: ${slug}`);
  return p;
};

const prodigy = {
  weight: '~58 lbs',
  motorPower: 'Brose TF Sprinter mid-drive, 250W nominal, 950W peak, 90 Nm torque',
  battery: '36V 14Ah (504Wh)',
  topSpeed: '28 mph pedal-assist (Class 3)',
  range: '30-50 mi (manufacturer estimate)',
};
const xaber = {
  weight: '187 lbs (85 kg) with battery',
  motorPower: '8kW nominal, 21kW peak',
  battery: '72V 44Ah (~3,170Wh)',
  topSpeed: '60 mph',
  range: '31-44 mi depending on ride mode (up to 62 mi claimed)',
  chargeTime: '6 hours',
  recommendedAge: '18+ (Segway)',
};
const emortal = {
  motorPower: '3,000W mid-drive, 147 Nm torque',
  battery: '48V 23Ah (~1,104Wh)',
  topSpeed: '37 mph',
};
const ee5Seat = '26.1 in (665 mm) standard, adjustable';

const SPECS = {
  'razor-mx650-ages-14plus': {
    recommendedAge: '16+ (Razor manual)',
    maxRiderWeight: '220 lbs',
    weight: '92.7 lbs (retailer-listed)',
    battery: '36V sealed lead-acid',
    topSpeed: '17 mph',
    range: 'up to 40 minutes of continuous riding',
  },
  'rfn-warrior-pro': {
    weight: '~200 lbs (dealer-listed)',
    motorPower: '15kW peak',
    battery: '74V 40Ah (2,960Wh), quick-swap',
    topSpeed: '56 mph',
    range: 'up to 50 mi claimed',
    chargeTime: '2-4 hours',
  },
  'ride1up-lmt-d': {
    weight: '55 lbs (advertised)',
    motorPower: '750W, 90 Nm torque',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '28 mph pedal-assist, 20 mph throttle',
    range: '30-50 mi (manufacturer estimate)',
  },
  'ride1up-portola-folding': {
    weight: '~71 lbs with 15Ah battery',
    motorPower: '750W, 90 Nm torque',
    battery: '48V 10Ah (480Wh) or 15Ah (720Wh)',
    topSpeed: '28 mph pedal-assist, 20 mph throttle',
    range: '25-45 mi (10Ah) or 30-60 mi (15Ah), manufacturer estimate',
    chargeTime: '~5 hours (10Ah) or ~7.5 hours (15Ah)',
  },
  'ride1up-prodigy': prodigy,
  'ride1up-prodigy-st': prodigy,
  'ride1up-revv-1': {
    weight: '93 lbs (full-suspension version)',
    motorPower: 'Bafang 52V geared hub motor, 100 Nm torque',
    battery: '52V 20Ah (1,040Wh)',
    topSpeed: '28 mph pedal-assist (off-road mode is faster)',
    range: '30-60 mi (manufacturer estimate)',
  },
  'ride1up-rift': {
    motorPower: '750W, 95 Nm torque',
    battery: '48V 20Ah (960Wh)',
    topSpeed: '28 mph pedal-assist, 20 mph throttle',
    range: '45-60 mi (manufacturer estimate)',
  },
  'ride1up-turris': {
    weight: '61 lbs',
    motorPower: '750W, 90 Nm torque',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '28 mph pedal-assist, 20 mph throttle',
    range: '30-50 mi (manufacturer estimate)',
  },
  'santa-cruz-bullit-cc-x0-axs': {
    weight: '49.1 lbs (22.3 kg) air shock, 49.9 lbs (22.6 kg) coil',
    motorPower: 'Shimano EP801 mid-drive, 85 Nm torque',
    battery: 'Shimano 630Wh, integrated',
  },
  'santa-cruz-heckler-carbon-cc-x0-axs': {
    weight: '47.4 lbs (21.5 kg)',
    motorPower: 'Shimano EP801 mid-drive, 85 Nm torque',
    battery: '720Wh',
  },
  'santa-cruz-heckler-sl-c-gx-axs': {
    weight: '42.6 lbs (19.3 kg)',
    motorPower: 'Fazua Ride 60 mid-drive, 60 Nm torque',
    battery: '430Wh, integrated',
  },
  'santa-cruz-heckler-sl-cc-x0-axs': {
    weight: '41.9 lbs (19.0 kg)',
    motorPower: 'Fazua Ride 60 mid-drive, 60 Nm torque',
    battery: '430Wh, integrated',
  },
  'scott-patron-eride-900-tuned': {
    weight: '~24 kg (53 lbs)',
    motorPower: 'Bosch Performance Line CX mid-drive',
    battery: 'Bosch PowerTube, 750Wh',
  },
  'segway-muxi-folding': {
    weight: '84 lbs with battery',
    motorPower: '750W nominal, 1,500W peak, 80 Nm torque',
    battery: '48V 15Ah (717Wh)',
    topSpeed: '20 mph (23 mph in Class 3 mode)',
    range: '38-59 mi tested, up to 80 mi claimed',
    chargeTime: '~5.5 hours',
  },
  'segway-myon': {
    weight: '~73-75 lbs',
    motorPower: '500W nominal, 1,500W peak, 85 Nm torque',
    battery: '48V 15Ah (720Wh)',
    topSpeed: '28 mph (Class 3) / 20 mph (Class 1 and 2)',
    range: 'up to 80 mi claimed',
    chargeTime: '~5.5 hours',
  },
  'segway-xaber-300-black-diamond': xaber,
  'segway-xaber-300-shred-velvet': xaber,
  'serial-1-mosh-cty': {
    weight: '48.3 lbs (21.9 kg), size L',
    motorPower: 'Brose S Mag mid-drive, 250W continuous, 90 Nm torque',
    battery: '529Wh, removable',
    topSpeed: '20 mph pedal-assist',
    range: '35-105 mi (manufacturer estimate)',
    chargeTime: '4.7 hours (full), 2.6 hours (75%)',
  },
  // Earlier listings, real model now identified or owner confirmed.
  'emortal-rogue-mx-01': emortal,
  'emortal-rogue-mx-01-fat-tire-off-road': emortal,
  'giant-trance-x-eplus-elite': {
    motorPower: 'Giant SyncDrive Pro2 Mg mid-drive, 85 Nm torque',
    battery: 'Giant EnergyPak, 400Wh (200Wh range extender compatible)',
    range: '21-80 mi (Giant estimate, extreme to ideal conditions)',
  },
  'cannondale-synapse-neo-carbon-2': {
    motorPower: 'Bosch Performance Line Sprint mid-drive, 55 Nm torque',
    battery: 'Bosch Compact PowerTube, 400Wh',
    topSpeed: '28 mph pedal-assist (Class 3)',
  },
  'husqvarna-ee-5-youth-adult-crossover': { ...get('husqvarna-ee-5-kids').specs, seatHeight: ee5Seat },
  'husqvarna-ee-5-kids': { ...get('husqvarna-ee-5-kids').specs, seatHeight: ee5Seat },
  'rad-power-bikes-radexpand-5-folding': {
    weight: '62.5 lbs with battery',
    motorPower: '750W',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '20 mph (Class 2)',
    range: '25-45 mi estimated',
    chargeTime: '6.5 hours',
  },
};

for (const [slug, specs] of Object.entries(SPECS)) get(slug).specs = specs;
fs.writeFileSync(FILE, JSON.stringify(products, null, 2) + '\n');
console.log('with specs:', products.filter((p) => p.specs).length, '| 1-80 without:', products.slice(0, 80).filter((p) => !p.specs).map((p) => p.slug).join(', '));
