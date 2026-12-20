(() => {
  "use strict";
  const body = document.body;
  const normalized = value => String(value).toLocaleLowerCase("ko").normalize("NFKC").replace(/\s+/g, " ").trim();
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));

  function applyTheme(theme) {
    body.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.textContent = theme === "dark" ? "밝은 화면" : "어두운 화면";
      button.setAttribute("aria-label", theme === "dark" ? "밝은 화면으로 전환" : "어두운 화면으로 전환");
    });
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("ue-study-theme") || "light"; } catch (_) { /* File-origin storage can be unavailable. */ }
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  document.querySelectorAll("[data-theme-toggle]").forEach(button => button.addEventListener("click", () => {
    const theme = body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem("ue-study-theme", theme); } catch (_) { /* Theme still works for this visit. */ }
  }));

  if (body.dataset.page === "catalog") {
    const rootCatalog = window.UE_STUDY_CATALOG || [];
    const catalogPath = body.dataset.catalogPath;
    const items = catalogPath ? rootCatalog.find(item => item.path === catalogPath)?.children || [] : rootCatalog;
    const catalog = [...items].sort((first, second) => Number(Boolean(first.displayLast)) - Number(Boolean(second.displayLast)));
    const input = document.getElementById("catalog-search");
    const grid = document.getElementById("catalog-grid");
    const renderCatalog = () => {
      const tokens = normalized(input.value).split(" ").filter(Boolean);
      const matches = item => {
        const text = normalized(`${item.title} ${item.description} ${item.keywords} ${item.version}`);
        return tokens.every(token => text.includes(token));
      };
      const visible = [];
      for (const item of catalog) {
        const itemMatches = matches(item);
        const children = (item.children || []).filter(child => itemMatches || matches(child));
        if (itemMatches || children.length) visible.push({ item, children });
      }
      grid.innerHTML = visible.map(({ item, children }) => {
        const chapterLinks = item.chapters.map(chapter => `<a href="${escapeHtml(item.path)}#${escapeHtml(chapter.hash)}">${escapeHtml(chapter.title)}</a>`);
        const childLinks = children.map(child => `<a href="${escapeHtml(child.path)}">${escapeHtml(child.title)}</a>`);
        const links = [...chapterLinks, ...childLinks].join("");
        return `<article class="doc-card"><span class="eyebrow">${escapeHtml(item.category)}</span><h2><a href="${escapeHtml(item.path)}">${escapeHtml(item.title)}</a></h2><p>${escapeHtml(item.description)}</p><div class="meta"><span class="badge">${escapeHtml(item.version)}</span><span>${escapeHtml(item.date)}</span></div><div class="doc-links">${links}</div></article>`;
      }).join("");
      document.getElementById("catalog-count").textContent = `${catalog.length}개 항목 중 ${visible.length}개 표시`;
      document.getElementById("catalog-empty").hidden = visible.length !== 0;
    };
    input.addEventListener("input", renderCatalog);
    renderCatalog();
    return;
  }

  const articleInput = document.getElementById("article-search");
  const searchResults = document.getElementById("search-results");
  const searchItems = [...document.querySelectorAll("[data-search]")].map(element => ({
    id: element.id,
    title: element.dataset.title || element.querySelector("h2,h3")?.textContent || element.id,
    keywords: element.dataset.keywords || "",
    text: element.textContent.replace(/\s+/g, " ").trim(),
    term: element.classList.contains("term")
  }));
  function closeSearch() {
    searchResults.hidden = true;
    articleInput.setAttribute("aria-expanded", "false");
  }
  function updateSearch() {
    const query = normalized(articleInput.value);
    if (!query) { closeSearch(); return; }
    const tokens = query.split(" ");
    const results = searchItems.map(item => {
      const title = normalized(item.title);
      const keywords = normalized(item.keywords);
      const text = normalized(item.text);
      if (!tokens.every(token => `${title} ${keywords} ${text}`.includes(token))) return null;
      let score = item.term ? 2 : 0;
      tokens.forEach(token => { if (title.includes(token)) score += 8; if (keywords.includes(token)) score += 3; });
      return { ...item, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    searchResults.replaceChildren();
    const status = document.createElement("p");
    status.textContent = results.length ? `${results.length}개 결과 · Enter로 첫 결과 이동` : "일치하는 내용이 없습니다. 한글 또는 영어 키워드를 바꿔 보세요.";
    searchResults.append(status);
    results.forEach(item => {
      const link = document.createElement("a");
      link.href = `#${item.id}`;
      link.textContent = item.title;
      const excerpt = document.createElement("small");
      excerpt.textContent = item.text.slice(0, 115) + (item.text.length > 115 ? "…" : "");
      link.append(excerpt);
      link.addEventListener("click", closeSearch);
      searchResults.append(link);
    });
    searchResults.hidden = false;
    articleInput.setAttribute("aria-expanded", "true");
  }
  articleInput.addEventListener("input", updateSearch);
  articleInput.addEventListener("keydown", event => {
    if (event.key === "Escape") closeSearch();
    if (event.key === "Enter") {
      const first = searchResults.querySelector("a");
      if (first) { event.preventDefault(); first.click(); }
    }
    if (event.key === "ArrowDown") searchResults.querySelector("a")?.focus();
  });
  searchResults.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeSearch(); articleInput.focus(); }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) closeSearch();
  });
  document.getElementById("print-button").addEventListener("click", () => window.print());
  const tocLinks = [...document.querySelectorAll(".sidebar nav a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) tocLinks.forEach(link => {
        if (link.hash === `#${visible[0].target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: body.dataset.tocMargin || "-110px 0px -55% 0px" });
    document.querySelectorAll("main .section").forEach(section => observer.observe(section));
  }

  if (body.dataset.page !== "gas") return;

  const laneClasses = ["owner", "server", "observer"];
  const lanes = [{ x: 145, title: "소유 클라이언트", sub: "입력 · 예측" }, { x: 470, title: "서버", sub: "검증 · 권한 판정" }, { x: 795, title: "관찰 클라이언트", sub: "복제 결과 표현" }];
  function renderSequence(containerId, title, rows, description) {
    const container = document.getElementById(containerId);
    const height = 118 + rows.length * 69;
    const prefix = containerId.replace(/[^a-zA-Z0-9-]/g, "");
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 ${height}" role="img" aria-labelledby="${prefix}-title ${prefix}-desc"><title id="${prefix}-title">${escapeHtml(title)}</title><desc id="${prefix}-desc">${escapeHtml(description || rows.map(row => row.text).join(". "))}</desc><defs>`;
    laneClasses.forEach((lane, index) => {
      svg += `<marker id="${prefix}-arrow-${index}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" style="fill:var(--${lane})"/></marker>`;
    });
    svg += "</defs>";
    lanes.forEach((lane, index) => {
      svg += `<text x="${lane.x}" y="29" text-anchor="middle" class="lane-title" style="fill:var(--${laneClasses[index]})">${lane.title}</text><text x="${lane.x}" y="51" text-anchor="middle" class="subtext">${lane.sub}</text><line x1="${lane.x}" x2="${lane.x}" y1="69" y2="${height - 18}" class="life-line"/>`;
    });
    rows.forEach((row, index) => {
      const y = 100 + index * 69;
      if (row.from === row.to) {
        const x = lanes[row.from].x;
        svg += `<rect x="${x - 134}" y="${y - 21}" width="268" height="43" rx="6" class="event-box"/><text x="${x}" y="${y - 1}" text-anchor="middle" class="message-label">${escapeHtml(row.text)}</text>`;
        if (row.sub) svg += `<text x="${x}" y="${y + 16}" text-anchor="middle" class="subtext">${escapeHtml(row.sub)}</text>`;
      } else {
        const start = lanes[row.from].x;
        const end = lanes[row.to].x;
        const center = (start + end) / 2;
        svg += `<line x1="${start}" y1="${y + 11}" x2="${end}" y2="${y + 11}" class="${laneClasses[row.from]}-stroke" stroke-width="2"${row.dashed ? ' stroke-dasharray="6 5"' : ""} marker-end="url(#${prefix}-arrow-${row.from})"/><text x="${center}" y="${y - 5}" text-anchor="middle" class="message-label">${escapeHtml(row.text)}</text>`;
        if (row.sub) svg += `<text x="${center}" y="${y + 30}" text-anchor="middle" class="subtext">${escapeHtml(row.sub)}</text>`;
      }
    });
    container.innerHTML = svg + "</svg>";
  }

  renderSequence("activation-diagram", "Local Predicted 활성화와 확정", [
    { from: 0, to: 0, text: "입력 · 로컬 조건 확인", sub: "Prediction Key 생성" },
    { from: 0, to: 1, text: "활성화 요청 + Key" },
    { from: 0, to: 0, text: "승인 전 GA 예측 실행", sub: "몽타주 · 지원되는 비용·쿨다운" },
    { from: 1, to: 1, text: "서버 상태로 활성화 검사" },
    { from: 1, to: 0, text: "허용이면 승인 / 불가면 거절" },
    { from: 1, to: 2, text: "허용된 공격의 몽타주·Cue", sub: "관찰자는 전달받은 표현 실행" },
    { from: 1, to: 0, text: "효과·Attribute·Key 확인 정보", sub: "승인 RPC와 별도로 도착 가능" },
    { from: 0, to: 0, text: "예측 상태와 서버 상태 정합" }
  ]);
  renderSequence("melee-diagram", "근거리 공격의 서버 판정", [
    { from: 0, to: 0, text: "입력 · 검 공격 즉시 예측" },
    { from: 0, to: 1, text: "능력 활성화 요청" },
    { from: 1, to: 1, text: "조건 검사 · Commit · 몽타주" },
    { from: 1, to: 2, text: "공격 몽타주·연출 전파" },
    { from: 1, to: 1, text: "서버 공격 유효 구간", sub: "Sweep · 같은 공격 내 중복 제외" },
    { from: 1, to: 1, text: "검증한 대상에 피해 GE 적용" },
    { from: 1, to: 0, text: "Health 변화 · 피격 Cue" },
    { from: 1, to: 2, text: "관련 상태 변화 · 피격 Cue" },
    { from: 1, to: 1, text: "판정 닫기 · GA 종료" }
  ]);
  renderSequence("projectile-diagram", "발사체 공격의 동기화", [
    { from: 0, to: 0, text: "시전 몽타주 즉시 예측" },
    { from: 0, to: 1, text: "활성화 요청 / 조준 TargetData", sub: "활성화와 타깃 정보는 별도 전달 단계" },
    { from: 1, to: 1, text: "활성화·조준 데이터 검증" },
    { from: 0, to: 0, text: "선택: 시각용 예측 탄환", sub: "피해 없음 · 서버 탄환과 별개" },
    { from: 1, to: 1, text: "서버 발사 시점 · 실제 Actor 생성" },
    { from: 1, to: 0, text: "실제 Actor 복제 / Shot ID 연결", dashed: true, sub: "시각 탄환 교체·정리는 프로젝트 구현" },
    { from: 1, to: 2, text: "실제 발사체 Actor·이동 복제" },
    { from: 1, to: 1, text: "서버 충돌 · 피해 GE · 폭발" },
    { from: 1, to: 0, text: "최종 상태·명중 연출" },
    { from: 1, to: 2, text: "최종 상태·명중 연출" }
  ]);

  const skillInput = document.getElementById("sim-skill");
  const outcomeInput = document.getElementById("sim-outcome");
  const rttInput = document.getElementById("sim-rtt");
  function updateSimulator() {
    const rtt = Number(rttInput.value);
    const oneWay = rtt / 2;
    const projectile = skillInput.value === "projectile";
    const rejected = outcomeInput.value === "rejected";
    document.getElementById("sim-rtt-output").value = `${rtt} ms`;
    const rows = [];
    const add = (time, from, to, text, sub) => rows.push({ time, from, to, text, sub, order: rows.length });
    add(0, 0, 0, "t=0 ms · 입력 · 예측 시작", "몽타주 · 지원되는 비용·쿨다운");
    add(oneWay, 0, 1, `t=${oneWay} ms · 요청 도착`, "편도 지연 = RTT / 2");
    if (rejected) {
      add(oneWay, 1, 1, `t=${oneWay} ms · 서버 활성화 거절`, "서버 자원 부족 · 실제 공격 없음");
      const localEventTime = projectile ? 200 : 180;
      if (localEventTime < rtt) add(localEventTime, 0, 0, `t=${localEventTime} ms · 로컬 ${projectile ? "시각 탄환 생성" : "휘두르기 표현"}`, projectile ? "선택적 구현 · 피해 없음" : "아직 거절 소식을 모르는 상태");
      add(rtt, 1, 0, `t=${rtt} ms · 거절 통지 도착`);
      add(rtt, 0, 0, `t=${rtt} ms · 예측 효과 정리`, projectile ? "시각 탄환은 별도로 정리" : "GAS 지원 경로 + 수동 연출 정리");
      document.getElementById("sim-detail").textContent = `내 입력 반응은 즉시지만 거절 소식은 이 모델에서 ${rtt}ms 뒤에 옵니다. 서버의 실제 피해는 발생하지 않습니다. 승인 후 취소·환불과는 다른 상황입니다.`;
    } else {
      add(oneWay, 1, 1, `t=${oneWay} ms · 서버 승인·GA 시작`);
      add(rtt, 1, 0, `t=${rtt} ms · 승인 도착`, "효과·Attribute의 복제 완료와는 구분");
      add(rtt, 1, 2, `t=${rtt} ms · 공격 표현 도착`);
      if (projectile) {
        add(200, 0, 0, "t=200 ms · 시각 탄환 발사", "선택적 예측 구현 · 피해 없음");
        add(200 + oneWay, 1, 1, `t=${200 + oneWay} ms · 실제 탄환 생성`);
        add(200 + rtt, 1, 0, `t=${200 + rtt} ms · 실제 탄환 수신`, "Shot ID 등으로 연결 · 시각 정합");
        add(200 + rtt, 1, 2, `t=${200 + rtt} ms · 탄환 수신`);
        add(500 + oneWay, 1, 1, `t=${500 + oneWay} ms · 명중·피해 확정`, "예시: 서버 비행 시간 300 ms");
        add(500 + rtt, 1, 2, `t=${500 + rtt} ms · 피해·폭발 수신`, "소유자에도 관련 상태가 전파됨");
        document.getElementById("sim-detail").textContent = `시각 탄환은 t=200ms에 즉시 발사할 수 있지만, 서버 탄환은 t=${200 + oneWay}ms에 생성됩니다. 소유자가 실제 Actor를 받는 예시 시점은 t=${200 + rtt}ms입니다. 두 Actor의 정합은 추가 구현입니다.`;
      } else {
        add(180, 0, 0, "t=180 ms · 내 공격 구간 표현");
        add(180 + oneWay, 1, 1, `t=${180 + oneWay} ms · 서버 Sweep·피해`, "예시: 구간 시작에 대상 적중");
        add(180 + rtt, 1, 0, `t=${180 + rtt} ms · 피해 결과 수신`);
        add(180 + rtt, 1, 2, `t=${180 + rtt} ms · 피격 표현 수신`);
        document.getElementById("sim-detail").textContent = `내 공격 구간 표현은 t=180ms, 서버 판정은 t=${180 + oneWay}ms입니다. 이 예시에서 결과 수신은 t=${180 + rtt}ms이며, 서버가 보는 위치와 내 화면의 위치 차이는 별도의 명중 보정 문제입니다.`;
      }
    }
    rows.sort((a, b) => a.time - b.time || a.order - b.order);
    renderSequence("sim-diagram", `${projectile ? "화염구" : "근거리"} RTT ${rtt}ms · ${rejected ? "거절" : "허용"}`, rows);
  }
  [skillInput, outcomeInput, rttInput].forEach(input => input.addEventListener("input", updateSimulator));
  updateSimulator();
})();
