import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = p => readFileSync(resolve(root,p),"utf8");
const check = (condition, message) => { assert.ok(condition,message); console.log("PASS",message); };
const game = JSON.parse(read("src/data/game.json"));
const faq = JSON.parse(read("src/data/faq.json"));
const home = read("src/pages/index.astro");
const layout = read("src/layouts/BaseLayout.astro");
const chapters = game.campaign.arcs.flatMap(arc => arc.chapters);
const routes = ["/","/guide/","/updates/","/support/","/privacy/","/terms/"];
const assets = [
  "images/kira-app-icon.png",
  "images/kira-preview-poster.jpg",
  "images/repository-preview/awakening-grove.png",
  "images/repository-preview/volcanic-depths.png",
  "images/repository-preview/frozen-tundra.png",
  "images/repository-preview/sunset-beach.png",
  "images/repository-preview/sakura-gardens.png",
  "images/repository-preview/nexus-prime.png",
  "images/repository-preview/dodge-the-shot.png",
  "images/repository-preview/jump-the-slam.png",
  "images/repository-preview/parry-counter.png",
  "images/repository-preview/boss-rhythm.png",
  "images/repository-preview/boss-checkpoint.png",
  "media/dodge-the-shot.mp4",
  "media/parry-counter.mp4",
  "media/boss-rhythm.mp4",
  "mini-demo.js"
];
check(chapters.length === game.campaign.totalChapters && chapters.every((c,i) => c.id === i+1), "Chapter count and order match campaign data");
check(game.campaign.freeChapters > 0 && game.campaign.freeChapters < chapters.length, "Valid free chapter count");
check(game.releaseHistory[0].version === game.release.version && home.includes("game.release.version"), "Latest release uses central metadata");
check(faq.length >= 8 && faq.every(item => item.question && item.answer), "Complete FAQ data");
check(home.indexOf('id="kira-shot-viewer"') >= 0 && home.lastIndexOf('src={base + "mini-demo.js"}') > home.indexOf('id="kira-shot-viewer"'), "Gallery script is loaded after dialog markup");
check(read("public/mini-demo.js").includes(".chapter-capture, .combat-capture"), "Combat and campaign gallery links are included");
check(!/<video[^>]*\bautoplay\b/i.test(home) && /<video[^>]*preload="none"/.test(home), "Videos do not autoplay and defer loading");
check(assets.every(asset => existsSync(resolve(root,"public",asset))), "All referenced native gallery files exist");
check(routes.every(route => read("public/sitemap.xml").includes(game.site+route)), "Sitemap includes all public pages");
check(read("public/robots.txt").includes(game.site+"/sitemap.xml"), "Robots advertises sitemap");
check(layout.includes("application/ld+json") && layout.includes("game.appStoreId"), "SEO structured data and Smart App Banner");
const workflow = read(".github/workflows/deploy-neon-site.yml");
check(/workflow_dispatch:/.test(workflow) && !/^\s{2}(push|pull_request):/m.test(workflow), "Publishing remains manual");
if (process.argv.includes("--dist")) {
  for (const route of routes) {
    const path = route === "/" ? "dist/index.html" : "dist" + route + "index.html";
    check(existsSync(resolve(root,path)), "Built route " + route);
    const html = read(path);
    check(html.includes('rel="canonical"') && html.includes(game.site+route), "Canonical URL for " + route);
  }
  for (const asset of assets) check(existsSync(resolve(root,"dist",asset)), "Published asset " + asset);
  for (const anchor of ["combat","chapters","mini-demo","clips","modes","full-game","progression","faq"]) check(read("dist/index.html").includes('id="'+anchor+'"'), "Homepage anchor #"+anchor);
}
console.log("Site checks complete.");
