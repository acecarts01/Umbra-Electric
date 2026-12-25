// Category photo paths. Four categories use replacement photos showing real electric
// bikes / riding gear (the originals showed gas motorcycles); the "-electric" suffix is a
// new filename so image caches never serve the old photo.
const ELECTRIC = new Set(['adult-electric-dirt-bikes', 'kids-electric-dirt-bikes', 'electric-mountain-bikes', 'gear-accessories']);

export function categoryImage(slug, { banner = false } = {}) {
  return `/images/categories/${slug}${banner ? '-banner' : ''}${ELECTRIC.has(slug) ? '-electric' : ''}.webp`;
}
