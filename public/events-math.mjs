/* Pure reference calculations; no game-state or network access. */
const dayMs=86400000;
function isoDate(date){return date.toISOString().slice(0,10);}
export function isoWeek(dateText){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dateText))return null;
  const date=new Date(dateText+"T00:00:00Z");
  if(!Number.isFinite(date.getTime())||isoDate(date)!==dateText)return null;
  const monday=new Date(date.getTime()-((date.getUTCDay()+6)%7)*dayMs);
  const thursday=new Date(monday.getTime()+3*dayMs);
  const year=thursday.getUTCFullYear();
  const jan4=new Date(Date.UTC(year,0,4));
  const firstMonday=new Date(jan4.getTime()-((jan4.getUTCDay()+6)%7)*dayMs);
  const week=Math.round((monday-firstMonday)/(7*dayMs))+1;
  return {year,week,start:isoDate(monday),end:isoDate(new Date(monday.getTime()+6*dayMs)),next:isoDate(new Date(monday.getTime()+7*dayMs))};
}
export function eventForDate(events,dateText){
  const week=isoWeek(dateText);
  if(!week||!events.length)return null;
  return {...week,event:events[week.week%events.length]};
}
export function milestoneTotals(event,progress){
  const value=Math.max(0,Number.isFinite(Number(progress))?Math.trunc(Number(progress)):0);
  const milestones=event.milestones.map(m=>({...m,remaining:Math.max(0,m.requirement-value),complete:value>=m.requirement,percent:Math.min(100,Math.floor(value/m.requirement*100))}));
  return {value,milestones,completed:milestones.filter(m=>m.complete).length,earned:milestones.filter(m=>m.complete).reduce((a,m)=>a+m.reward,0),total:milestones.reduce((a,m)=>a+m.reward,0)};
}
export function challengeEstimate(challenge,difficulty,period){
  const d=Number(difficulty),weekly=period==="weekly";
  if(![1,2,3].includes(d)||!["daily","weekly"].includes(period)||(weekly&&(!challenge.weekly||d===1)))return null;
  const target=challenge.baseTarget*d*(weekly?5:1);
  const reward=Math.trunc((challenge.baseReward+d*25)*(weekly?3:1)*[0,1,1.5,2][d]);
  return {target,reward};
}
