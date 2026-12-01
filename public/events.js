import {eventForDate,milestoneTotals,challengeEstimate} from "./events-math.mjs";
const data=JSON.parse(document.querySelector("#event-reference-data").textContent);
const $=s=>document.querySelector(s);
const number=n=>new Intl.NumberFormat("en-US").format(n);
const date=$("#event-date"),eventSelection=$("#event-selection"),progress=$("#event-progress");
const localDate=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
function progressUpdate(){
  const ev=data.events.find(e=>e.id===eventSelection.value);
  const valid=progress.value!==""&&progress.validity.valid&&Number.isSafeInteger(Number(progress.value));
  $("[data-progress-unit]").textContent="Enter "+ev.unit.toLowerCase()+" ("+(ev.progressMode==="best"?"best result":"cumulative total")+").";
  const result=milestoneTotals(ev,valid?Number(progress.value):0);
  $("[data-progress-count]").textContent=valid?result.completed+"/3":"—";
  $("[data-progress-earned]").textContent=valid?number(result.earned):"—";
  $("[data-progress-total]").textContent=number(result.total);
  const rows=$("[data-progress-rows]");rows.replaceChildren();
  for(const m of result.milestones){
    const row=document.createElement("div");row.className="event-progress-row";
    const title=document.createElement("strong");title.textContent=m.name+" · "+number(m.reward)+" orbs";
    const bar=document.createElement("progress");bar.max=m.requirement;bar.value=Math.min(m.requirement,result.value);bar.setAttribute("aria-label",m.name+" milestone progress");
    const detail=document.createElement("p");detail.textContent=valid?(m.complete?"Threshold reached":number(m.remaining)+" remaining")+" · "+number(Math.min(result.value,m.requirement))+" / "+number(m.requirement):"Enter a valid whole number.";
    row.append(title,bar,detail);rows.append(row);
  }
  $("[data-progress-status]").textContent=valid?result.completed+" of 3 thresholds reached; "+number(result.earned)+" standard milestone orbs.":"Enter a whole number from 0 to 1,000,000,000.";
}
function selectEvent(id,scroll=false){
  if(!data.events.some(e=>e.id===id))return;
  eventSelection.value=id;progress.value="0";progressUpdate();
  if(scroll){location.hash="milestone-planner";eventSelection.focus({preventScroll:true});}
}
function calendarUpdate(){
  const result=date.validity.valid?eventForDate(data.events,date.value):null;
  const plan=$("[data-plan-week]"),next=$("[data-date-next]"),details=$("[data-week-details]");
  plan.disabled=!result;next.disabled=!result||result.next>"2099-12-31";details.hidden=!result;
  if(!result){$("[data-week-label]").textContent="Estimated rotation";$("[data-week-event]").textContent="Choose a valid date";$("[data-week-range]").textContent="";$("[data-week-next]").textContent="";return;}
  $("[data-week-label]").textContent="ISO week "+result.week+" · "+result.year;
  $("[data-week-event]").textContent=result.event.name;
  $("[data-week-range]").textContent=result.start+" to "+result.end+" (local dates)";
  $("[data-week-next]").textContent="Next estimated event: "+eventForDate(data.events,result.next).event.name+" · "+result.next;
  details.href="#event-"+result.event.id;
}
if(date&&eventSelection&&progress){
  date.value=localDate();calendarUpdate();progressUpdate();
  $("[data-calendar-tool]").hidden=false;$("[data-progress-tool]").hidden=false;
  date.addEventListener("change",calendarUpdate);
  $("[data-date-today]").addEventListener("click",()=>{date.value=localDate();calendarUpdate();});
  $("[data-date-next]").addEventListener("click",()=>{const r=eventForDate(data.events,date.value);if(r&&r.next<="2099-12-31"){date.value=r.next;calendarUpdate();}});
  $("[data-plan-week]").addEventListener("click",()=>{const r=eventForDate(data.events,date.value);if(r)selectEvent(r.event.id,true);});
  document.querySelectorAll("[data-plan-event]").forEach(b=>{b.hidden=false;b.addEventListener("click",()=>selectEvent(b.dataset.planEvent,true));});
  eventSelection.addEventListener("change",()=>{progress.value="0";progressUpdate();});
  progress.addEventListener("input",progressUpdate);
  $("[data-progress-reset]").addEventListener("click",()=>{progress.value="0";progressUpdate();progress.focus();});
}
const period=$("#challenge-period"),difficulty=$("#challenge-difficulty"),type=$("#challenge-type");
function challengeUpdate(){
  const weekly=period.value==="weekly";
  for(const opt of difficulty.options)opt.disabled=weekly&&opt.value==="1";
  if(weekly&&difficulty.value==="1")difficulty.value="2";
  for(const opt of type.options)opt.disabled=weekly&&!data.challenges.find(c=>c.id===opt.value).weekly;
  if(type.selectedOptions[0]?.disabled)type.value=data.challenges.find(c=>c.weekly).id;
  const selected=data.challenges.find(c=>c.id===type.value);
  const result=challengeEstimate(selected,difficulty.value,period.value);
  if(!result)return;
  $("[data-challenge-target]").textContent=number(result.target);
  $("[data-challenge-unit]").textContent=selected.unit;
  $("[data-challenge-reward]").textContent=number(result.reward);
  $("[data-challenge-explanation]").textContent=selected.name+": "+number(result.target)+" "+selected.unit+" for "+number(result.reward)+" standard orbs. "+selected.rule;
}
if(period&&difficulty&&type){
  [period,difficulty,type].forEach(el=>el.addEventListener("change",challengeUpdate));challengeUpdate();$("[data-challenge-tool]").hidden=false;
}
