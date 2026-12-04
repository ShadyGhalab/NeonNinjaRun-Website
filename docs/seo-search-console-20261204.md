# Search Console indexing follow-up — December 4, 2026

Search Console (December 3) reported *Page with redirect* and *Alternative page with proper canonical tag* for neonninjarun.com. A static audit of the built site found no internal links, canonicals, hreflang or sitemap entries that redirect or point to non-canonical URLs, so these come from external variants (see below).

- Shortened the run planner title to 58 characters so it is not truncated in results.
- Trimmed the enemies meta description to 156 characters.
- Follow-up: guide pages lazy-load several MB of PNG art (for example 12 MB on `/pickups/`). Serving WebP through Astro's image pipeline would cut that weight.

Benign by design (no change needed): `http://` → `https://` and `www.` → apex redirects, directory URLs without a trailing slash, the extensionless alias GitHub Pages serves for `*.html` files, and query-string variants that carry a canonical.

Manual follow-up for the owner: confirm **Enforce HTTPS** is on in the repository's Pages settings, publish through the existing manual workflow, then use **Validate fix** on each reason in the Search Console page-indexing report. No traffic or ranking change is guaranteed.
