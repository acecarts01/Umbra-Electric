// One-off (2026-12-25): replace the four category photos that showed gas motorcycles with electric bikes / riding gear.
// Free Unsplash License photos: MTB -Gox5nCdMlU (Michał Robak), adult dirt h9fHtJOh0CQ (VICTRIP), kids D7_ZWek_u-c (Hiboy),
// gear TMsfTQQ-o0o (Jake Colling). New filenames so image caches cannot serve the old photos.
import sharp from 'sharp'; import fs from 'fs';
// usage: node scripts/electric-category-photos.mjs <folder with src<photo-id>.jpg files, 3600px wide>
const SRC = process.argv[2], OUT = 'public/images/categories/';
// focus = vertical centre of the subject, fx = horizontal centre (0-1)
const J = { 'electric-mountain-bikes': ['-Gox5nCdMlU', .6, .62], 'adult-electric-dirt-bikes': ['h9fHtJOh0CQ', .56, .52], 'kids-electric-dirt-bikes': ['D7_ZWek_u-c', .46, .56], 'gear-accessories': ['TMsfTQQ-o0o', .47, .5] };
for (const [slug, [id, fy, fx]] of Object.entries(J)) {
  const buf = fs.readFileSync(`${SRC}/src${id}.jpg`), m = await sharp(buf).metadata();
  for (const [suf, ar] of [['-banner-electric', 2], ['-electric', 4 / 3]]) {
    let w = m.width, h = Math.round(w / ar); if (h > m.height) { h = m.height; w = Math.round(h * ar); }
    const left = Math.round(Math.min(Math.max(fx * m.width - w / 2, 0), m.width - w)), top = Math.round(Math.min(Math.max(fy * m.height - h / 2, 0), m.height - h));
    let q = 90, b; do { b = await sharp(buf).extract({ left, top, width: w, height: h }).resize({ width: Math.min(w, 3600) }).webp({ quality: q }).toBuffer(); q -= 5; } while (b.length > 900e3 && q > 60);
    fs.writeFileSync(OUT + slug + suf + '.webp', b); console.log(slug + suf, w, h, Math.round(b.length / 1024) + 'KB');
  }
}
