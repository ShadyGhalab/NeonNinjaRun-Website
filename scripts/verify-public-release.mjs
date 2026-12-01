import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";
const game = JSON.parse(readFileSync(fileURLToPath(new URL("../src/data/game.json",import.meta.url)),"utf8"));
const expected = process.argv[2] || process.env.GITHUB_SHA;
if (!/^[a-f0-9]{40}$/i.test(expected || "")) throw new Error("Pass the full deployed Git commit SHA (or GITHUB_SHA).");
const routes = ["/","/campaign/","/combat/","/guide/","/updates/","/parry-timing-guide/","/de/parry-timing-guide/","/media/","/training/","/modes/","/support/","/privacy/","/terms/","/cosmetics/","/progression/","/enemies/","/hazards/","/bosses/","/pickups/","/run-planner/","/events/"];
const origin = new URL(game.site).origin;
async function get(path,attempt) {
  const url = new URL(path,origin);
  url.searchParams.set("release-check",expected+"-"+attempt);
  const response = await fetch(url,{headers:{"cache-control":"no-cache","pragma":"no-cache"},signal:AbortSignal.timeout(12000)});
  assert.equal(new URL(response.url).origin,origin,"Unexpected final public origin for "+path);
  assert.ok(response.ok,path+" returned "+response.status);
  return response;
}
let last;
for(let attempt=1;attempt<=4;attempt++){
  try {
    const manifest = await (await get("/site-release.json",attempt)).json();
    assert.equal(manifest.revision,expected,"Public manifest has a different revision");
    assert.equal(manifest.appVersion,game.release.version,"Public app version mismatch");
    assert.equal(manifest.site,game.site,"Public manifest domain mismatch");
    const checks = await Promise.allSettled(routes.map(async path=>{
      const response = await get(path,attempt);
      assert.match(response.headers.get("content-type")||"",/text\/html/i,path+" did not return HTML");
      const html = await response.text();
      assert.ok(html.includes('<meta name="site-revision" content="'+expected+'">'),path+" served a different or unstamped build");
      if(path==="/") assert.ok(html.includes("Golden Shadow"),"Homepage branding mismatch");
      if(path==="/enemies/") assert.ok(html.includes('id="enemy-forest-sprite"') && html.includes('id="enemy-nexus-guardian"') && html.includes('id="roster-20"'),"Enemy guide content incomplete");
      if(path==="/hazards/") assert.ok(html.includes('id="hazard-energy-barrier"') && html.includes('id="hazard-nexus-beam"') && html.includes('id="pool-20"') && html.includes('id="hazard-practice"'),"Hazard atlas content incomplete");
      if(path==="/bosses/") assert.ok(html.includes('id="boss-2"') && html.includes('id="boss-20"') && html.includes('id="signature-counter-duel"') && html.includes('id="mini-overcharged-core"'),"Boss guide content incomplete");
      if(path==="/pickups/") assert.ok(html.includes('id="pickup-spirit-orb"') && html.includes('id="pickup-singularity"') && html.includes('id="pickup-score"') && html.includes('id="pickup-drill-mega-shield"'),"Pickup guide content incomplete");
      if(path==="/run-planner/") assert.ok(html.includes('id="modifier-fragile"') && html.includes('id="modifier-marathon"') && html.includes('id="upgrade-power-up-duration"') && html.includes('id="upgrade-dash-distance"'),"Run planner content incomplete");
      if(path==="/events/") assert.ok(html.includes('id="event-double_orbs"') && html.includes('id="event-time_dilation"') && html.includes('id="milestone-time_300"') && html.includes('id="challenge-calculator"'),"Event guide content incomplete");
      console.log("PASS public",path);
    }));
    const failed = checks.filter(check=>check.status==="rejected").map(check=>String(check.reason));
    assert.equal(failed.length,0,failed.join("; "));
    console.log("PUBLIC RELEASE VERIFIED:",expected);
    process.exit(0);
  } catch(error) {
    last=error;console.error("Public check attempt",attempt,String(error));
    if(attempt<4) await sleep(10000);
  }
}
console.error("Pages may report success, but the canonical public domain has not served the expected revision. Check Pages source, custom domain, DNS and caching.",last);
process.exitCode=1;
