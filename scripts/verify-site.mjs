import assert from "node:assert/strict";
import { createHash } from "node:crypto";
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
const routes = ["/","/guide/","/updates/","/support/","/privacy/","/terms/","/campaign/","/combat/","/parry-timing-guide/","/de/parry-timing-guide/","/media/","/training/","/modes/","/cosmetics/","/progression/","/enemies/","/hazards/","/bosses/","/pickups/","/run-planner/","/events/"];
const assets = [
  "images/kira-app-icon.png",
  "images/repository-preview/crystal-caverns-early.png",
  "images/repository-preview/neon-city-early.png",
  "training.js",
  "gallery-filter.js",
  "skin-filter.js",
  "enemy-filter.js",
  "hazard-filter.js",
  "boss-filter.js",
  "pickup-filter.js",
  "run-planner.js",
  "run-planner-math.mjs",
  "events.js",
  "events-math.mjs",
  "combat-playback.js",
  "images/repository-preview/compact-retry.png",
  "images/repository-preview/nexus-prime-early.png",
  "images/repository-preview/compact-checkpoint.png",
  "images/repository-preview/retry-boss.png",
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
  "mini-demo.js",
  "images/repository-preview/break-the-guard.png",
  "images/repository-preview/timed-hazards.png",
  "media/break-the-guard.mp4",
  "media/jump-the-slam.mp4",
  "media/timed-hazards.mp4",
  "images/repository-preview/three-hearts.png",
  "images/repository-preview/hit-recovery.png"
];
check(chapters.length === game.campaign.totalChapters && chapters.every((c,i) => c.id === i+1), "Chapter count and order match campaign data");
check(game.campaign.freeChapters > 0 && game.campaign.freeChapters < chapters.length, "Valid free chapter count");
check(game.releaseHistory[0].version === game.release.version && home.includes("game.release.version"), "Latest release uses central metadata");
check(faq.length >= 10 && faq.every(item => item.question && item.answer), "Complete FAQ data");
check(chapters.every(c => c.mechanic && (c.boss === null || typeof c.boss === "string")), "Native chapter mechanics and boss metadata");
check(game.release.date === game.releaseHistory[0].date && /^\d{4}-\d{2}-\d{2}$/.test(game.release.date), "Latest release date is consistent");
const clips = JSON.parse(read("src/data/combat.json"));
check(clips.length === 6 && new Set(clips.map(c=>c.file)).size === 6, "Six unique combat lessons");
check(clips.every(c=>existsSync(resolve(root,"public/media",c.file+".mp4"))&&existsSync(resolve(root,"public/images/repository-preview",c.image))), "Each combat lesson has a still and video");
const campaignPage = read("src/pages/campaign.astro");
const combatPage = read("src/pages/combat.astro");
check(campaignPage.includes("game.campaign.arcs.map") && campaignPage.includes("<details>"), "Campaign directory uses native metadata and hides spoilers");
const combatClip = read("src/components/CombatClip.astro");
check(!/<video[^>]*\bautoplay\b/i.test(combatClip) && /<video[^>]*preload="none"/.test(combatClip), "Combat clips require deliberate playback");
const viewer = read("src/components/CaptureViewer.astro");
const media = read("src/pages/media.astro");
const training = read("src/pages/training.astro");
const captures = JSON.parse(read("src/data/captures.json"));
const scenarios = JSON.parse(read("src/data/training.json"));
check(viewer.includes('id="kira-shot-viewer"') && home.includes("<CaptureViewer") && home.lastIndexOf("mini-demo.js") > home.indexOf("<CaptureViewer") && media.includes("<CaptureViewer") && media.lastIndexOf("mini-demo.js") > media.indexOf("<CaptureViewer"),"Shared gallery dialog loads before script");
check(captures.length === 8 && new Set(captures.map(c=>c.id)).size === captures.length && captures.every(c=>chapters.some(ch=>ch.id===c.id&&ch.name===c.name) && existsSync(resolve(root,"public/images",c.image))),"Eight native chapter previews match campaign metadata");
check(captures.filter(c=>c.early).length===2,"Earlier artwork labeled separately");
check(scenarios.length===clips.length && new Set(scenarios.map(s=>s.clip)).size===clips.length && scenarios.every(s=>clips.some(c=>c.file===s.clip)&&s.choices.length===3&&Number.isInteger(s.answer)&&s.answer>=0&&s.answer<s.choices.length&&s.explanation),"Six valid combat training scenarios");
const recovery = JSON.parse(read("src/data/recovery.json"));
const modes = JSON.parse(read("src/data/modes.json"));
check(recovery.length===6 && new Set(recovery.map(c=>c.id)).size===6 && recovery.every(c=>existsSync(resolve(root,"public/images/repository-preview",c.image))),"Six unique recovery captures exist");
check(modes.length===6 && new Set(modes.map(m=>m.id)).size===6 && modes.every(m=>m.goal&&m.tip&&m.link&&m.linkTitle),"Six play modes have valid practice paths");
check(campaignPage.includes("kira-roadmap") && read("src/pages/guide.astro").includes("data-faq-search"),"Chapter roadmap and searchable FAQ");
check(training.includes("data-academy-next") && training.includes("data-academy-progress"),"Academy next scenario navigation and progress");
const archive = JSON.parse(read("src/data/art-archive.json"));
check(archive.length===1 && archive.every(item=>chapters.some(c=>c.id===item.chapterId)&&existsSync(resolve(root,"public/images/repository-preview",item.image))),"Native art archive assets");
check(campaignPage.includes("chapter.roadmapClass") && !campaignPage.includes("class:list") && campaignPage.includes("campaign-captures"),"Simplified roadmap and capture filter");
check(media.includes("data-gallery-filter") && media.includes("gallery-filter.js"),"Gallery search and collection filter");
check(campaignPage.includes("<CaptureViewer") && combatPage.includes("<CaptureViewer"),"Shared viewer across campaign and combat");
const trainingScenario = read("src/components/TrainingScenario.astro");
check(trainingScenario.includes("data-academy-form") && trainingScenario.includes("<details") && !read("public/training.js").includes("localStorage"),"Progressive, browser-only combat training");
check(read("public/mini-demo.js").includes(".chapter-capture, .combat-capture"), "Combat and campaign gallery links are included");
check(!/<video[^>]*\bautoplay\b/i.test(home) && /<video[^>]*preload="none"/.test(home), "Videos do not autoplay and defer loading");
const skins = JSON.parse(read("src/data/skins.json"));
const branches = JSON.parse(read("src/data/skills.json"));
check(skins.length===10 && new Set(skins.map(s=>s.id)).size===10 && skins.every(s=>s.name && s.description && s.rarity && /^[0-9a-f]{40}$/.test(s.sha)),"Ten original cosmetic records");
for(const skin of skins) {
  const bytes = readFileSync(resolve(root,"public",skin.image));
  const sha = createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  check(sha===skin.sha,"Native sprite Git hash "+skin.id);
  assets.push(skin.image);
}
check(branches.length===3 && branches.reduce((total,branch)=>total+branch.skills.length,0)===20 && new Set(branches.flatMap(branch=>branch.skills.map(skill=>skill[0]))).size===20,"Three branches and twenty unique native skills");
check(read("src/pages/cosmetics.astro").includes("skin-filter.js") && home.includes("featuredSkins"),"Skin showcase and homepage discovery");
const bestiary = JSON.parse(read("src/data/enemies.json"));
const enemyIds = new Set(bestiary.enemies.map(enemy=>enemy.id));
const roleIds = new Set(bestiary.roles.map(role=>role.id));
const movementIds = new Set(bestiary.enemies.map(enemy=>enemy.movement));
check(bestiary.enemies.length===35 && enemyIds.size===35 && roleIds.size===7 && movementIds.size===4, "35 native enemy types, seven roles and four movement types");
check(bestiary.rosters.length===20 && bestiary.rosters.every(roster=>roster.length>0 && new Set(roster).size===roster.length && roster.every(id=>enemyIds.has(id))), "Twenty valid reinforcement rosters");
check(bestiary.roles.every(role=>clips.some(clip=>clip.file===role.clip)&&scenarios[role.scenario-1]?.clip===role.clip), "Every role has a related combat clip and academy scenario");
for(const enemy of bestiary.enemies){
  check(roleIds.has(enemy.role) && enemy.description && enemy.sourcePath && /^[0-9a-f]{40}$/.test(enemy.sha),"Enemy metadata "+enemy.id);
  check(JSON.stringify(enemy.chapters)===JSON.stringify(bestiary.rosters.flatMap((roster,index)=>roster.includes(enemy.id)?[index+1]:[])),"Chapter associations "+enemy.id);
  const bytes=readFileSync(resolve(root,"public",enemy.image));
  const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  check(sha===enemy.sha,"Native enemy sprite Git hash "+enemy.id);
  assets.push(enemy.image);
}
check(read("src/pages/enemies.astro").includes("enemy-filter.js") && read("src/components/EnemyCard.astro").includes("data-enemy-card"), "Enemy directory and progressive filters");
check([home,layout,combatPage,campaignPage,training].every(content=>content.includes("enemies/")), "Enemy field guide discovery across five surfaces");
check(assets.every(asset => existsSync(resolve(root,"public",asset))), "All referenced native gallery files exist");
const atlas = JSON.parse(read("src/data/hazards.json"));
const hazardIds = new Set(atlas.hazards.map(h=>h.id));
check(atlas.hazards.length===48 && hazardIds.size===48 && atlas.pools.length===20,"48 native obstacle definitions and 20 pools");
check(atlas.pools.every((p,i)=>p.chapter===i+1 && new Set(p.ids).size===p.ids.length && p.ids.every(id=>hazardIds.has(id))),"Valid native hazard pools");
for (const h of atlas.hazards) {
  check(["common","uncommon","rare"].includes(h.rarity) && ["jump","slide","lane"].includes(h.action) && h.hint && h.sourcePath,"Hazard metadata "+h.id);
  check(JSON.stringify(h.chapters)===JSON.stringify(atlas.pools.filter(p=>h.conditional || p.ids.includes(h.id)).map(p=>p.chapter)),"Hazard chapters "+h.id);
  const bytes = readFileSync(resolve(root,"public",h.image));
  const sha = createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  check(sha===h.sha,"Native hazard sprite Git hash "+h.id);
  assets.push(h.image);
}
check(read("src/pages/hazards.astro").includes("hazard-filter.js"),"Hazard atlas progressive filtering");
const bosses = JSON.parse(read("src/data/bosses.json"));
const signatureIds = new Set(bosses.signatures.map(s=>s.id));
check(bosses.chapters.length===19 && bosses.chapters.every((c,i)=>c.chapter===i+2 && c.name && c.tactic),"19 named chapter bosses");
check(bosses.chapters.filter(c=>c.identity).length===14 && signatureIds.size===7 && bosses.minis.length===4,"14 champions, seven signatures and four mini-bosses");
for(const c of bosses.chapters){
  if(!c.identity) continue;
  const i=c.identity;
  check(signatureIds.has(i.signature) && i.attacks.length>=2 && i.attacks.every(a=>["wave","volley","columns","dash"].includes(a)) && i.cue,"Champion attack metadata "+c.chapter);
  const bytes=readFileSync(resolve(root,"public",i.image));
  const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  check(sha===i.sha,"Champion creature artwork "+c.chapter);
}
check(read("src/pages/bosses.astro").includes("boss-filter.js"),"Boss directory progressive enhancement");
check([home,layout,combatPage,campaignPage,training].every(content=>content.includes("bosses/")),"Boss guide discovery across five surfaces");
const pickupCatalog=JSON.parse(read("src/data/pickups.json"));
const pickupList=pickupCatalog.pickups;
check(pickupList.length===17 && new Set(pickupList.map(p=>p.id)).size===17,"17 unique native pickups");
check(["orb","common","rare","legendary"].every((r,i)=>pickupList.filter(p=>p.rarity===r).length===[2,6,6,3][i]),"Native pickup rarity groups");
check(pickupCatalog.rarities.filter(r=>r.weight!==null).map(r=>r.weight).join(",")==="55,35,10","Native base power-up selector weights");
check(pickupList.filter(p=>p.kind==="timed").length===12 && pickupList.filter(p=>p.kind==="hit").length===2 && pickupList.filter(p=>p.kind==="instant").length===3,"Timed, hit-limited and instant pickup counts");
check(pickupList.every(p=>Number.isInteger(p.points)&&p.points>0&&p.effect&&p.sourcePath&&p.duration>=0&&(p.kind==="timed")===(p.duration>0)),"Pickup metadata");
check(pickupCatalog.drills.length===6 && pickupCatalog.drills.every(d=>pickupList.some(p=>p.id===d.id)),"Six native pickup drills");
for(const p of pickupList){const bytes=readFileSync(resolve(root,"public",p.image));const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");check(sha===p.sha,"Native pickup sprite Git hash "+p.id);assets.push(p.image);}
check(read("src/pages/pickups.astro").includes("pickup-filter.js"),"Pickup directory progressive filtering");
check([home,layout,combatPage,training,read("src/pages/guide.astro"),read("src/pages/progression.astro")].every(c=>c.includes("pickups/")),"Pickup discovery across six surfaces");
const planner=JSON.parse(read("src/data/run-planner.json"));
check(planner.modifiers.length===12&&planner.upgrades.length===8,"Native run modifier and upgrade counts");
check([home,layout,read("src/pages/modes.astro"),read("src/pages/progression.astro"),read("src/pages/pickups.astro")].every(c=>c.includes("run-planner/")),"Planner discovery across five surfaces");
check(read("src/pages/run-planner.astro").includes("run-planner.js"),"Run planner progressive enhancement");
const eventCatalog=JSON.parse(read("src/data/events.json"));
check(eventCatalog.events.length===8&&eventCatalog.events.flatMap(e=>e.milestones).length===24&&eventCatalog.challenges.length===10&&eventCatalog.challenges.filter(c=>c.weekly).length===5,"Native event, milestone and challenge counts");
check([home,layout,read("src/pages/modes.astro"),read("src/pages/progression.astro"),read("src/pages/run-planner.astro")].every(c=>c.includes("events/")),"Events discovery across five surfaces");
check(read("src/pages/events.astro").includes("events.js"),"Event planner progressive enhancement");
check(routes.every(route => read("public/sitemap.xml").includes(game.site+route)), "Sitemap includes all public pages");
check(read("public/robots.txt").includes(game.site+"/sitemap.xml"), "Robots advertises sitemap");
check(layout.includes("application/ld+json") && layout.includes("game.appStoreId"), "SEO structured data and Smart App Banner");
const workflow = read(".github/workflows/deploy-neon-site.yml");
check(/workflow_dispatch:/.test(workflow) && !/^\s{2}(push|pull_request):/m.test(workflow), "Publishing remains manual");
check(home.includes("kira-start-grid") && home.includes("lesson-parry-counter"),"Homepage discovery links to specific gameplay");
check(campaignPage.includes("data-campaign-filter") && campaignPage.includes("data-campaign-chapter"),"Campaign filter markup");
check(combatPage.includes('anchor: "lesson-" + clip.file') && combatClip.includes("id={anchor}"),"Stable combat lesson anchors");
if (process.argv.includes("--dist")) {
  const manifest = JSON.parse(read("dist/site-release.json"));
  check(manifest.appVersion === game.release.version && manifest.site === game.site && !!manifest.revision,"Generated release manifest matches game metadata");
  if (process.env.GITHUB_SHA) check(manifest.revision === process.env.GITHUB_SHA,"Manifest matches publishing commit");
  for (const route of routes) {
    const path = route === "/" ? "dist/index.html" : "dist" + route + "index.html";
    check(existsSync(resolve(root,path)), "Built route " + route);
    const html = read(path);
    check(html.includes('<meta name="site-revision" content="'+manifest.revision+'">'), "Release revision for "+route);
    check(html.includes('rel="canonical"') && html.includes(game.site+route), "Canonical URL for " + route);
  }
  for (const asset of assets) check(existsSync(resolve(root,"dist",asset)), "Published asset " + asset);
  for (let id=1; id<=game.campaign.totalChapters; id++) check(read("dist/campaign/index.html").includes('id="chapter-'+id+'"'), "Campaign chapter anchor " + id);
  for (let i=1;i<=scenarios.length;i++) check(read("dist/training/index.html").includes('id="scenario-'+i+'"'),"Training scenario "+i);
  check(read("dist/media/index.html").includes('id="kira-shot-viewer"'),"Built media viewer");
  for(const item of recovery) {
    check(read("dist/media/index.html").includes('id="capture-'+item.id+'"'),"Media recovery anchor "+item.id);
    check(read("dist/combat/index.html").includes('id="recovery-'+item.id+'"'),"Combat recovery anchor "+item.id);
  }
  for(const item of captures) check(read("dist/media/index.html").includes('id="capture-chapter-'+item.id+'"'),"Media chapter anchor "+item.id);
  for(const item of archive) check(read("dist/media/index.html").includes('id="capture-'+item.id+'"'),"Art archive anchor "+item.id);
  for(const file of ["dist/campaign/index.html","dist/combat/index.html","dist/media/index.html"]) check(read(file).includes('id="kira-shot-viewer"'),"Shared screenshot viewer "+file);
  const eventHtml=read("dist/events/index.html");
  for(const e of eventCatalog.events){check(eventHtml.includes('id="event-'+e.id+'"'),"Event anchor "+e.id);for(const m of e.milestones)check(eventHtml.includes('id="milestone-'+m.id+'"'),"Milestone anchor "+m.id);}
  for(const c of eventCatalog.challenges)check(eventHtml.includes('id="challenge-'+c.id+'"'),"Challenge anchor "+c.id);
  for(const id of ["event-calendar","event-directory","milestone-planner","challenge-types","challenge-calculator","reward-rules"])check(eventHtml.includes('id="'+id+'"'),"Events section "+id);
  const plannerHtml=read("dist/run-planner/index.html");
  for(const m of planner.modifiers) check(plannerHtml.includes('id="modifier-'+m.id+'"'),"Modifier anchor "+m.id);
  for(const u of planner.upgrades) check(plannerHtml.includes('id="upgrade-'+u.id+'"'),"Upgrade anchor "+u.id);
  for(const id of ["modifier-planner","modifier-unlocks","upgrade-planner","run-checklist"]) check(plannerHtml.includes('id="'+id+'"'),"Planner section "+id);
  const pickupHtml=read("dist/pickups/index.html");
  for(const p of pickupList) check(pickupHtml.includes('id="pickup-'+p.id+'"'),"Pickup anchor "+p.id);
  for(const d of pickupCatalog.drills) check(pickupHtml.includes('id="pickup-drill-'+d.id+'"'),"Pickup drill anchor "+d.id);
  for(const id of ["pickup-rarity","pickup-directory","pickup-duration","pickup-score","pickup-practice"]) check(pickupHtml.includes('id="'+id+'"'),"Pickup guide section "+id);
  const bossHtml=read("dist/bosses/index.html");
  for(const c of bosses.chapters) check(bossHtml.includes('id="boss-'+c.chapter+'"'),"Boss anchor "+c.chapter);
  for(const s of bosses.signatures) check(bossHtml.includes('id="signature-'+s.id+'"'),"Signature anchor "+s.id);
  for(const m of bosses.minis) check(bossHtml.includes('id="mini-'+m.id+'"'),"Mini-boss anchor "+m.id);
  const hazardHtml=read("dist/hazards/index.html");
  for(const hazard of atlas.hazards) check(hazardHtml.includes('id="hazard-'+hazard.id+'"'),"Hazard anchor "+hazard.id);
  for(let id=1;id<=20;id++) check(hazardHtml.includes('id="pool-'+id+'"'),"Pool anchor "+id);
  const enemyHtml=read("dist/enemies/index.html");
  for(const enemy of bestiary.enemies) check(enemyHtml.includes('id="enemy-'+enemy.id+'"'),"Enemy anchor "+enemy.id);
  for(let id=1;id<=20;id++) check(enemyHtml.includes('id="roster-'+id+'"'),"Roster anchor "+id);
  for(const skin of skins) check(read("dist/cosmetics/index.html").includes('id="skin-'+skin.id+'"'),"Skin anchor "+skin.id);
  for(const branch of branches) check(read("dist/progression/index.html").includes('id="skills-'+branch.id+'"'),"Skill branch anchor "+branch.id);
  for(const mode of modes) check(read("dist/modes/index.html").includes('id="mode-'+mode.id+'"'),"Play mode anchor "+mode.id);
  const linkTargets = [...modes.map(m=>m.link), "media/#worlds","training/#academy","guide/#guide-faq","combat/#recovery","#full-game"];
  for(const target of linkTargets) {
    const url = new URL(target,game.site+"/");
    const file = url.pathname==="/" ? "dist/index.html" : "dist"+url.pathname+"index.html";
    check(existsSync(resolve(root,file)) && (!url.hash || read(file).includes('id="'+url.hash.slice(1)+'"')),"Practice destination "+target);
  }
  for (const clip of clips) check(read("dist/combat/index.html").includes('id="lesson-'+clip.file+'"'), "Combat lesson anchor "+clip.file);
  for (const anchor of ["combat","chapters","mini-demo","clips","modes","full-game","progression","faq"]) check(read("dist/index.html").includes('id="'+anchor+'"'), "Homepage anchor #"+anchor);
}
console.log("Site checks complete.");
