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
