(() => {
  "use strict";
  const forms = [...document.querySelectorAll("[data-academy-form]")];
  const summary = document.querySelector("[data-academy-summary]");
  const score = document.querySelector("[data-academy-score]");
  const reset = document.querySelector("[data-academy-reset]");
  if (!forms.length || !summary || !score || !reset) return;
  const results = new Map();
  function render() {
    const correct = [...results.values()].filter(Boolean).length;
    score.textContent = results.size + " of " + forms.length + " scenarios checked · " + correct + " correct." +
      (correct === forms.length ? " All scenarios correct!" : "");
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
  reset.addEventListener("click", () => {
    results.clear();
    for (const form of forms) {
      form.reset();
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
