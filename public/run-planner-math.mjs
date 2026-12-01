/* Pure arithmetic from the native RunConfiguration and UpgradeType models. */
export function runTotals(modifiers,selected){
  const active=modifiers.filter(m=>selected.includes(m.id));
  return {reward:1+active.reduce((a,m)=>a+m.reward/100,0),score:active.reduce((a,m)=>a*(1+m.reward/100),1),difficulty:active.reduce((a,m)=>a+m.difficulty,0),count:active.length};
}
export function normalizeSelection(modifiers,ids,includeLocked=false){
  const result=[];
  for(const id of ids){
    const m=modifiers.find(x=>x.id===id);
    if(!m||(!includeLocked&&m.unlock)||result.includes(id)||m.conflicts.some(x=>result.includes(x)))continue;
    result.push(id);
  }
  return result;
}
export function upgradeCost(upgrade,current,target){
  const clamp=n=>Math.min(upgrade.maxLevel,Math.max(0,Number.isFinite(Number(n))?Math.trunc(Number(n)):0));
  const from=clamp(current), to=Math.max(from,clamp(target));
  let cost=0;
  for(let level=from+1;level<=to;level++)cost+=upgrade.baseCost*level;
  return {from,to,cost,bonus:to*upgrade.bonusPerLevel};
}
