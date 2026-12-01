(() => {
  "use strict";
  const panel = document.querySelector("[data-skin-filter]");
  const query = document.getElementById("skin-query");
  const rarity = document.getElementById("skin-rarity");
  const reset = document.querySelector("[data-skin-reset]");
  const status = document.querySelector("[data-skin-count]");
  const empty = document.querySelector("[data-skin-empty]");
  const cards = [...document.querySelectorAll("[data-skin-card]")];
  if (!panel || !query || !rarity || !reset || !status || !empty || !cards.length) return;
  function apply() {
    const term = query.value.trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      card.hidden = !(rarity.value === "all" || card.dataset.rarity === rarity.value)
        || !(card.textContent || "").toLowerCase().includes(term);
      if (!card.hidden) shown++;
    }
    status.textContent = shown + " of " + cards.length + " ninja designs shown.";
    empty.hidden = shown !== 0;
  }
  function clear() { query.value = ""; rarity.value = "all"; apply(); }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("[data-skin-card][hidden]")) { clear(); target.scrollIntoView({block:"start"}); }
  }
  query.addEventListener("input",apply);
  rarity.addEventListener("change",apply);
  reset.addEventListener("click",() => { clear(); query.focus(); });
  window.addEventListener("hashchange",reveal);
  panel.hidden = false;
  apply();
  reveal();
})();
