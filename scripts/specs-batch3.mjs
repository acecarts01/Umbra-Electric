// Batch 3 (products 41-60) specs, plus Razor's official age and rider-weight
// limits on all four MX models. Sources: docs/product-specs-research.md.
// Not part of the build, run manually.
import fs from 'fs';
import path from 'path';

const FILE = path.resolve('src/data/products.json');
const products = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const lectricXp3 = {
  weight: '64 lbs with battery',
  motorPower: '500W nominal, 1,000W peak, 55 Nm torque',
  battery: '48V 10.4Ah (499Wh) standard, 672Wh long-range option',
  topSpeed: '20 mph as shipped, up to 28 mph pedal-assist',
  range: 'up to 45 mi claimed (standard battery)',
  chargeTime: '4-6 hours (standard battery)',
};
const radCity = {
  weight: '~64.5 lbs with battery',
  motorPower: '750W, 58 Nm torque',
  battery: '48V 14Ah (672Wh)',
  topSpeed: '20 mph (Class 2)',
  range: '30-55 mi estimated',
  chargeTime: '6 hours',
};
const razor24V = {
  recommendedAge: '13+ at full speed, 8+ only in the 10 mph low-speed setting (Razor manual)',
  maxRiderWeight: '140 lbs',
  motorPower: '24V, 250W',
  battery: '24V (two 12V 7Ah sealed lead-acid)',
  topSpeed: '14 mph (10 mph in the low-speed setting)',
  range: 'up to 30 minutes of continuous riding',
  chargeTime: 'up to 12 hours',
};

const SPECS = {
  'juiced-ripcurrent-s-fat-tire': products.find((p) => p.slug === 'juiced-ripcurrent-s').specs,
  'kayo-ec2i': { weight: '238 lbs (dealer-listed)' },
  'ktm-freeride-e-sm-supermoto': {
    weight: '108 kg (238 lbs)',
    motorPower: '16kW (22 hp) peak',
  },
  'ktm-freeride-e-xc': {
    weight: '111 kg (245 lbs) dry',
    motorPower: '18kW (24.5 hp) peak, 42 Nm torque',
    battery: 'KTM PowerPack, 3.9kWh, swappable',
    chargeTime: '110 minutes (full), ~75 minutes (80%)',
  },
  'ktm-sx-e-5-ages-4-10': {
    motorPower: '2kW rated, 5kW peak, 13.8 Nm torque',
    battery: '48V 21Ah (~907Wh)',
    chargeTime: '70 minutes (full), 45 minutes (80%)',
  },
  'lectric-one': {
    weight: '55-63 lbs with battery (55 lbs claimed, 61-63 lbs in reviews)',
    motorPower: '750W nominal, 1,310W peak, 85 Nm torque',
    battery: '48V 10.4Ah (499Wh) standard, 672Wh long-range option',
    topSpeed: '20 mph as shipped, up to 28 mph pedal-assist',
    range: 'up to 45 mi claimed (standard battery)',
    chargeTime: '5-7 hours',
  },
  'lectric-xp-3-0': lectricXp3,
  'lectric-xp-3-0-fat-tire': lectricXp3,
  'lectric-xp-lite-2-0': {
    weight: '49 lbs with battery',
    motorPower: '300W nominal, 819W peak, 28 Nm torque',
    battery: '48V 7.8Ah (~375Wh) standard, 672Wh long-range option',
    topSpeed: '20 mph',
    range: 'up to 45 mi claimed (standard battery)',
  },
  'pivot-shuttle-lt-team-xtr': {
    weight: '22.5 kg (49.8 lbs) claimed, size M',
    motorPower: 'Shimano EP8 mid-drive, 85 Nm torque, 500W peak',
    battery: '756Wh, removable',
  },
  'pivot-shuttle-sl-pro-xt-xtr': {
    motorPower: 'Fazua Ride 60 mid-drive, 60 Nm torque',
    battery: '430Wh, integrated',
  },
  'rad-power-bikes-radcity-5-plus': radCity,
  'rad-power-bikes-radcity-5-plus-step-thru': radCity,
  'rad-power-bikes-radrover-6-plus': {
    weight: '74.2 lbs with battery',
    motorPower: '750W, 68 Nm torque',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '20 mph (Class 2)',
    range: '25-45 mi estimated',
    chargeTime: '6 hours',
  },
  'rad-power-bikes-radrunner-3-plus': {
    weight: '75 lbs with battery',
    motorPower: '750W',
    battery: '48V 14Ah (672Wh)',
    topSpeed: '20 mph (Class 2)',
    range: '25-45 mi estimated',
  },
  'razor-mx350-ages-7plus': razor24V,
  'razor-mx400-ages-12plus': razor24V,
  'razor-mx500-ages-13plus': {
    recommendedAge: '14+ (Razor manual)',
    maxRiderWeight: '175 lbs',
    motorPower: '36V, 500W',
    battery: '36V (three 12V 12Ah sealed lead-acid)',
    topSpeed: '15 mph',
    range: 'up to 40 minutes of continuous riding',
    chargeTime: 'up to 12 hours',
  },
};

for (const [slug, specs] of Object.entries(SPECS)) {
  const p = products.find((x) => x.slug === slug);
  if (!p || !specs) throw new Error(`missing: ${slug}`);
  p.specs = specs;
}
const mx650 = products.find((p) => /^razor-mx650/.test(p.slug));
mx650.specs = { recommendedAge: '16+ (Razor manual)', maxRiderWeight: '220 lbs' };

fs.writeFileSync(FILE, JSON.stringify(products, null, 2) + '\n');
console.log('added', Object.keys(SPECS).length, '+', mx650.slug);
console.log('41-60 without specs:', products.slice(40, 60).filter((p) => !p.specs).map((p) => p.slug).join(', '));
