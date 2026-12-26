# Product specs research log — 2026-12-24

Tracks the real, sourced technical specs added to each product's `specs` field in `src/data/products.json`
(rendered in the Specifications table on `/product/[slug]/`). Every value here was found on the
manufacturer's own site (or a named retailer spec page when no manufacturer page existed) — never
estimated or guessed. A field left out of a product's `specs` object means no real published value could
be found for it; it is omitted rather than filled with an invented number, per the project's
"never fabricate" rule (see CLAUDE.md).

Spec keys used:
- **Vehicles** (dirt bikes, eMTBs, commuters, fat-tire, folding, road/gravel, kids bikes): `weight`,
  `motorPower`, `battery`, `topSpeed`, `range`, `chargeTime`
- **Gear/accessories**: varies by item type (helmet → `weight` + `certification`; charger → `output`;
  lock → `material` + `securityRating`; etc.) — see each product's entry below for the keys used.

Never publish this file — `docs/` only, never `public/` or the deploy output.

---

## Batch 1 (products 1-20) — done 2026-12-24

18/20 products got real, sourced specs applied (`scripts/specs-batch1.mjs`). Source URLs and per-field
notes are in that script's research agents' reports (not reproduced here in full — see git history / this
session if needed); summary of what's solid vs. hedged:

- **Solid, single-source-confirmed:** Aventon Aventure.2, Level 3, Pace 500.3 (+ step-through), Soltera.2 —
  all cross-confirmed by 2+ independent reviewer/retailer pages explicitly quoting Aventon's own spec sheet
  (direct fetch of aventon.com was rate-limited every attempt, HTTP 429). Electric Bike Company Model C —
  full spec sheet from electricbikereview.com (manufacturer's own site 404'd).
- **Hedged/conflicting, reported honestly with the range or caveat inline:** 79Bike Falcon Pro (no official
  site found at all; range conflicts 50-75mi across retailers), E Ride Pro SR + SS 2.0 (no single
  manufacturer site; motor wattage and top speed conflict across US dealer listings), Cannondale Topstone
  Neo Carbon 3 (range conflicts).
- **Partial (some fields genuinely not published anywhere found):** Altis Sigma (no topSpeed/range found,
  despite an identified official page — altispowersports.com also rate-limited on direct fetch), Bonnell
  775 MX (chargeTime not published), Cannondale Moterra Neo 3/Carbon 1/Carbon 2 (weight/topSpeed/chargeTime
  not published on Cannondale's own pages for these SKUs).

### Catalog-accuracy flags (not a specs problem — a product-identity problem)

Four products in this batch could not be matched to a current listing under that exact name (one research
pass each):

- **`aventon-sinch-jr-kids-folding`** ("Aventon Sinch Jr.") — no kids'/youth model by this name exists
  anywhere in Aventon's lineup (adult Sinch/Sinch.2/Sinch 2.5 only). **No specs added.**
- **`cannondale-trail-neo-1-jr`** ("Cannondale Trail Neo 1 Jr.") — Cannondale's Trail Neo line (1-4, S2) is
  all full-size adult e-MTB; no junior/kids variant exists under this name. **No specs added.**
- **`cannondale-synapse-neo-carbon-2`** — Cannondale's road e-bike line is just "Synapse Neo" (frame
  material "Synapse Neo Carbon"; "Series 2" denotes carbon layup, not a build-tier number); no model
  literally named "Synapse Neo Carbon 2" was found. Applied the Synapse Neo's actual published e-system
  specs (Bosch Performance Line Sprint, 400Wh) since those likely describe the real product regardless of
  the tier-name mismatch, but **the product name/tier itself needs verification**, not just the specs.
- **`cannondale-topstone-neo-carbon-1`** — Cannondale's current live site has no page under this exact name
  (current lineup: Carbon Lefty 3/4/5, SL 1, etc., not a plain "Carbon 1"). Applied specs from BikeRadar's
  review of a "Topstone Neo Carbon 1 Lefty," whose Bosch CX/500Wh e-system matches the current Carbon Lefty
  3 confirmed live — likely the right e-system, but **the product name/tier itself needs verification**.

**Recommendation:** before the next catalog content pass, re-verify these 4 product names against
Cannondale's/Aventon's actual current (or correctly-dated past) model lineups. They may be real
discontinued/regional SKUs, mislabeled catalog entries, or need renaming/removal.

---

### Batch 1 corrections (made during batch 2)

Batch 1 was mostly built from search summaries, not direct page reads. Reading the cited pages changed:

- **E Ride Pro SS 2.0**: weight 139 lbs -> 155 lbs (chargedcycleworks.com listing).
- **E Ride Pro SR**: top speed now 62 mph as listed; unsupported "10kW rated" removed.
- **Altis Sigma**: 25kW peak, 98V 35Ah, top speed added (altispowersports.com, 2027 US version). Weight is
  185-198 lbs across dealers.
- **Cannondale Synapse Neo Carbon 2**: specs REMOVED. They came from a different, current Synapse Neo.
- **Cannondale Topstone Neo Carbon 1**: EU-only assist cut-off removed.
- **Aventon Sinch.2**: charge time 4-5 h added (Electrek).
- Confirmed directly: Aventon Level 3, Bonnell 775 MX. Soltera.2 figures match Aventon's page, which now
  shows the Soltera 2.5. Still secondary-source only: Aventure.2, Pace 500.3 (both), Sinch.2 (Aventon's
  pages now show newer models), 79Bike Falcon Pro.

---

## Batch 2 (products 21-40) - done 2026-12-24

13/20 got specs (`scripts/specs-batch2.mjs`).

| Product | Source | Read directly? |
|---|---|---|
| EBC Model R, Model S | electricbikereview.com spec tables | Yes (28 mph programmable figure: search summary) |
| Electro & Co ETM RTR | electroandcompany.com/etm (8kW version); speed from chargedcycleworks.com | Yes |
| GASGAS MC-E 5 | gasgas.com 2025 page | Yes |
| Giant Fathom E+ 1 Pro | bike-magazin.de (2021 model) | Yes |
| Giant Reign E+ Pro | giant-bicycles.com Reign E+ 1 Pro 2020 (same $6,000 price); torque/weight Flow MTB | Giant yes, Flow no |
| Giant Revolt E+ Pro | giant-bicycles.com 2020 page | Yes |
| Giant Trance X E+ 1 Pro | giant-bicycles.com Trance X E+ Pro 29 1 (2021); weight ebike-mtb.com | Giant yes, weight no |
| HappyRun G300 Pro | happyrunsports.com; 3,000W continuous from Electrek | HappyRun yes, Electrek no |
| Husqvarna EE 5 Kids | 1000ps.com; charge time/peak power from search summary | Partly |
| Juiced CrossCurrent X | T3, Ride Review and others | No (search summaries) |
| Juiced HyperScrambler 2 | cleantechnica.com | Yes (battery: search summary) |
| Juiced RipCurrent S | electricbikereview.com, cleantechnica.com | Yes (10 h charge: search summary) |

### No specs added - no matching real model found

- **emortal-rogue-mx-01**, **emortal-rogue-mx-01-fat-tire-off-road**: WRONG, see the correction under Batch 4.
- **giant-defy-advanced-eplus-0**: closest is the Defy Advanced E+ Elite 0, listed by Giant US at
  $9,900-12,000 against $5,500 here.
- **giant-talon-eplus-29-jr**: Giant's junior Talon E+ comes in 24 and 26 only.
- **giant-trance-x-eplus-elite**: Giant's Elite is the carbon Trance X Advanced E+ Elite; no alloy match.
- **happyrun-suv-e-bike**: not a model name; HappyRun sells several bikes it could be.
- **husqvarna-ee-5-youth-adult-crossover**: the EE 5 is one small kids bike. No teen/adult version found,
  yet the page sells it for teens and smaller adults.

### Wrong claim in existing copy

The **Fathom E+ 1 Pro is a hardtail** (bike-magazin.de; Giant describes the Fathom E+ line the same way).
Its page, several other Giant pages and two posts (best-electric-mountain-bikes-under-8000,
electric-mountain-bike-for-beginners) call it full-suspension.

Fixed 2026-12-24 (`scripts/fix-fathom-hardtail.mjs`): product pages, Giant brand intro, both posts, and one
Fathom keyword ("full suspension electric mountain bike" -> "hardtail emtb", Commercial, vol 320, KD 8).

---

## Batch 3 (products 41-60) - done 2026-12-24

18/20 got specs (`scripts/specs-batch3.mjs`).

| Product | Source | Read directly? |
|---|---|---|
| Juiced RipCurrent S (Fat Tire) | Same bike as batch 2 entry | Yes |
| Kayo eC2i | Dealer listings, weight only. Power/battery figures found were for the eC2, so left out | No |
| KTM Freeride E-SM | ultimatespecs.com 2016-17 | No (site blocked) |
| KTM Freeride E-XC | bikez.com 2023; 80% charge time from search summary | Yes |
| KTM SX-E 5 | ktm.com 2027 US spec page | Yes |
| Lectric ONE, XP 3.0 (x2), XP Lite 2.0 | electricbikereview.com, lectricebikes.com; charge times and some ranges from search summaries | Mostly |
| Pivot Shuttle LT Team XTR | mbr.co.uk; weight from search summary (Bikerumor) | Mostly |
| Pivot Shuttle SL Pro XT/XTR | bikeradar.com, range-wide figures. No Shuttle SL build with this exact name found | Yes |
| RadCity 5 Plus (x2), RadRover 6 Plus | electricbikereview.com | Yes |
| RadRunner 3 Plus | electrek.co; weight from search summary | Mostly |
| Razor MX350, MX400 | Razor manual PDF; motor/battery from search summary of manuals | Mostly |
| Razor MX500 | manualsdir.com copy of the Razor manual (age, weight limit); rest from search summaries | Partly |

No specs: **ktm-freeride-e-xc-junior** (no such KTM model found) and **rad-power-bikes-radexpand-5-folding**
(held back, see below).

### Safety: Rad Power batteries

CPSC warning, 24 Nov 2025: stop using battery models RP-1304, RAD-S1304Y and HL-RP-S1304 (31 fires). "Do not
sell or give away these hazardous batteries." The **RadExpand 5** is on the list. RadRover 6 Plus, RadCity 5
Plus and RadRunner 3 Plus are not. The RadRover spare battery (gear) is an unnamed third-party pack listed
for "the RadRover line"; older RadRovers are on the CPSC list.
https://www.cpsc.gov/Warnings/2026/CPSC-Warns-Consumers-to-Immediately-Stop-Using-Batteries-for-E-Bikes-from-Rad-Power-Bikes-Due-to-Fire-Hazard-Risk-of-Serious-Injury-or-Death

### Safety: Razor age ratings

| Model | Our listing | Razor manual |
|---|---|---|
| MX350 | 7+ | 13+ (8+ only in low-speed setting) |
| MX400 | 12+ | 13+ (8+ only in low-speed setting) |
| MX500 | 13+ | 14+ |
| MX650 | 14+ | 16+ |

Razor's age and rider-weight limits were added to all four spec tables. Product names, URLs, copy and three
posts (electric-dirt-bikes-for-kids-guide, best-kids-electric-dirt-bikes-under-2000,
kids-electric-dirt-bike-buying-guide-by-age) still use the lower ages.

---

## Batch 4 (products 61-80) and listing identification - done 2026-12-24

19/20 got specs (`scripts/specs-batch4.mjs`).

| Product | Source | Read directly? |
|---|---|---|
| Razor MX650 | Razor manual (age, limit); weight, speed, battery from search summary | Partly |
| RFN Warrior Pro | howlingmoto.com, chargedcycleworks.com (SX-E15) | Yes |
| Ride1Up LMT'D, Portola, Prodigy (x2), Revv 1, Rift, Turris | ride1up.com, electricbikereview.com (current V2 / 02 / FS versions) | Yes |
| Santa Cruz Bullit, Heckler SL (x2) | santacruzbicycles.com MY24 pages | Yes |
| Santa Cruz Heckler | santacruzbicycles.com via search summary | No |
| Scott Patron eRIDE 900 Tuned | bike-magazin.de | Yes |
| Segway Muxi, Myon | electricbikereview.com | Yes |
| Segway Xaber 300 (x2) | segway.com; mode-by-mode range from search summary | Mostly |
| Serial 1 Mosh/Cty | Serial 1 support page and Locally via search summary | No |
| RadExpand 5 | electricbikereview.com. Owner confirmed with supplier and chose to keep selling; CPSC warning above still stands | Yes |

### Correction: EMORTAL is a real brand

Batch 2 wrongly said no EMORTAL brand or model exists. It does: emortalbikes.com sells the Rogue MX-01
(3,000W mid-drive, 48V 23Ah, 37 mph) at $959, list $1,499, against $2,999 here. No separate "Fat Tire
Off-Road" version was found, and our two listings use the same photo.

### Listings now matched to a real model (`scripts/fix-razor-ages-and-model-names.mjs`)

| Slug | Now named | Evidence |
|---|---|---|
| giant-trance-x-eplus-elite | Giant Trance X Advanced E+ Elite 3 | Main photo is the Helios Orange Elite 3 (giant-bicycles.com/ca, 2024). Photos 2-4 are other Elite trims |
| cannondale-synapse-neo-carbon-2 | Cannondale Synapse Neo Allroad 2 | Photo matches the grey C67134U; cannondale.com. Retails at $6,049 at REI |
| husqvarna-ee-5-youth-adult-crossover | Husqvarna EE 5 (Youth Motocross) | Photos 2-4 are the EE 5, photo 1 is a smaller EE model. Same bike as husqvarna-ee-5-kids ($3,199) |

### Unmatched at the time (all resolved in batch 5, see below)

| Slug | What the photos show | Closest real model |
|---|---|---|
| ktm-freeride-e-xc-junior ($4,500, kids) | The full-size adult Freeride E-XC (245 lbs) | KTM's kids range is SX-E 2, 3 and 5 |
| giant-talon-eplus-29-jr ($1,299, kids) | Four different non-electric Giant Talon bikes | Giant Talon E+ Jr 24 or 26 (2023) |
| cannondale-trail-neo-1-jr ($1,599, kids) | The adult Trail Neo 1 | Trail Neo 1, about GBP 4,300; not sold in the US at launch |
| aventon-sinch-jr-kids-folding ($799, kids) | Adult Aventon Sinch models and one Orbea | Aventon Sinch.2, already listed |
| giant-defy-advanced-eplus-0 ($5,500) | Defy Advanced E+ Elite | Elite 1 $9,900 or Elite 0 $12,000 (giant-bicycles.com/us) |
| happyrun-suv-e-bike ($3,299) | Four different bikes, one branded Likebike | HappyRun G60 / G60 Pro, about $1,100-1,800 |
| scott-ransom-eride-900-tuned ($9,500) | Not checked | Scott's Ransom eRIDE is 910 / 920; "900 Tuned" exists on the Patron and the Voltage |

**segway-muxi-folding**: the Muxi is real but does not fold (it is a compact cargo bike), yet it is named and
categorised as folding.

---

## Batch 5 (products 81-100) + listing and category corrections

### Listings matched to a real model (`scripts/fix-listings-and-categories.mjs`; URLs unchanged)

| Slug | Now | Price and basis | Photo source |
|---|---|---|---|
| ktm-freeride-e-xc-junior | KTM SX-E 2 | $2,249, US MSRP, ktm.com 2027 page | ktm.com |
| aventon-sinch-jr-kids-folding | Aventon Sinch 2.5 (folding) | $1,799, aventon.com | aventon.com |
| cannondale-trail-neo-1-jr | Cannondale Trail Neo 1 (eMTB) | $5,245, **dealer listing**; no official US price found ($5,190-5,245 seen) | existing photos already showed this bike |
| giant-talon-eplus-29-jr | Giant Talon E+ (eMTB) | $2,950, US MSRP, giant-bicycles.com/us | giant-bicycles.com |
| scott-ransom-eride-900-tuned | Scott Voltage eRIDE 900 Tuned | $10,999, **US dealers** ($10,999.99) | bicyclesuperstore.com.au (Scott press images) |
| giant-defy-advanced-eplus-0 | Giant Defy Advanced E+ Elite 1 | $9,900, giant-bicycles.com/us | giant-bicycles.com |
| happyrun-suv-e-bike | HappyRun G60 Pro (fat tire) | $1,099 sale price ($1,899 list), happyrunsports.com | happyrunsports.com |

Also: Segway Muxi (dropped "Folding"; it does not fold) moved to commuter.
KTM does not publish rider size limits for the SX-E 2 that we could confirm; the copy cites its Husqvarna EE 2 twin (90-130 cm, 35 kg) and says so.

### Other products moved

husqvarna-ee-5-youth-adult-crossover (adult -> kids dirt), trek-domaneplus-hp and trek-domaneplus-lt-9 (commuter -> road),
emortal-rogue-mx-01-fat-tire-off-road (fat tire -> adult dirt), juiced-ripcurrent-s, juiced-hyperscrambler-2 and ride1up-revv-1 (commuter -> fat tire).

### Photos fixed

- ssr-sr-e8-pro showed an RFN-branded bike; replaced with the real SR-E8 Pro. Its photo 4 was badged "SR-e15 PRO" and is now the SR-E15 Pro's photo.
- serial-1-rush-cty: removed a blurred fragment.

### Specs (`scripts/product-specs-batch5.mjs`)

Read directly on the manufacturer or tester page unless marked (s) = search summary only.

- Vado SL 4.0 / 5.0: specialized.com (weights 15.5 / 14.9 kg, size M), charge time electricbikereview.com
- Como SL 4.0 (s) / 5.0: 20.1 kg claimed (s); electricbikereview.com measured 47.2 lb
- Creo SL Comp Carbon: specialized.com, weight electricbikereview.com (s). Expert EVO: weight not confirmed, left out
- Kenevo Expert: 2023 page (s). Kenevo SL Expert: theloamwolf.com weight
- Levo SL Comp / Expert Carbon: specialized.com (size S4)
- Serial 1 Rush/Cty (s) and Step-Thru (s)
- SSR SR-E8 Pro / SR-E15 Pro: ssrmotorsports.com, dealer listings
- Stark Varg EX and MX 1.2: starkfuture.com
- Sur-Ron Light Bee X: surron.ca, **2026 72V model**. Our photo looks like the older 60V generation
- Sur-Ron Storm Bee: sur-ron.co.uk (page lists 209 / 279 lb; read as without / with battery)

### Left without specs (needs an owner decision)

- **specialized-riprock-comp-e-ages-8-12**: Specialized makes no electric Riprock. The photo is the pedal-powered Riprock, yet it is sold here as an e-bike at $1,199.
- **serial-1-mosh-cty-evo**: no evidence that an "Evo" trim exists. The photo shows the standard MOSH/CTY.
- serial-1-rush-cty and its Step-Thru appear to show the same step-through frame.

---

## Owner-approved clean-up, 2026-12-24 (`scripts/merge-duplicates-and-reprice.mjs`)

- Removed: specialized-riprock-comp-e-ages-8-12 (no electric Riprock exists).
- Merged, old URL redirects to the keeper (`src/data/redirects.json`, read by next.config): emortal-rogue-mx-01-fat-tire-off-road, juiced-ripcurrent-s-fat-tire, lectric-xp-3-0-fat-tire, husqvarna-ee-5-youth-adult-crossover.
- serial-1-mosh-cty-evo: owner confirmed the $5,500 price. No published specs found for an "Evo", so none are shown.

| Listing | Old | New | Basis |
|---|---|---|---|
| KTM SX-E 5 | $3,199 | $5,799 | US MSRP, ktm.com 2027 page (+$425 freight) |
| Husqvarna EE 5 Kids | $3,199 / $3,999 | $5,849 | motorcycle.com 2027 spec page |
| HappyRun G300 Pro | $3,999 | $1,899 | happyrunsports.com, Camo color; Black and Orange are $1,799 (seen 2026-12-24) |
| EMORTAL Rogue MX-01 | $2,999 | $959 | emortalbikes.com sale price, list $1,499 (seen 2026-12-24) |

GASGAS MC-E 5 is still $3,199 here. US list price is $5,449 (cyclenews.com, dealer listings). Owner decision pending.

---

## Batch 6 (products 101-120, `scripts/product-specs-batch6.mjs`)

Read on the page unless marked (s) = search summary only.

- Sur-Ron Ultra Bee: cyclenews.com HP review, sur-ron.co.uk. Figures are for the **HP model**
- Talaria Komodo: electrek.co, notebookcheck.net, freshlycharged.com; weight 98 kg from several dealers (s)
- Talaria MX3 / MX4 / MX5 Pro: freshlycharged.com, electrek.co (MX5 Pro power, battery), factory limits riderguide.com (s), MX3 47 mph and 44 mi (s), MX4 range and charge time (s)
- Tork: chargedcycleworks.com and tbelectricmoto.com, listed there as the **Pro Sport** (same 72V 16.8 kW)
- Allant+ 7: electricbikereview.com (weight, range, charge), trekbikes.com (85 Nm, 500Wh). Allant+ 9S: bike-magazin.de 23 kg, 99spokes 52 lb (s)
- Checkpoint+ SL 5: trekbikes.com. Domane+ ALR 5: bikemart.com. Domane+ HP: bikerumor.com (s). Domane+ LT 9: granfondo-cycling.com 13.42 kg, fazua.com 13.6 kg
- FX+ 2: trekbikes.com; weight and range tomsguide.com (s)
- Powerfly FS 7 Gen 2, Rail 7 Gen 2, Rail 9.8 XT Gen 4, Rail 9.9 XTR Gen 4: trekbikes.com; weights (s), 9.9 XTR 22 kg bike-magazin.de

### Left without specs (needs an owner decision)

- **trek-precaliberplus-20 / -24**: no electric Precaliber found in any Trek source. Both listings use photos of the pedal-powered Precaliber.
- **trek-powerfly-fs-9-9**: no "FS 9.9" found. Photos show the aluminum Powerfly FS 9 Equipped (rack, fenders, lights): 59.9 lb, 625Wh, 85 Nm, 20 mph (electricbikereview.com).

### Other flags

- talaria-sting-mx3-xxx joins two different bikes. The XXX is a smaller model (110 lb, 4.2 kW, 60V 25Ah); specs shown are the MX3's.
- US prices seen are well below ours: MX3 $2,799, Sting R MX4 $2,899, MX5 Pro $3,700 (freshlycharged.com). Domane+ ALR 5 lists at $4,999 (ours $4,000).

---

## Owner decisions, 2026-12-25 (`scripts/talaria-gasgas-trek-corrections.mjs`)

- Removed trek-precaliberplus-20 and -24 (no electric version exists). Old URLs redirect to the kids e-bikes category.
- trek-powerfly-fs-9-9 renamed "Trek Powerfly FS 9 Equipped" (URL kept), specs added from electricbikereview.com. That review lists the bike at $5,999 (2021 model); ours is $6,500.
- talaria-sting-mx3-xxx: owner confirmed it is the MX3. "(XXX)" dropped from the name (URL kept).
- GASGAS MC-E 5: $3,199 -> $5,449.
- Talaria US prices from freshlycharged.com, chosen by the owner: MX3 $4,900 -> $2,799, Sting R MX4 $5,200 -> $2,899, Sting R MX5 Pro $5,800 -> $3,700. Komodo unchanged at $5,699. Other sellers list the MX3 at $3,000-3,499, the MX4 at $3,499-4,500 and the MX5 Pro at $3,700-4,600.
- Adult dirt bike median is now $5,000.
- Woom UP 5 facts used in the kids posts: ~35 lb, ~250Wh, Fazua mid-drive, 50-57 in riders (woom.com and rei.com via search summary, upway.co).
- Woom UP 5 / UP 6 photos replaced: the old ones showed the pedal-only Woom Explore. New ones are Woom's own product photos (assets.woom.com; UP 6 copies via goodbuygear.com and sportano.pl).

---

## Owner prices, 2026-12-25 (`scripts/reprice-and-specs-batch7.mjs`)

Set by the owner: Talaria Sting MX3 $3,200, Sting R MX4 $3,800, Sting R MX5 Pro $4,250, Trek Powerfly FS 9 Equipped $5,400.

Category photos: four pages showed gas motorcycles. Replaced on the banner and the category tile (`scripts/electric-category-photos.mjs`, Unsplash License).

---

## Batch 7 (Woom, Yeti, Zero, first gear items)

Read on the page unless marked (s) = search summary only.

- Woom UP 5 / UP 6: woom.com and rei.com (s). Woom lists the UP range as **discontinued, no restock planned** (s)
- Yeti 160E C2 (tredz.co.uk, vitalmtb.com), C3 (competitivecyclist.com), T2 (vitalmtb.com), all (s). US list prices seen: C2 $8,500, C3 $10,600, T2 $10,800-11,800
- Zero XB / XE: zeromotorcycles.com and cyclenews.com. Zero now lists the XB at $3,995 and the XE at $6,295. XE top speed is 53 mph for 2026 (Cycle News) and 60 mph on Zero's current page
- Zero FX: zeromotorcycles.com, autotrader, 1000ps.com (s)
- zero-xe-2026-2.webp removed from the XE gallery: it shows the XB
- Bell Moto-10: bellhelmets.com (s). Fox V3 RS: revzilla.com, vitalmtb.com (s). Tech 7: alpinestars.com (s)
- Armega: bikeradar.com (s); sells for $88-120. Klim Dakar: revzilla.com (s); sells for about $45. USWE Raw 12: speedaddicts.com (s)
- Levo range extender: excelsports.com, specialized.com (s); US price $699.99. Giant EnergyPak Plus: bike24.com, giant-bicycles.com (s)
- EcoFlow: photo matches the DELTA 3 series; adorama.com, currys.co.uk (s). The photo shows Australian sockets

### Left without specs (needs an owner decision)

- **leatt-3df-50-chest-protector**: no "3DF 5.0" found. The photo is a Leatt ReaFlex (Level 1 chest and back, 727 g, about $219)
- **surron-talaria-60v-spare-battery** and **universal-48v-commuter-ebike-battery**: capacity (Ah) and weight must come from the supplier. Sur-Ron and Talaria packs are different shapes, so one battery is unlikely to fit both

---

## Batch 8 (last 28 gear items) and owner changes, 2026-12-25 (`scripts/reprice-batteries-and-specs-batch8.mjs`)

Owner decisions: Woom UP 5 / UP 6 are in stock with the supplier. Prices set to the US figures listed under batch 7: Zero XB $3,995, XE $6,295, Yeti C2 $8,500, C3 $10,600, T2 $10,800 (low end of the $10,800-11,800 range), Armega $120 (top of its $88-120 range, mirrored lens), Klim Dakar $45, Levo range extender $700. "Leatt 3DF 5.0" renamed "Leatt ReaFlex" (price still $180; sells for about $219). Bonnell 775 MX photos replaced (bfdmoto.com press images, studio grey removed).

Owner asked for the best real battery on each spare-battery listing. URLs kept:

- surron-talaria-60v-spare-battery is now the **eWatt 60V 53Ah for Sur-Ron Light Bee** (chargedcycleworks.com: 3,180Wh, 36 lb, $1,600, 2-year warranty; that shop ships to the lower 48 states only). It does not fit Talaria.
- universal-48v-commuter-ebike-battery is now the **Grin 48V 21Ah, UL listed** (grintech.com: ~1,010Wh, 5 kg, Samsung 53G, 50A). Grin sells it for **$600**, ours is $450.

Photos corrected: NiteRider listing showed the Lumina 1400; Bosch PowerTube 750 listing showed the 500. Bosch 6A charger copy said it works with the Smart System; canyon.com states it does not, so the copy was corrected.

Sources, search summary unless noted: anker.com, motosport.com, flyracing.com, bike24.com, poc.com, outdoorgearlab.com, foxracing.com, bikeradar.com, garmin via the5krunner.com, rei.com (Peak Design), support.quadlockcase.com, kryptonitelock.com, hiplok catalogue, niterider.com, topeak.com, canyon.com, bike.shimano.com, em3ev.com, blisterreview.com, dtswiss.com, notubes.com, thule.com, bikerumor.com.

US prices seen that differ a lot from ours: Hiplok D1000 $300-345 (ours $200), Thule EasyFold XT 2 $1,000-1,100 ($600), Garmin Charge power pack $180 ($90), Leatt youth protector ~$252 ($150), Bosch PowerTube 750 $1,050-1,264 ($900), Stan's Flow MK4 ~$995 ($650), Reserve gravel wheels $1,799 ($1,400), Kryptonite 1415 $168-259 ($140).

### Left without specs

- **reserve-27-5-carbon-gravel-wheelset**: no 27.5 in Reserve gravel wheelset found; Reserve's gravel wheels are 700c (40|44 GR).
- **serial-1-mosh-cty-evo**: no published specs.

### Other flags

- topeak-mtx-trunk-bag-rack: sold as bag and rack, photo shows the bag only.
- universal-48v-2a-smart-charger: photo carries an ADDMOTOR logo.

### Gear prices approved 2026-12-25 (`scripts/reprice-gear-2026-12-25.mjs`)

Low end of the ranges above: Thule EasyFold XT 2 $1,000, Hiplok D1000 $300, Garmin charging pack $180, Leatt Youth $252, Bosch PowerTube 750 $1,050, Stan's Flow MK4 $995, Kryptonite 1415 $168, Leatt ReaFlex $219, Grin 48V battery $600. Owner confirmed the Topeak set includes the rack. Still open: Reserve gravel wheelset model.

### Closed 2026-12-25 (`scripts/topeak-rack-and-reserve-40-44.mjs`)

- Owner confirmed both spare batteries (eWatt 60V 53Ah, Grin 48V 21Ah) are in stock and ready to ship.
- Topeak set: owner asked for the best matching rack. Chosen: Super Tourist DX disc, MTX 1.0/2.0 (truebicycles.com: 55 lb, 6061-T6; laidbackcycles.com $74). The MTX TrunkBag DX sells for about $123, so the two retail near $197 against our $110.
- reserve-27-5-carbon-gravel-wheelset is now the Reserve 40|44 GR at $1,799 (URL kept). Specs: mikesbikes.com, eu.reservewheels.com, backcountry.com (search summary). Photo 365cycles.com. The old photo showed a Reserve 48|53.

- Topeak set price set to $195 by the owner; supplier can ship the Super Tourist DX.
- serial-1-mosh-cty-evo (`scripts/topeak-price-and-mosh-evo-specs.mjs`): searched again at the owner's request. No "Evo" exists on serial1.com (full product list checked 2026-12-25) or anywhere else. Specs shown are the official MOSH/CTY (Gen 2) figures from serial1.com, labelled on the page. The Evo photos and the standard Mosh/Cty photos show the same bike.
- Serial 1's own store prices, 2026-12-25: MOSH/CTY (Gen 2) $2,499, RUSH/CTY STEP-THRU (Gen 2) $2,999, RUSH/CTY SPEED (Gen 2) $3,499.

### Serial 1 merge and prices, 2026-12-26 (`scripts/merge-mosh-cty-and-reprice-serial-1.mjs`)

- serial-1-mosh-cty-evo merged into serial-1-mosh-cty, now "Serial 1 MOSH/CTY (Gen 2)" at $2,499 (was $5,000 / $5,500). Old URL redirects.
- Rush/Cty Step-Thru $3,800 -> $2,999. Both prices are from serial1.com, 2026-12-25.
- Rush/Cty stays $3,800: Serial 1's store no longer lists that version.
- Commuter category is now 28 bikes, median $2,149. Catalog is 120 bikes and 40 gear items.
- Owner confirmed MOSH/CTY $2,499 and Rush/Cty Step-Thru $2,999, and set the Rush/Cty to $2,900 (`scripts/reprice-rush-cty.mjs`).
