(() => {
  "use strict";

  const body = document.body;
  const normalize = value => String(value).normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g, " ").trim();
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));

  function applyTheme(theme) {
    body.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.textContent = theme === "dark" ? "밝은 화면" : "어두운 화면";
      button.setAttribute("aria-label", theme === "dark" ? "밝은 화면으로 전환" : "어두운 화면으로 전환");
    });
  }

  let initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try {
    const savedTheme = localStorage.getItem("ai-study-theme");
    if (savedTheme === "light" || savedTheme === "dark") initialTheme = savedTheme;
  } catch (_) { /* File-origin storage may be disabled by the browser. */ }
  applyTheme(initialTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach(button => button.addEventListener("click", () => {
    const theme = body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem("ai-study-theme", theme); } catch (_) { /* The current page can still change its theme. */ }
  }));

  if (body.dataset.page === "catalog") {
    const catalog = window.AI_STUDY_CATALOG || [];
    const input = document.getElementById("catalog-search");
    const grid = document.getElementById("catalog-grid");

    function renderCatalog() {
      const tokens = normalize(input.value).split(" ").filter(Boolean);
      const visible = catalog.filter(item => tokens.every(token => normalize(`${item.title} ${item.category} ${item.description} ${item.keywords} ${item.chapters.map(chapter => chapter.title).join(" ")}`).includes(token)));
      grid.innerHTML = visible.map(item => `<article class="doc-card"><span class="eyebrow">${escapeHtml(item.category)}</span><h2><a href="${escapeHtml(item.path)}">${escapeHtml(item.title)}</a></h2><p>${escapeHtml(item.description)}</p><div class="meta"><span>${escapeHtml(item.label)}</span><span>${escapeHtml(item.date)}</span></div><div class="doc-links">${item.chapters.map(chapter => `<a href="${escapeHtml(item.path)}#${escapeHtml(chapter.hash)}">${escapeHtml(chapter.title)}</a>`).join("")}</div></article>`).join("");
      document.getElementById("catalog-count").textContent = `${catalog.length}개 문서 중 ${visible.length}개 표시`;
      document.getElementById("catalog-empty").hidden = visible.length !== 0;
    }

    input.addEventListener("input", renderCatalog);
    renderCatalog();
    return;
  }

  if (body.dataset.page === "glossary") {
    const input = document.getElementById("glossary-search");
    const group = document.getElementById("glossary-group");
    const count = document.getElementById("glossary-count");
    const empty = document.getElementById("glossary-empty");
    const rows = [...document.querySelectorAll("#glossary-rows tr")].map(row => ({
      row, group: row.dataset.group, label: row.querySelector(".glossary-group span"),
      text: normalize(row.textContent + " " + (row.dataset.aliases || ""))
    }));

    for (const name of new Set(rows.map(item => item.group))) {
      group.add(new Option(name, name));
    }

    function filterGlossary() {
      const tokens = normalize(input.value).split(" ").filter(Boolean);
      let visible = 0;
      let previousGroup = null;
      for (const item of rows) {
        const matches = (!group.value || item.group === group.value) && tokens.every(token => item.text.includes(token));
        item.row.hidden = !matches;
        if (!matches) continue;
        const firstInGroup = item.group !== previousGroup;
        item.label.classList.toggle("sr-only", !firstInGroup);
        item.row.classList.toggle("glossary-divider", firstInGroup && previousGroup !== null);
        previousGroup = item.group;
        visible++;
      }
      count.textContent = `${visible}개 표시 · 전체 ${rows.length}개`;
      empty.hidden = visible !== 0;
    }

    input.addEventListener("input", filterGlossary);
    group.addEventListener("change", filterGlossary);
    document.getElementById("glossary-controls").hidden = false;
    count.hidden = false;
    filterGlossary();
    return;
  }

  const searchInput = document.getElementById("article-search");
  const searchResults = document.getElementById("search-results");
  const searchItems = [...document.querySelectorAll("[data-search]")].map(element => ({
    id: element.id,
    title: element.dataset.title || element.querySelector("h2,h3").textContent,
    keywords: element.dataset.keywords || "",
    text: element.textContent.replace(/\s+/g, " ").trim(),
    term: element.matches(".term, .glossary-entry")
  }));

  function revealAncestors(target) {
    let changed = false;
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS" && !parent.open) {
        parent.open = true;
        changed = true;
      }
    }
    return changed;
  }

  function revealHashTarget() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (target && revealAncestors(target)) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }

  window.addEventListener("hashchange", revealHashTarget);
  revealHashTarget();

  function closeSearch() {
    searchResults.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
  }

  function updateSearch() {
    const tokens = normalize(searchInput.value).split(" ").filter(Boolean);
    if (!tokens.length) {
      closeSearch();
      return;
    }

    const matches = searchItems.map(item => {
      const title = normalize(item.title);
      const keywords = normalize(item.keywords);
      const text = normalize(item.text);
      if (!tokens.every(token => `${title} ${keywords} ${text}`.includes(token))) return null;
      let score = item.term ? 2 : 0;
      tokens.forEach(token => {
        if (title.includes(token)) score += 8;
        if (keywords.includes(token)) score += 3;
      });
      return { ...item, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);

    searchResults.replaceChildren();
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    status.textContent = matches.length ? `${matches.length}개 결과${matches.length > 8 ? " 중 상위 8개 표시" : ""} · Enter로 첫 결과 이동` : "일치하는 내용이 없습니다. 한글 또는 영어 키워드를 바꿔 보세요.";
    searchResults.append(status);

    matches.slice(0, 8).forEach(item => {
      const link = document.createElement("a");
      link.href = `#${item.id}`;
      link.textContent = item.title;
      const excerpt = document.createElement("small");
      excerpt.textContent = item.text.slice(0, 105) + (item.text.length > 105 ? "…" : "");
      link.append(excerpt);
      link.addEventListener("click", () => {
        closeSearch();
        const target = document.getElementById(item.id);
        revealAncestors(target);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
      searchResults.append(link);
    });
    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  }

  searchInput.addEventListener("input", updateSearch);
  searchInput.addEventListener("focus", () => { if (searchInput.value) updateSearch(); });
  searchInput.addEventListener("keydown", event => {
    if (event.key === "Escape") closeSearch();
    if (event.key === "Enter") {
      const first = searchResults.querySelector("a");
      if (first) { event.preventDefault(); first.click(); }
    }
    if (event.key === "ArrowDown") {
      const first = searchResults.querySelector("a");
      if (first && !searchResults.hidden) { event.preventDefault(); first.focus(); }
    }
  });
  searchResults.addEventListener("keydown", event => {
    if (event.key === "Escape") { searchInput.focus(); closeSearch(); }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) closeSearch();
  });

  document.getElementById("print-button").addEventListener("click", () => window.print());
  let closedDetails = [];
  window.addEventListener("beforeprint", () => {
    closedDetails = [...document.querySelectorAll("details:not([open])")];
    closedDetails.forEach(item => { item.open = true; });
  });
  window.addEventListener("afterprint", () => {
    closedDetails.forEach(item => { item.open = false; });
    closedDetails = [];
  });

  const tocLinks = [...document.querySelectorAll(".sidebar nav a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      tocLinks.forEach(link => {
        if (link.hash === `#${visible[0].target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-130px 0px -45% 0px" });
    document.querySelectorAll("main .section").forEach(section => observer.observe(section));
  }
})();
