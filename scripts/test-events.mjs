import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {isoWeek,eventForDate,milestoneTotals,challengeEstimate} from "../public/events-math.mjs";
const {events,challenges}=JSON.parse(readFileSync(new URL("../src/data/events.json",import.meta.url),"utf8"));
assert.equal(events.length,8);assert.equal(new Set(events.map(e=>e.id)).size,8);assert.equal(events.flatMap(e=>e.milestones).length,24);assert.equal(new Set(events.flatMap(e=>e.milestones.map(m=>m.id))).size,24);
assert.equal(challenges.length,10);assert.equal(challenges.filter(c=>c.weekly).length,5);
for(const event of events){assert.ok(event.milestones.every((m,i)=>m.reward>0&&m.requirement>(i?event.milestones[i-1].requirement:0)));assert.equal(milestoneTotals(event,0).earned,0);assert.equal(milestoneTotals(event,event.milestones[2].requirement).completed,3);}
assert.deepEqual(isoWeek("2021-01-01"),{year:2020,week:53,start:"2020-12-28",end:"2021-01-03",next:"2021-01-04"});
assert.deepEqual(isoWeek("2021-01-04"),{year:2021,week:1,start:"2021-01-04",end:"2021-01-10",next:"2021-01-11"});
assert.equal(isoWeek("2024-12-30").week,1);assert.equal(isoWeek("2024-12-30").year,2025);assert.equal(isoWeek("2026-02-30"),null);assert.equal(isoWeek("bad"),null);
assert.equal(eventForDate(events,"2021-01-04").event.id,events[1].id);assert.equal(eventForDate(events,"2021-02-22").event.id,events[0].id);
const orb=events.find(e=>e.id==="double_orbs");assert.equal(milestoneTotals(orb,5000).earned,2000);assert.equal(milestoneTotals(orb,4999).milestones[1].remaining,1);assert.equal(milestoneTotals(orb,-50).value,0);
const distance=challenges.find(c=>c.id==="distance");assert.deepEqual(challengeEstimate(distance,1,"daily"),{target:500,reward:75});assert.deepEqual(challengeEstimate(distance,2,"weekly"),{target:5000,reward:450});assert.deepEqual(challengeEstimate(distance,3,"weekly"),{target:7500,reward:750});assert.equal(challengeEstimate(distance,1,"weekly"),null);assert.equal(challengeEstimate(challenges.find(c=>!c.weekly),2,"weekly"),null);assert.equal(challengeEstimate(distance,0,"daily"),null);
console.log("PASS event rotation, milestones and challenge reward calculations");
