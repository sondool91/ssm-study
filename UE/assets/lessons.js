(() => {
  "use strict";

  for (const workbench of document.querySelectorAll("[data-lesson-workbench]")) {
    const scenarioSelect = workbench.querySelector("[data-lesson-select]");
    const scenarios = [...workbench.querySelectorAll("[data-lesson-scenario]")];
    const quizzes = scenarios.map(scenario => {
      const form = scenario.querySelector("[data-lesson-quiz]");
      const check = form.querySelector("[data-lesson-check]");
      const verdict = form.querySelector("[data-lesson-verdict]");
      const feedback = form.querySelector("[data-lesson-feedback]");

      function clearFeedback() {
        check.disabled = !form.elements.namedItem("prediction").value;
        verdict.textContent = "";
        feedback.hidden = true;
      }

      form.addEventListener("change", clearFeedback);
      form.addEventListener("submit", event => {
        event.preventDefault();
        const prediction = form.elements.namedItem("prediction").value;
        if (!prediction) return;

        verdict.textContent = prediction === form.dataset.answer
          ? "예측이 맞았어요."
          : "예측과 달라요. 아래 해설을 확인해 보세요.";
        feedback.hidden = false;
      });

      return { scenario, form, clearFeedback };
    });

    function showScenario() {
      for (const { scenario, form, clearFeedback } of quizzes) {
        scenario.hidden = scenario.dataset.lessonScenario !== scenarioSelect.value;
        form.reset();
        clearFeedback();
      }
    }

    scenarioSelect.addEventListener("change", showScenario);
    showScenario();
  }
})();