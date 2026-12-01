(() => {
  "use strict";
  const panel = document.querySelector("[data-gallery-filter]");
  const query = document.getElementById("gallery-query");
  const category = document.getElementById("gallery-category");
  const reset = document.querySelector("[data-gallery-reset]");
  const status = document.querySelector("[data-gallery-count]");
  const empty = document.querySelector("[data-gallery-empty]");
  const sections = [...document.querySelectorAll("[data-gallery-section]")];
  const cards = [...document.querySelectorAll("[data-gallery-card]")];
  if (!panel || !query || !category || !reset || !status || !empty || !cards.length) return;
  function apply() {
    const term = query.value.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const section = card.closest("[data-gallery-section]");
      const matchesCollection = category.value === "all" || section?.id === category.value;
      card.hidden = !matchesCollection || !(card.textContent || "").toLowerCase().includes(term);
      if (!card.hidden) visible++;
    }
    for (const section of sections) section.hidden = !section.querySelector("[data-gallery-card]:not([hidden])");
    status.textContent = visible + " of " + cards.length + " captures shown. The enlarged viewer includes all captures.";
    empty.hidden = visible !== 0;
  }
  function clear() { query.value = ""; category.value = "all"; apply(); }
  function targetFor(hash) {
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { return null; }
  }
  function reveal(hash) {
    const target = targetFor(hash);
    if (target?.closest("[data-gallery-card][hidden], [data-gallery-section][hidden]")) {
      clear(); return target;
    }
    return null;
  }
  query.addEventListener("input",apply);
  category.addEventListener("change",apply);
  reset.addEventListener("click",() => { clear(); query.focus(); });
  window.addEventListener("hashchange",() => reveal(location.hash)?.scrollIntoView({block:"start"}));
  document.addEventListener("click",event => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (link) reveal(link.hash);
  });
  panel.hidden = false;
  apply();
  reveal(location.hash);
})();
