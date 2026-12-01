/* Progressive enhancement: no account, tracking or local storage. */
(() => {
  "use strict";
  const controls = document.querySelector("[data-boss-filter]");
  if (!controls) return;
  const inputs = {
    q: document.getElementById("boss-query"),
    arc: document.getElementById("boss-arc"),
    signature: document.getElementById("boss-signature"),
    attack: document.getElementById("boss-attack")
  };
  const cards = Array.from(document.querySelectorAll("[data-boss-card]"));
  const count = controls.querySelector("[data-boss-count]");
  const empty = document.querySelector("[data-boss-empty]");
  const normalize = value => String(value || "").trim().toLowerCase();
  const matches = (data, state) => {
    const tokens = normalize(state.q).split(/\s+/).filter(Boolean);
    return tokens.every(token => normalize(data.search).includes(token)) &&
      (!state.arc || data.arc === state.arc) &&
      (!state.signature || data.signature === state.signature) &&
      (!state.attack || data.attacks.split(" ").includes(state.attack));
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
    count.textContent = shown+" of "+cards.length+" bosses shown.";
    if(write) syncUrl(state);
  };
  const targetCard = hash => {
    try { const target = document.getElementById(decodeURIComponent(hash.slice(1))); return target?.matches("[data-boss-card]") ? target : null; }
    catch { return null; }
  };
  const reveal = hash => {
    const target = targetCard(hash);
    if(target?.hidden){ clear(); render(); target.scrollIntoView({block:"start"}); }
  };
  controls.hidden = false;
  restore(); render(false); reveal(location.hash);
  for(const [key,input] of Object.entries(inputs)) input.addEventListener(key==="q"?"input":"change",()=>render());
  controls.querySelector("[data-boss-reset]").addEventListener("click",()=>{clear();render();inputs.q.focus();});
  document.addEventListener("click",event=>{
    if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const link=event.target instanceof Element?event.target.closest('a[href^="#boss-"]'):null;
    if(link){const target=targetCard(link.hash);if(target?.hidden){clear();render();}}
  });
  window.addEventListener("hashchange",()=>reveal(location.hash));
  window.addEventListener("popstate",()=>{restore();render(false);reveal(location.hash);});
})();
