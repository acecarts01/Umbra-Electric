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

Four products in this batch could not be matched to anything Cannondale/Aventon currently or ever sells
under that exact name, by two independent research passes each:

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

## Batch 2 (products 21-40)

Not yet started.
