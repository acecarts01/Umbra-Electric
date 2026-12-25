// One-off (2026-12-25), owner-approved: name the rack in the Topeak set, change the Reserve listing to the real 40|44 GR at $1,799.
import fs from 'fs';
const F = 'src/data/products.json', P = JSON.parse(fs.readFileSync(F, 'utf8')), g = s => P.find(p => p.slug === s);
let p = g('topeak-mtx-trunk-bag-rack');
p.name = 'Topeak Super Tourist DX Rack & MTX Trunk Bag';
p.images = ['topeak-super-tourist-dx-rack-and-mtx-trunk-bag.webp', 'topeak-super-tourist-dx-rack.webp', 'topeak-mtx-trunk-bag-rack.webp'];
p.specs = { includes: 'Super Tourist DX rear rack and MTX TrunkBag DX', bagCapacity: '12.3 liters, expandable', bagWeight: '985 g', maximumLoad: '55 lbs on the rack', rackMaterial: '6061-T6 aluminum', wheelSize: '26 in, 27.5 in and 700c', brakes: 'Disc brake compatible', mounting: 'Frame eyelets, QuickTrack bag rail' };
p.description = 'A Topeak Super Tourist DX rear rack with a matching MTX trunk bag that slides on and off, for commuters who carry a laptop, lunch and groceries.';
p.fullDescription = `This set gives you two Topeak products that are made to work together: the Super Tourist DX rear rack and the MTX TrunkBag DX. The bag slides onto a rail on top of the rack and clicks into place, so you can take it off with one hand when you park and carry it inside.

The rack is made from 6061-T6 aluminum tubing and carries up to 55 pounds. Its side bars sit below the top deck, so you can hang panniers as well and still use the trunk bag. The bag holds 12.3 liters, expands upward when you need more room, and weighs 985 grams. That's enough for a laptop, a change of shoes and a small grocery run.

It suits commuter and hybrid bikes with 26-inch, 27.5-inch or 700c wheels and disc brakes. Your frame needs threaded eyelets near the rear axle and the seat stays. It isn't made for full-suspension bikes, 20-inch folding bikes or 4-inch fat tires. Several of our electric commuter bikes already come with their own rack, so send us your model and our team will confirm the fit by email before you order.

We ship this set to the United States, Europe, and Worldwide. Paying in BTC or USDT takes 10% off, and buying it with any bike takes 5% off that bike. Email is our primary ordering channel, with WhatsApp available as a secondary option.`;
p.faqs[0] = { q: 'What does the Topeak rack and trunk bag set include?', a: 'You get the Topeak Super Tourist DX rear rack and the Topeak MTX TrunkBag DX. The 12.3-liter bag slides onto a rail on the rack and locks in place, and it comes off quickly when you park.' };
p.faqs[4] = { q: 'Will this rack fit my bike frame?', a: "It fits bikes with 26-inch, 27.5-inch or 700c wheels that have threaded eyelets for a rear rack, including bikes with disc brakes. It doesn't suit full-suspension frames, 20-inch folding bikes or 4-inch fat tires. Send us your model and we'll confirm by email." };
p.faqs.push({ q: 'How much weight can the rack carry?', a: 'The Super Tourist DX is rated for up to 55 pounds in total, including the bag and its contents. Keep heavy items low and centered, and check that your bike has its own limit for rear loads.' });

p = g('reserve-27-5-carbon-gravel-wheelset');
p.name = 'Reserve 40|44 GR Carbon Gravel Wheelset'; p.price = 1799; p.images = ['reserve-40-44-gr-carbon-gravel-wheelset.webp'];
p.primaryKeyword = 'carbon gravel wheelset for sale';
p.supportingKeywords = ['Reserve gravel wheels price', 'carbon gravel wheels price', 'gravel bike wheel upgrade', 'Reserve 40|44 GR', 'Reserve 40|44 GR Carbon Gravel Wheelset'];
p.specs = { weight: '~1,454 g with DT Swiss 350 hubs', rim: 'Carbon', wheelSize: '700c', rimDepth: '40 mm front, 44 mm rear', internalWidth: '27.4 mm front, 27 mm rear', tireWidth: '30-50 mm', hubs: 'DT Swiss 350, Centerlock disc', axles: '12x100 mm front, 12x142 mm rear', maximumPressure: '80 psi', warranty: 'Lifetime, with crash replacement' };
p.description = 'The Reserve 40|44 GR is a 700c carbon gravel wheelset weighing about 1,454 grams, with wide rims for 30-50 mm tires and a lifetime warranty.';
p.fullDescription = `The Reserve 40|44 GR is a carbon gravel wheelset built for riders who cover long distances on mixed surfaces. The name comes from the rim depths: 40mm at the front, where a shallower rim is easier to control in side winds, and 44mm at the rear, where extra depth helps speed. The pair weighs about 1,454 grams with DT Swiss 350 hubs, which is a noticeable drop from most stock gravel wheels.

The rims are 27mm wide inside, so they support modern gravel tires properly. Reserve's retailers recommend tires from 30 to 50mm, run tubeless, with a maximum of 80 psi. Lower pressure is usually the better choice on rough ground, because it adds grip and comfort.

Reserve backs these wheels with a lifetime warranty that includes crash replacement, which takes a lot of the worry out of riding carbon on rocky roads.

They fit 700c gravel and all-road bikes with 12x100mm front and 12x142mm rear axles and Centerlock disc rotors. Some electric gravel bikes use a wider rear axle or a hub motor, and these wheels will not fit those, so send us your model first. You'll also need to choose the freehub that matches your drivetrain. Our team confirms the fit by email, our primary ordering channel, with WhatsApp as a secondary option.

At $1,799, the wheelset ships for a flat $248, or free as part of an order over $2,000. There's a 10% discount for paying in BTC or USDT, and any bike in the same order gets 5% off.`;
p.faqs = [
  { q: 'What do the numbers in 40|44 GR mean?', a: 'They are the rim depths in millimeters: 40 at the front and 44 at the rear. GR stands for gravel. The shallower front rim is easier to handle in side winds.' },
  { q: 'What tire sizes fit the Reserve 40|44 GR?', a: 'Tires from 30 to 50mm wide are recommended, on a 700c rim with an internal width of about 27mm. Run them tubeless and stay under 80 psi.' },
  { q: 'Will this wheelset fit my electric gravel bike?', a: "It fits 700c bikes with 12x100mm front and 12x142mm rear axles and Centerlock disc brakes. It doesn't fit bikes with a hub motor or a wider rear axle, so our team confirms your model by email before any order is finalized." },
  { q: 'How much does this wheelset cost, and is there a crypto discount?', a: "It's priced at $1,799 through Umbra Electric. Paying with BTC or USDT takes 10% off the total." },
  { q: 'Do I get a discount buying this with a bike?', a: 'Yes. Buying this wheelset alongside any bike in the same order automatically applies a 5% bundle discount to that bike.' },
  { q: 'Does Umbra Electric ship this wheelset internationally?', a: 'Yes, we ship across the United States, to Europe, and worldwide. On its own it carries a flat $248 shipping charge, and shipping is free when your order goes over $2,000.' },
];
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n'); console.log(P.filter(x => x.specs).length, '/', P.length);
