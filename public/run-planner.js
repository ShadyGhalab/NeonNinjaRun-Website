import {runTotals,normalizeSelection,upgradeCost} from "./run-planner-math.mjs";
const modCards=[...document.querySelectorAll("[data-mod-card]")];
const mods=modCards.map(c=>({id:c.dataset.modCard,name:c.querySelector("h3").textContent,unlock:c.dataset.locked==="true",reward:Number(c.dataset.reward),difficulty:Number(c.dataset.difficulty),conflicts:c.dataset.conflicts.split(",").filter(Boolean)}));
const locked=document.querySelector("#include-locked");
const status=document.querySelector("[data-mod-status]");
let selected=[];
const fmt=n=>n.toFixed(2);
const num=n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(n);
function restore(){
  const url=new URL(location.href);
  locked.checked=url.searchParams.get("hypothetical")==="1";
  selected=normalizeSelection(mods,(url.searchParams.get("mods")||"").split(","),locked.checked);
}
function render(message="",write=true){
  selected=normalizeSelection(mods,selected,locked.checked);
  for(const [i,c] of modCards.entries()){
    const m=mods[i], input=c.querySelector("input"), reason=c.querySelector("[data-disabled-reason]");
    const conflict=m.conflicts.find(id=>selected.includes(id));
    input.checked=selected.includes(m.id);
    input.disabled=!input.checked&&((m.unlock&&!locked.checked)||Boolean(conflict));
    reason.hidden=!input.disabled;
    reason.textContent=m.unlock&&!locked.checked?"Requires unlock or hypothetical planning.":conflict?"Conflicts with "+mods.find(x=>x.id===conflict).name+".":"";
    c.classList.toggle("planner-selected",input.checked);
  }
  const totals=runTotals(mods,selected);
  document.querySelector("[data-total-reward]").textContent=fmt(totals.reward)+"×";
  document.querySelector("[data-total-score]").textContent=fmt(totals.score)+"×";
  document.querySelector("[data-total-difficulty]").textContent=String(totals.difficulty);
  document.querySelector("[data-total-count]").textContent=String(totals.count);
  status.textContent=(message?message+" ":"")+totals.count+" selected. Reward "+fmt(totals.reward)+" times; score "+fmt(totals.score)+" times; difficulty "+totals.difficulty+" points.";
  if(write)try{const url=new URL(location.href);if(selected.length)url.searchParams.set("mods",selected.join(","));else url.searchParams.delete("mods");if(locked.checked)url.searchParams.set("hypothetical","1");else url.searchParams.delete("hypothetical");history.replaceState(history.state,"",url);}catch{}
}
if(modCards.length&&locked&&status){
  restore();render("",false);
  for(const c of modCards){c.querySelector("[data-mod-control]").hidden=false;c.querySelector("input").addEventListener("change",e=>{const id=c.dataset.modCard;selected=e.target.checked?[...selected,id]:selected.filter(x=>x!==id);render();});}
  document.querySelector("[data-mod-tools]").hidden=false;document.querySelector("[data-mod-summary]").hidden=false;
  locked.addEventListener("change",()=>render("Planning scope updated."));
  document.querySelector("[data-reset-mods]").addEventListener("click",()=>{selected=[];locked.checked=false;render("Selection cleared.");});
  document.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.preset.split(",");render("Practice preset loaded.");}));
  window.addEventListener("popstate",()=>{restore();render("",false);});
}
const upgradeCards=[...document.querySelectorAll("[data-upgrade-card]")];
const budget=document.querySelector("#orb-budget");
function renderBudget(){
  let cost=0,levels=0;
  for(const c of upgradeCards){
    const u={maxLevel:Number(c.dataset.max),baseCost:Number(c.dataset.base),bonusPerLevel:Number(c.dataset.bonus)};
    const current=c.querySelector("[data-current]"),target=c.querySelector("[data-target]");
    const result=upgradeCost(u,current.value,target.value);
    target.value=String(result.to);
    for(const option of target.options)option.disabled=Number(option.value)<result.from;
    cost+=result.cost;levels+=result.to-result.from;
    c.querySelector("[data-upgrade-result]").textContent=num(result.cost)+" orbs · Target bonus: +"+num(result.bonus)+" "+c.dataset.unit;
    c.classList.toggle("planner-selected",result.to>result.from);
  }
  document.querySelector("[data-budget-cost]").textContent=num(cost);
  document.querySelector("[data-budget-levels]").textContent=String(levels);
  const output=document.querySelector("[data-budget-balance]"),note=document.querySelector("[data-budget-status]");
  const entered=budget.value!=="", valid=budget.validity.valid && Number.isSafeInteger(Number(budget.value));
  if(!entered||!valid){output.textContent="—";note.textContent=entered||budget.validity.badInput?"Enter a whole number between 0 and 1,000,000,000.":num(cost)+" orbs planned; enter a budget to compare.";return;}
  const balance=Number(budget.value)-cost;
  output.textContent=num(balance);note.textContent=balance>=0?"Within budget, "+num(balance)+" orbs remaining.":"Over budget by "+num(-balance)+" orbs.";
}
if(upgradeCards.length&&budget){
  for(const c of upgradeCards){c.querySelector("[data-level-controls]").hidden=false;c.querySelectorAll("select").forEach(s=>s.addEventListener("change",renderBudget));}
  document.querySelector("[data-budget-tools]").hidden=false;
  budget.addEventListener("input",renderBudget);
  document.querySelector("[data-reset-upgrades]").addEventListener("click",()=>{budget.value="";upgradeCards.forEach(c=>c.querySelectorAll("select").forEach(s=>s.value="0"));renderBudget();});
  document.querySelector("[data-max-upgrades]").addEventListener("click",()=>{upgradeCards.forEach(c=>c.querySelector("[data-target]").value=c.dataset.max);renderBudget();});
  renderBudget();
}
