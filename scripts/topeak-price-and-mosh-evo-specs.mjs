// One-off (2026-12-25), owner-approved: Topeak set $195; Mosh/Cty Evo specs from Serial 1's official MOSH/CTY (Gen 2) page, labelled as such.
import fs from 'fs';
const F = 'src/data/products.json', P = JSON.parse(fs.readFileSync(F, 'utf8')), g = s => P.find(p => p.slug === s);
let p = g('topeak-mtx-trunk-bag-rack'); if (p.price !== 110) throw new Error('price'); p.price = 195; let n = 0;
p.faqs.forEach(f => { f.a = f.a.replace(/\$110(?!\d)/g, () => (n++, '$195')); }); if (n !== 1) throw new Error('faq ' + n);

p = g('serial-1-mosh-cty-evo');
p.specs = { weight: '48.3 lbs (size L)', motorPower: 'Brose S Mag mid-drive, 90 Nm (66 lb-ft) torque', battery: '529Wh, removable', topSpeed: '20 mph pedal-assist', range: '35-105 mi (manufacturer estimate)', chargeTime: '4.7 hours (full), 2.6 hours (75%)', drivetrain: 'Single-speed Gates Carbon belt', brakes: 'TRP hydraulic disc, 203 mm rotors', tires: 'Schwalbe Super Moto-X, 27.5 x 2.8 in', frame: 'Hydroformed aluminum', weightLimit: '280 lbs, including bike and cargo', specSource: 'Serial 1 MOSH/CTY (Gen 2), the bike pictured' };
p.description = 'A moto-styled Serial 1 commuter at $5,500 with a 90 Nm Brose mid-drive, a removable 529Wh battery and a quiet Gates Carbon belt drive.';
p.fullDescription = `The Mosh/Cty Evo is our top Serial 1 Mosh/Cty listing, priced at $5,500. Serial 1 began as Harley-Davidson's electric bike project, and you can see that in the low frame, the wide 2.8-inch tires and the headlight built into the front of the frame.

It's a simple bike to live with. A Gates Carbon belt replaces the chain, so there's no oil on your trousers and very little to maintain. There's only one gear, and the Brose mid-drive makes up for that with 90 Nm of torque, which gets you moving quickly from traffic lights and up most city hills. Assistance runs to 20 mph. Hydraulic disc brakes with 203 mm rotors handle the stopping.

The 529Wh battery sits inside the frame and comes out for charging. Serial 1 estimates 35 to 105 miles per charge, depending on ride mode and terrain, and a full charge takes about 4.7 hours. The bike weighs 48.3 pounds in size large and has a total weight limit of 280 pounds, including the bike.

One thing to know before you order: the figures on this page are Serial 1's published specifications for the MOSH/CTY (Gen 2), which is the bike in our photos. Serial 1 doesn't publish a separate spec sheet under the Evo name, so our team confirms the exact version, color and equipment with you by email before you pay.

At $5,500 it ships free to the United States, Europe or worldwide. Paying with BTC or USDT saves 10%. If you want gears for a hillier commute, compare it with the Trek Allant+ 9S at $5,000.`;
p.faqs[2] = { q: 'How does the Mosh/Cty Evo compare to the Specialized Turbo Vado SL 4.0?', a: 'They suit different riders. The Mosh/Cty Evo is a 48-pound, single-speed belt-drive bike with 90 Nm of torque and wide tires, at $5,500. The Turbo Vado SL 4.0 is a much lighter geared bike with a smaller motor, at $3,500.' };
p.faqs[3] = { q: 'Where do the Mosh/Cty Evo specs come from?', a: "They are Serial 1's published specs for the MOSH/CTY (Gen 2), the bike shown in our photos. Serial 1 doesn't publish a separate sheet under the Evo name, so our team confirms the exact version and equipment by email before you pay." };
p.faqs.push({ q: 'Does the Mosh/Cty Evo have gears?', a: "No. It's a single-speed with a Gates Carbon belt, which keeps it quiet and low maintenance. The 90 Nm Brose motor does the work on starts and hills. If your commute is very hilly, a geared bike may suit you better." });
fs.writeFileSync(F, JSON.stringify(P, null, 2) + '\n'); console.log(P.filter(x => x.specs).length, '/', P.length);
