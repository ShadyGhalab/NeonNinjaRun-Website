import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runTotals,normalizeSelection,upgradeCost} from "../public/run-planner-math.mjs";
const {modifiers:m,upgrades:u,presets}=JSON.parse(readFileSync(new URL("../src/data/run-planner.json",import.meta.url),"utf8"));
assert.equal(m.length,12);assert.equal(new Set(m.map(x=>x.id)).size,12);assert.equal(m.filter(x=>x.unlock).length,4);assert.equal(u.length,8);assert.equal(new Set(u.map(x=>x.id)).size,8);
for(const x of m){assert.ok(x.reward>0&&x.difficulty>=1&&x.difficulty<=5);for(const y of x.conflicts)assert.ok(m.find(z=>z.id===y)?.conflicts.includes(x.id));}
for(const p of presets)assert.deepEqual(normalizeSelection(m,p.ids),p.ids);
assert.deepEqual(runTotals(m,[]),{reward:1,score:1,difficulty:0,count:0});
const sample=runTotals(m,["fragile","swarm"]);assert.ok(Math.abs(sample.reward-1.55)<1e-10);assert.ok(Math.abs(sample.score-1.625)<1e-10);assert.equal(sample.difficulty,4);
assert.deepEqual(normalizeSelection(m,["berserker","pacifist"],true),["berserker"]);assert.deepEqual(normalizeSelection(m,["airborne","grounded"],true),["airborne"]);assert.deepEqual(normalizeSelection(m,["one-shot","unknown","fragile","fragile"]),["fragile"]);
assert.deepEqual(normalizeSelection(m,["one-shot"],true),["one-shot"]);
const duration=u.find(x=>x.id==="power-up-duration");assert.deepEqual(upgradeCost(duration,1,3),{from:1,to:3,cost:3750,bonus:30});assert.equal(upgradeCost(duration,3,1).cost,0);assert.equal(upgradeCost(duration,-1,999).cost,4500);
assert.equal(upgradeCost(u.find(x=>x.id==="starting-shield"),0,1).cost,2000);
for(const x of u){assert.equal(upgradeCost(x,0,x.maxLevel).cost,x.baseCost*x.maxLevel*(x.maxLevel+1)/2);}
console.log("PASS run planner arithmetic, conflicts, unlocks and upgrade level costs");
