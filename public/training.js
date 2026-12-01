(() => {
  "use strict";
  const forms = [...document.querySelectorAll("[data-academy-form]")];
  const summary = document.querySelector("[data-academy-summary]");
  const score = document.querySelector("[data-academy-score]");
  const reset = document.querySelector("[data-academy-reset]");
  const next = document.querySelector("[data-academy-next]");
  if (!forms.length || !summary || !score || !reset || !next) return;
  const results = new Map();
  const progress = document.querySelector("[data-academy-progress]");
  function render() {
    const correct = [...results.values()].filter(Boolean).length;
    score.textContent = results.size + " of " + forms.length + " scenarios checked · " + correct + " correct." +
      (correct === forms.length ? " All scenarios correct!" : "");
    next.disabled = correct === forms.length;
    if (progress) progress.value = correct;
    for (const form of forms) {
      const card = form.closest("[data-academy-card]");
      if(card) card.dataset.completed = String(results.get(form) === true);
    }
  }
  for (const form of forms) {
    const feedback = form.querySelector("[data-academy-feedback]");
    if (!feedback) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const choice = form.querySelector('input[type="radio"]:checked');
      if (!choice) return;
      const correct = Number(choice.value) === Number(form.dataset.answer);
      results.set(form, correct);
      feedback.textContent = correct ? "Correct. Read the explanation or watch the matching clip." : "Not quite. Review the explanation and try another response.";
      feedback.dataset.result = correct ? "correct" : "retry";
      const explanation = form.closest("[data-academy-card]")?.querySelector(".kira-academy-explanation");
      if (correct && explanation) explanation.open = true;
      render();
    });
    form.addEventListener("change", () => {
      if (results.delete(form)) {
        feedback.textContent = "Response changed. Check your answer again.";
        delete feedback.dataset.result;
        render();
      }
    });
    form.hidden = false;
  }
  next.addEventListener("click", () => {
    const pending = forms.find(form => results.get(form) !== true);
    if(pending) pending.closest("[data-academy-card]")?.querySelector("[data-academy-question]")?.focus();
  });
  reset.addEventListener("click", () => {
    results.clear();
    for (const form of forms) {
      form.reset();
      const explanation = form.closest("[data-academy-card]")?.querySelector(".kira-academy-explanation");
      if (explanation) explanation.open = false;
      const feedback = form.querySelector("[data-academy-feedback]");
      feedback.textContent = "";
      delete feedback.dataset.result;
    }
    render();
    forms[0].querySelector('input[type="radio"]')?.focus();
  });
  summary.hidden = false;
  render();
})();
