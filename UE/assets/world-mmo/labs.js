(() => {
  "use strict";
  const byId = key => document.getElementById("mmo-" + key);
  const speed = byId("speed");
  const latency = byId("latency");
  function showDistance() {
    const distance = Number(speed.value) * Number(latency.value);
    const metresPerSecond = speed.value + "m/s";
    const seconds = latency.value + "초";
    byId("speed-value").textContent = metresPerSecond;
    byId("time-value").textContent = seconds;
    speed.setAttribute("aria-valuetext", metresPerSecond);
    latency.setAttribute("aria-valuetext", seconds);
    byId("distance").querySelector(".mmo-track span").style.width = distance / 3 + "%";
    byId("result").textContent = metresPerSecond + " × " + seconds + " = " + distance + "m 이동";
  }
  speed.addEventListener("input", showDistance);
  latency.addEventListener("input", showDistance);
  byId("reset").addEventListener("click", () => {
    speed.value = speed.defaultValue;
    latency.value = latency.defaultValue;
    showDistance();
  });
  showDistance();
  byId("distance").hidden = false;

  function sampleSelector(name, show) {
    const lab = byId(name);
    const choices = lab.querySelectorAll(".mmo-buttons button");
    function select(index) {
      choices.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      show(index);
    }
    choices.forEach((button, index) => button.addEventListener("click", () => select(index)));
    select(0);
    lab.hidden = false;
  }

  const markets = [
    [85, 55, "요구량은 예산 안에 있습니다. 목표의 55%가 들어왔습니다. 5초 뒤에도 이 상태인지 확인합니다."],
    [85, 100, "요구량은 같고 밉 로딩이 끝났습니다. 간판도 선명해졌다면 입장 직후의 읽기와 전송 시간을 살펴봅니다."],
    [120, 100, "선택된 목표는 다 불러왔지만 원래 요구량은 예산보다 20% 큽니다. 고해상도 에셋의 점유량과 예산을 확인합니다."]
  ];
  sampleSelector("pool", index => {
    const [required, wanted, hint] = markets[index];
    const bars = byId("pool").querySelectorAll(".mmo-meters i");
    bars[0].style.width = required / 1.25 + "%";
    bars[0].classList.toggle("over", required > 100);
    bars[1].style.width = wanted + "%";
    byId("required").textContent = required + "%";
    byId("wanted").textContent = wanted + "%";
    byId("pool-hint").textContent = hint;
  });

  const stops = [
    ["Frame 23ms · Game 7ms · Draw 8ms · GPU 22ms", "GPU가 약 16.7ms의 목표 시간을 넘었습니다. 같은 시점에서 그림자 패스와 풀의 변형 비용을 확인합니다.", "foliage", "06 숲의 바람과 밀도"],
    ["최장 Frame 81ms · Game 78ms · Draw 10ms · GPU 12ms", "시장 진입 순간 게임 스레드가 깁니다. 해당 프레임에 동기 대기, 대량 등록, GC 중 무엇이 겹쳤는지 봅니다.", "loading", "09 비동기 로딩과 GC"],
    ["클라이언트 Frame 14ms · 늦게 합류한 C에게만 성문이 닫혀 보임", "화면 시간은 목표 안입니다. C가 받은 최신 속성, 원거리 요약, 원본 셀로 전환할 때의 상태 재적용을 확인합니다.", "network", "10 서버 월드 동기화"]
  ];
  sampleSelector("stop", index => {
    const [sample, inspect, hash, label] = stops[index];
    byId("sample").textContent = sample;
    byId("inspect").textContent = inspect;
    byId("review").setAttribute("href", "#mmo-" + hash);
    byId("review").textContent = label + "로 돌아가기";
  });
})();

(() => {
  "use strict";
  const lab = document.getElementById("timber-lab");
  if (!lab) return;
  const phases = [
    ["Standing", "나무 ISM", "벌목 가능", "보상 전"],
    ["Chopping", "벌목 액터", "줄기 타격 판정", "A가 선점"],
    ["Stump", "그루터기 ISM", "줄기 충돌 해제", "보상 1회 · 복구 대기"],
    ["Standing", "나무 ISM", "충돌과 상호작용 복원", "5분 후 · 다시 채집 가능"]
  ];
  function renderTimber() {
    const phase = Number(lab.querySelector('input[name="timber-phase"]:checked').value);
    const view = lab.querySelector('input[name="timber-view"]:checked').value;
    const [state, visual, action, reward] = phases[phase];
    const show = (key, value) => { document.getElementById("timber-" + key).textContent = value; };
    show("state", state);
    show("count", reward);
    show("a", visual);
    show("near", action);
    if (view === "away") {
      show("b", "표시 없음");
      show("far", "현재 구역 미로드");
      show("hint", "이 예시에서 B는 구역 상태를 아직 수신하지 않습니다. 다시 들어올 때 최신 상태를 받아 042를 표시합니다.");
    } else if (phase === 1 && view === "far") {
      show("b", "나무 ISM");
      show("far", "벌목 중 · 액터 생략");
      show("hint", "A는 042의 액터를 보고, B는 같은 나무의 인스턴스를 봅니다. ③ 그루터기를 선택하면 B도 벌목 결과를 받습니다.");
    } else {
      show("b", visual);
      show("far", phase === 1 ? "복제 액터 도착" : "최신 자원 상태 적용");
      show("hint", [
        "아직 042를 선택한 사람이 없습니다. 041과 043도 나무 인스턴스입니다.",
        "두 사람이 같은 벌목 액터의 복제본을 봅니다. 서버에서 선점한 대상은 042 하나이고 B는 중복 보상을 받을 수 없습니다.",
        "액터가 없었던 B도 최신 Stump 상태만 받으면 042의 나무를 그루터기로 바꿀 수 있습니다. 041과 043은 그대로입니다.",
        "서버가 복구 시각을 확인해 새 버전의 Standing 상태를 보냅니다. 042의 그루터기가 나무로 돌아옵니다."
      ][phase]);
    }
  }
  lab.addEventListener("change", renderTimber);
  renderTimber();
  lab.hidden = false;
})();
