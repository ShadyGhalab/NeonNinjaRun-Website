# KIRA: Golden Shadow Website

Astro static site for `neonninjarun.com`, the canonical site for KIRA: Golden Shadow (formerly Neon Ninja Run), built for GitHub Pages. See [the release and media synchronization notes](docs/kira-release-sync.md).

## Local setup

```sh
npm install
npm run dev
```

## Build and validate locally

```sh
npm run check
npm run check:build
```

The checks run locally, without additional packages or GitHub Actions. `src/data/game.json` is the release/campaign source of truth; `src/data/faq.json` provides shared FAQ text. Update the public App Store facts and release history after each app release, and keep source-only features separate from verified storefront information.

## GitHub Pages

The workflow at `.github/workflows/deploy-neon-site.yml` builds and publishes `dist` to GitHub Pages only after manual dispatch on the default branch. Ordinary pushes and pull requests start no repository-defined CI. Build and preview locally before manually running **Publish Neon Ninja Run manually** from Actions. Manual hosted publishing can still consume Actions minutes. Hosting and DNS are unchanged.

In GitHub, enable:

- Settings > Pages > Source: GitHub Actions
- Custom domain: `neonninjarun.com`

Update `public/app-ads.txt` with the real AdMob publisher ID before launch.

## Gameplay pages

The campaign and combat directories at `/campaign/` and `/combat/` are generated from `src/data/game.json` and `src/data/combat.json`. Native chapter mechanics and boss names are spoiler disclosures. New clips must have matching stills, documented provenance, and explicit playback. Check the public store before updating the displayed release date or compatibility.

## Verify the public release

Every build includes `dist/site-release.json` and a matching `site-revision` meta tag on every generated HTML page, including the static bilingual guides. GitHub publishing uses the full commit SHA; local builds are marked `local-…` and are not production proof. After a requested publish, run `npm run verify:public -- <full-deployed-commit-sha>`. The release workflow checks the canonical domain after deployment; a stale response or missing marker fails verification even if Pages accepted the upload.

If the legacy `pages build and deployment` workflow still runs Jekyll, confirm **Settings → Pages → Build and deployment → Source = GitHub Actions**, not Deploy from a branch. Confirm the custom domain is `neonninjarun.com`, review DNS and any proxy/cache, and retry public verification after the configuration is correct. Do not start repeated hosted builds simply to diagnose DNS. Ordinary changes must not trigger repository-defined CI; the narrowly path-filtered one-time publish file is only for an explicit publish request.
