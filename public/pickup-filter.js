/* Progressive enhancement: no account, tracking or local storage. */
(() => {
  "use strict";
  const controls = document.querySelector("[data-pickup-filter]");
  if (!controls) return;
  const inputs = {
    q: document.getElementById("pickup-query"),
    rarity: document.getElementById("pickup-rarity-filter"),
    role: document.getElementById("pickup-role-filter"),
    kind: document.getElementById("pickup-kind-filter")
  };
  const cards = Array.from(document.querySelectorAll("[data-pickup-card]"));
  const count = controls.querySelector("[data-pickup-count]");
  const empty = document.querySelector("[data-pickup-empty]");
  const normalize = value => String(value || "").trim().toLowerCase();
  const matches = (data, state) => {
    const tokens = normalize(state.q).split(/\s+/).filter(Boolean);
    return tokens.every(token => normalize(data.search).includes(token)) &&
      (!state.rarity || data.rarity === state.rarity) &&
      (!state.role || data.role === state.role) &&
      (!state.kind || data.kind === state.kind);
  };
  const readState = () => Object.fromEntries(Object.entries(inputs).map(([key,input])=>[key,input.value]));
  const restore = () => {
    const params = new URLSearchParams(location.search);
    for(const [key,input] of Object.entries(inputs)){
      const value = params.get(key) || "";
      input.value = input.tagName === "SELECT" && !Array.from(input.options).some(option=>option.value===value) ? "" : value;
    }
  };
  const clear = () => { for(const input of Object.values(inputs)) input.value = ""; };
  const syncUrl = state => {
    try {
      const url = new URL(location.href);
      for(const [key,value] of Object.entries(state)) {
        const cleaned = value.trim();
        if(cleaned) url.searchParams.set(key,cleaned);
        else url.searchParams.delete(key);
      }
      history.replaceState(history.state,"",url);
    } catch { /* Filtering still works without history access. */ }
  };
  const render = (write = true) => {
    const state = readState();
    let shown = 0;
    for(const card of cards){
      card.hidden = !matches(card.dataset,state);
      if(!card.hidden) shown++;
    }
    empty.hidden = shown!==0;
    count.textContent = shown+" of "+cards.length+" pickups shown.";
    if(write) syncUrl(state);
  };
  const targetCard = hash => {
    try { const target = document.getElementById(decodeURIComponent(hash.slice(1))); return target?.matches("[data-pickup-card]") ? target : null; }
    catch { return null; }
  };
  const reveal = hash => {
    const target = targetCard(hash);
    if(target?.hidden){ clear(); render(); target.scrollIntoView({block:"start"}); }
  };
  controls.hidden = false;
  restore(); render(false); reveal(location.hash);
  for(const [key,input] of Object.entries(inputs)) input.addEventListener(key==="q"?"input":"change",()=>render());
  controls.querySelector("[data-pickup-reset]").addEventListener("click",()=>{clear();render();inputs.q.focus();});
  document.addEventListener("click",event=>{
    if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const link=event.target instanceof Element?event.target.closest('a[href^="#pickup-"]'):null;
    if(link){const target=targetCard(link.hash);if(target?.hidden){clear();render();}}
  });
  window.addEventListener("hashchange",()=>reveal(location.hash));
  window.addEventListener("popstate",()=>{restore();render(false);reveal(location.hash);});
})();
