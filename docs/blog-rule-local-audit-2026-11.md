# Blog rule local structural audit — 2026-11-23

Local (repo-only) audit of all 86 blog posts against the `blog-post` skill. Checks everything verifiable from `src/data/posts.json` and the blog page template alone. Does **not** verify live link health, YouTube oEmbed status, or Semrush volume/KD/intent for any keyword -- those need a live pass and are listed separately below.

**86/86 posts have zero locally-detectable issues.**

## Issue frequency


## Per-post detail


## Not locally verifiable (needs a live pass per post)

- Outbound link health (every URL opened and confirmed to load and say what the post claims)
- YouTube video verification via oEmbed (title/channel match, public, not a competitor's own store)
- Real Semrush volume/KD/intent for every keyword slot (primary, 5 secondary, 1 nav, 1 info, 10 tags) -- posts.json stores only the keyword strings, not their intent/volume/KD, so purity and KD-range compliance cannot be checked from the repo alone
- Competitor top-3 research and information-gain comparison per post
- Keyword density percentages (would need a proper tokenizer pass; word-count and placement checks above are a proxy, not the real density calculation)
