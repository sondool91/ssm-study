(() => {
  "use strict";

  const stageSelector = "[data-study-stage]";
  const stages = [...document.querySelectorAll(stageSelector)];
  if (!stages.length) return;
  const links = [...document.querySelectorAll("[data-stage-link]")];
  const tablesOfContents = [...document.querySelectorAll("[data-stage-toc]")];
  let activeStage;

  function showStageForHash() {
    const target = document.getElementById(window.location.hash.slice(1));
    const stage = target?.closest(stageSelector) || (target ? activeStage : null) || stages[0];
    const stageChanged = stage !== activeStage;
    activeStage = stage;

    stages.forEach(section => { section.hidden = section !== stage; });
    links.forEach(link => {
      if (link.hash === `#${stage.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    tablesOfContents.forEach(nav => { nav.hidden = nav.dataset.stageToc !== stage.id; });

    if (stageChanged && target && stage.contains(target)) {
      requestAnimationFrame(() => {
        if (activeStage === stage && window.location.hash === `#${target.id}`) target.scrollIntoView();
      });
    }
  }

  showStageForHash();
  window.addEventListener("hashchange", showStageForHash);
})();
