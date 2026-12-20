(() => {
  const id = key => document.getElementById(key);
  const theme = id("theme");
  function applyMode(mode) {
    document.body.dataset.theme = mode;
    theme.textContent = mode === "dark" ? "밝은 화면" : "어두운 화면";
    try { localStorage.setItem("ue-study-theme",mode); } catch {}
  }
  let initial = "light";
  try { initial = localStorage.getItem("ue-study-theme") || initial; } catch {}
  applyMode(initial);
  theme.onclick = () => applyMode(document.body.dataset.theme === "dark" ? "light" : "dark");

  const normalize = value => value.normalize("NFKC").toLowerCase().trim();
  const pages = [];
  function collect(items = [],subject,folder) {
    for(const item of items) {
      const chapterText = (item.chapters || []).map(c => c.title).join(" ");
      pages.push({...item,subject,href:folder+"/"+item.path,
        text:normalize([subject,item.title,item.description,item.keywords,item.category,chapterText].join(" "))});
      if(item.children) collect(item.children,subject,folder);
    }
  }
  collect(window.UE_STUDY_CATALOG,"언리얼","UE");
  collect(window.AI_STUDY_CATALOG,"면접 질문","면접 질문");
  collect(window.aiNotes,"AI","AI");

  function studyTimestamp(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return NaN;
    return Date.parse(value.length === 10 ? value + "T00:00:00+09:00" : value);
  }

  function renderLatestStudy() {
    let latest;
    for (const page of pages) {
      const updateTime = studyTimestamp(page.updatedAt);
      const updated = Number.isFinite(updateTime);
      const date = updated ? page.updatedAt : page.date;
      const timestamp = updated ? updateTime : studyTimestamp(date);
      if (Number.isFinite(timestamp) && (!latest || timestamp > latest.timestamp)) {
        latest = { page, date, timestamp, updated };
      }
    }
    if (!latest) return;

    const { page, date, timestamp, updated } = latest;
    const chapter = updated && page.updatedChapter
      ? page.chapters?.find(item => item.hash === page.updatedChapter)
      : undefined;
    const title = id("latest-title");
    title.textContent = chapter?.title || page.title;
    title.href = chapter ? page.href + "#" + chapter.hash : page.href;
    id("latest-subject").textContent = "최근 공부 내용 · " + page.subject;
    id("latest-status").textContent = updated ? "업데이트" : "등록";
    const time = id("latest-date");
    time.dateTime = date;
    time.textContent = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "Asia/Seoul" }).format(timestamp);
    const summary = id("latest-summary");
    summary.textContent = (updated && page.updateSummary) || page.description || "";
    summary.hidden = !summary.textContent;
    const source = id("latest-source");
    if (chapter) {
      source.textContent = "문서 · " + page.title;
      source.hidden = false;
    }
    id("latest-study").hidden = false;
  }

  renderLatestStudy();
  const buttons = [...document.querySelectorAll(".filters button")];
  function update() {
    const group = buttons.find(b => b.getAttribute("aria-pressed")==="true").textContent;
    const words = normalize(id("query").value).split(/\s+/).filter(Boolean);
    const found = pages.filter(p => (group==="전체"||p.subject===group) && words.every(w=>p.text.includes(w)));
    const pane = id("results");
    pane.replaceChildren();
    id("count").value = found.length+"개";
    if(!found.length) pane.textContent = "일치하는 자료가 없습니다. 선택한 분야나 검색어를 바꿔 보세요.";
    for(const page of found){
      const row=document.createElement("article");
      row.innerHTML="<small></small><div><h3><a></a></h3><p></p></div>";
      row.querySelector("small").textContent=page.subject;
      const link=row.querySelector("a");
      link.textContent=page.title;
      link.href=page.href;
      row.querySelector("p").textContent=page.description;
      pane.append(row);
    }
  }
  for(const button of buttons) button.onclick=()=>{
    for(const other of buttons) other.setAttribute("aria-pressed",String(other===button));
    update();
  };
  id("query").oninput=update;
  update();
})();
