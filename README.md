# Neon Ninja Run Website

Astro static site for `neonninjarun.com`, built for GitHub Pages.

## Local setup

```sh
cd website
npm install
npm run dev
```

## Build

```sh
cd website
npm run build
```

## GitHub Pages

The workflow at `.github/workflows/deploy-neon-site.yml` builds and publishes `dist` to GitHub Pages only after manual dispatch on the default branch. Ordinary pushes and pull requests start no repository-defined CI. Build and preview locally before manually running **Publish Neon Ninja Run manually** from Actions. Manual hosted publishing can still consume Actions minutes. Hosting and DNS are unchanged.

In GitHub, enable:

- Settings > Pages > Source: GitHub Actions
- Custom domain: `neonninjarun.com`

Update `public/app-ads.txt` with the real AdMob publisher ID before launch.
