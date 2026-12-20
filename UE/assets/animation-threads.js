(() => {
  "use strict";

  const controls = document.getElementById("thread-controls");
  const pathResult = document.getElementById("path-result");
  const conditionResult = document.getElementById("condition-result");
  const routes = {
    montage: "몽타주 재생을 관리하는 동안에도 슬롯의 포즈 평가는 워커에서 가능합니다.",
    sequence: "재생 시점을 정하는 일이 ②로 옮겨갑니다. 일반 알림 콜백은 계속 게임 스레드에서 실행됩니다.",
    dynamic: "시퀀스를 인자로 받지만 임시 몽타주를 생성하므로 ①의 재생 관리가 유지됩니다."
  };
  const conditions = {
    normal: "두 단계 모두 병렬 실행 조건을 만족합니다. 일반적인 메시 틱을 가정합니다.",
    only: "Montages Only에서는 몽타주 진행 중 변위를 얻을 수 있어 이 요청만으로 그래프 갱신이 강제되지 않습니다.",
    all: "Everything에서 이동에 쓸 변위가 즉시 필요하므로 ②는 게임 스레드가 맡습니다. ③은 여전히 워커에서 실행할 수 있습니다.",
    noUpdate: "a.ParallelAnimUpdate = 0이면 ②를 즉시 실행합니다. a.ParallelAnimEvaluation = 1이므로 ③은 병렬 실행할 수 있습니다.",
    noEval: "a.ParallelAnimEvaluation = 0은 ③의 병렬 평가와 ②의 병렬 갱신을 모두 막습니다."
  };

  function describePhase(id, canUseWorker, text) {
    const phase = document.getElementById(id);
    phase.dataset.thread = canUseWorker ? "worker" : "game";
    phase.querySelector(".thread").textContent = canUseWorker ? "워커 가능" : "게임 스레드";
    phase.querySelector("p").textContent = text;
  }

  function updateDiagram() {
    const route = controls.elements.namedItem("path").value;
    const scenario = controls.elements.namedItem("scenario").value;
    const isSequence = route === "sequence";
    const canEvaluate = scenario !== "noEval";
    const canUpdate = canEvaluate && scenario !== "all" && scenario !== "noUpdate";

    describePhase("phase-control", false, isSequence
      ? "속도 등 공통 입력을 준비합니다. 이 클립의 시간은 ②에서 진행합니다."
      : "몽타주 위치를 0.32초로 진행하고 분기점을 확인합니다.");
    describePhase("phase-update", canUpdate, isSequence
      ? "플레이어의 시간을 0.32초로 진행하고 지난 구간의 알림을 수집합니다."
      : "슬롯이 전달받은 몽타주 상태로 혼합 비율을 구합니다.");
    describePhase("phase-eval", canEvaluate, isSequence
      ? "시퀀스에서 0.32초의 손목 자세를 읽어 그래프로 보냅니다."
      : "트랙에서 0.32초의 손목 자세를 읽고 필요하면 기본 자세와 섞습니다.");

    pathResult.textContent = route === "montage" && !canEvaluate
      ? "이 설정에서는 몽타주 재생 관리와 포즈 평가가 모두 게임 스레드에 남습니다."
      : routes[route];
    conditionResult.textContent = isSequence && scenario === "only"
      ? "Montages Only에서는 일반 시퀀스의 변위를 이동에 쓰지 않습니다. 즉시 요청을 가정해도 Everything 조건은 성립하지 않습니다."
      : conditions[scenario];
  }

  controls.addEventListener("change", updateDiagram);
  controls.hidden = false;
  updateDiagram();
})();

(() => {
  const choices = document.getElementById("crowd-options");
  const formation = document.getElementById("formation");
  const key = document.getElementById("crowd-key");
  const examples = {
    mass: {
      heading: "클라이언트가 받는 표현을 바꿉니다",
      groups: [["primary", 2, "실제 Pawn"], ["instance", 28, "경량 메시 인스턴스"]],
      note: "서버의 병사 30명 중 이 관찰자에게 중요한 2명은 Pawn으로 복제합니다. 나머지 28명은 경량 엔티티로 전달합니다. 다른 관찰자에게는 다른 병사가 선택될 수 있습니다."
    },
    uro: {
      heading: "세부 수준별로 정해 둔 간격을 적용합니다",
      groups: [["primary", 2, "매 프레임 · 60Hz"], ["slower", 28, "3프레임에 한 번 · 20Hz"]],
      note: "초당 60프레임에서 근거리 120회와 원거리 560회, 총 680회 포즈를 새로 계산합니다. 건너뛴 구간은 보간할 수 있고 재생 속도는 유지됩니다."
    },
    light: {
      heading: "시간이 충분하면 먼 병사도 매번 갱신합니다",
      groups: [["primary", 30, "매 프레임 갱신"]],
      note: "예산은 1ms입니다. 한 명당 게임 스레드 비용이 평균 0.025ms라면 30명은 0.75ms이므로 모두 매 프레임 갱신할 수 있습니다."
    },
    busy: {
      heading: "시간이 부족하면 중요도순으로 배분합니다",
      groups: [["primary", 12, "매 프레임 · 근접 2명 포함"], ["blend", 4, "갱신 간격을 늘리고 보간"], ["slower", 14, "보간 없이 갱신 빈도 감소"]],
      note: "한 명당 0.05ms라면 전원 매 프레임 갱신에 1.5ms가 필요합니다. 1ms를 목표로 중요도가 낮은 병사부터 갱신 횟수를 줄이는 계산 예시입니다."
    }
  };

  function createSoldierIcon() {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 28 38");
    const shape = document.createElementNS(icon.namespaceURI, "use");
    shape.setAttribute("href", "#soldier");
    icon.append(shape);
    return icon;
  }

  const soldiers = [];
  for (const [squad, count] of [["near-squad", 2], ["far-squad", 28]]) {
    const container = document.getElementById(squad);
    for (let i = 0; i < count; i++) {
      const icon = createSoldierIcon();
      container.prepend(icon);
      soldiers.push(icon);
    }
  }

  function showPolicy() {
    const current = examples[choices.querySelector("input:checked").value];
    document.getElementById("crowd-heading").textContent = current.heading;
    document.getElementById("crowd-explanation").textContent = current.note;
    key.replaceChildren();
    let index = 0;
    for (const [group, count, label] of current.groups) {
      for (let i = 0; i < count; i++) {
        soldiers[index++].setAttribute("class", group);
      }
      const entry = document.createElement("li");
      entry.className = group;
      entry.textContent = count + "명 · " + label;
      key.append(entry);
    }
  }

  choices.addEventListener("change", showPolicy);
  showPolicy();
  choices.hidden = false;
  formation.hidden = false;

  const raid = document.getElementById("raid-lab");
  const join = document.getElementById("raid-join");
  const units = raid.querySelectorAll(".raid-unit");
  const policies = {
    separate: {
      label: "AnimInstance", grouped: false, instanced: false,
      note: "시작 위치만 세 종류입니다. 각자 걷기를 계산하고 각자의 메시를 그립니다."
    },
    leader: {
      label: "리더", grouped: true, instanced: false,
      note: "Animation Sharing으로 리더 3개의 걷기 포즈를 공유합니다. 각 병사의 몸을 그리는 컴포넌트는 그대로입니다."
    },
    tracks: {
      label: "트랙", grouped: false, instanced: true,
      note: "한 컴포넌트에 모아도 각자 트랙을 만들면 재생 상태는 병사 수만큼 남습니다. 기본 Mass 시퀀스 경로와 같은 배정 방식입니다."
    },
    shared: {
      label: "트랙", grouped: true, instanced: true,
      note: "A·B·C마다 트랙을 하나씩 만들고 각 줄의 병사가 같은 번호를 참조합니다. 위치와 방향은 병사마다 다릅니다."
    }
  };

  const third = createSoldierIcon();
  third.classList.add("raid-third");
  units.forEach((unit, index) => {
    const fixed = index === 3 ? 2 : 9;
    for (let i = 0; i < fixed; i++) unit.append(createSoldierIcon());
  });

  function showRaid() {
    const policy = policies[raid.querySelector('input[name="raid-mode"]:checked').value];
    const near = join.checked ? 3 : 2;
    const far = 30 - near;
    units[join.checked ? 3 : 0].append(third);
    units.forEach((unit, index) => {
      const count = unit.childElementCount;
      const source = index === 3 ? "개별 재생" : policy.label + " " + (policy.grouped ? 1 : count) + "개";
      unit.nextElementSibling.textContent = count + "명 · " + source;
    });
    document.getElementById("raid-split").textContent =
      "근접전 " + near + "명은 개별 AnimInstance로 처리합니다. 원거리 " + far + "명은 A " + (far - 18) + "명, B 9명, C 9명입니다.";
    document.getElementById("raid-poses").textContent = policy.label + " " + (policy.grouped ? 3 : far) + "개";
    document.getElementById("raid-meshes").textContent = policy.instanced ? "인스턴스 컴포넌트 1개" : "일반 컴포넌트 " + far + "개";
    document.getElementById("raid-effect").textContent = policy.note +
      (join.checked ? " 3번 병사만 개별 공격을 시작하고 A의 나머지 9명은 계속 걷습니다." : "");
  }

  raid.addEventListener("change", showRaid);
  showRaid();
  raid.hidden = false;
})();

(() => {
  const lab = document.getElementById("phase-lab");
  const time = document.getElementById("walk-time");
  const clocks = document.getElementById("phase-clocks");
  const groupStarts = [0, 30, 60];
  const assignments = "ABCABAACBBACACBAABCCBACBBAACBA";
  const dials = Array.from(assignments, (letter, index) => {
    const dial = document.createElement("span");
    clocks.append(dial);
    return { dial, group: letter.charCodeAt(0) - 65, offset: (index * 37) % 100 };
  });
  const readings = {
    one: "리더 1개 · 30명이 하나의 자세를 따라갑니다.",
    three: "리더 3개 · A, B, C는 서로 다른 시점에서 시작합니다. 같은 글자끼리 발이 맞습니다.",
    sync: "개별 트랙 30개 · 모두 0초에서 같은 속도로 시작했으므로 발이 맞습니다.",
    offset: "개별 트랙 30개 · 각자 다른 시작 위치를 지정했습니다. 재생 속도는 같습니다."
  };

  function showWalk() {
    const mode = lab.querySelector("input:checked").value;
    const elapsed = time.valueAsNumber;
    const seconds = (elapsed / 100).toFixed(2) + "초";
    time.setAttribute("aria-valuetext", seconds);
    document.getElementById("walk-elapsed").value = seconds;
    let left = 0;
    let right = 0;
    const phases = new Set();
    for (const [index, soldier] of dials.entries()) {
      const { dial, group, offset } = soldier;
      const leader = mode === "three" ? group : 0;
      const start = mode === "offset" ? offset : groupStarts[leader];
      const phase = (elapsed + start) % 100;
      phases.add(phase);
      if (phase === 0) left++;
      if (phase === 50) right++;
      dial.textContent = mode === "three" || mode === "one" ? "ABC"[leader] : index + 1;
      dial.dataset.contact = phase === 0 ? "left" : phase === 50 ? "right" : "";
      dial.style.setProperty("--phase", phase / 100 + "turn");
      dial.title = "병사 " + (index + 1) + " · 클립 " + (phase / 100).toFixed(2) + "초";
    }
    document.getElementById("pose-result").textContent = readings[mode];
    document.getElementById("pose-count").textContent = "서로 다른 재생 위치 " + phases.size + "개　·　지금 닿는 왼발 " + left + "명, 오른발 " + right + "명";
  }
  time.addEventListener("input", showWalk);
  lab.querySelector("fieldset").addEventListener("change", showWalk);
  showWalk();
  lab.hidden = false;
})();

(() => {
  const lab = document.getElementById("gear-lab");
  const groups = document.getElementById("helm-groups");
  const uniform = document.getElementById("gear-uniform");

  function showEquipment() {
    const types = Number(lab.querySelector("input[name=gear-mode]:checked").value);
    const perType = 28 / types;
    groups.replaceChildren();
    for (let shape = 0; shape < types; shape++) {
      const row = document.createElement("div");
      const title = document.createElement("b");
      title.textContent = "투구 " + "ABCD"[shape] + " · " + perType + "명";
      row.append(title);
      for (let i = 0; i < perType; i++) {
        const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        icon.setAttribute("viewBox", "0 0 48 48");
        const helmet = document.createElementNS(icon.namespaceURI, "use");
        helmet.setAttribute("href", "#helm-" + shape);
        icon.append(helmet);
        const hue = uniform.checked ? 215 : ((shape * perType + i) * 53) % 360;
        icon.style.color = "hsl(" + hue + " 68% 58%)";
        row.append(icon);
      }
      groups.append(row);
    }
    document.getElementById("gear-count").textContent =
      "몸통 1묶음 + 투구 " + types + "묶음 = 총 " + (types + 1) + "묶음";
    const palette = uniform.checked ? "한 가지 색" : "28가지 색";
    document.getElementById("gear-reason").textContent =
      palette + "으로 칠했습니다. " + (types === 1
        ? "28명이 같은 투구 메시와 재질을 사용하므로 색상 데이터만 바뀝니다."
        : "투구 모양이 달라 7명씩 나눕니다. 색을 하나로 맞춰도 네 종류의 메시가 필요합니다.");
  }

  lab.addEventListener("change", showEquipment);
  showEquipment();
  lab.hidden = false;
})();

(() => {
  const lab = document.getElementById("sleeve-lab");
  const bend = document.getElementById("elbow-angle");
  const views = lab.querySelectorAll("svg");

  function showSleeve() {
    const radians = bend.valueAsNumber * Math.PI / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const pivotX = 145;
    const pivotY = 138;
    const wristX = pivotX + 118 * cos;
    const wristY = pivotY - 118 * sin;
    const angle = bend.value + "°";
    document.getElementById("elbow-output").value = angle;
    bend.setAttribute("aria-valuetext", angle);

    views.forEach((view, index) => {
      function vertex(x, y) {
        const weight = index === 0 ? 0 : Math.max(0, Math.min(1, (x + 40) / 80));
        const dx = x * cos + y * sin - x;
        const dy = y * cos - x * sin - y;
        return [pivotX + x + dx * weight, pivotY + y + dy * weight].join(",");
      }
      const edges = [-108, -82, -56, -40, -30, -20, -10, 0, 10, 20, 30, 40, 62, 84, 98, 104]
        .map(x => {
          const radius = 16 - x * 0.035;
          return [vertex(x, -radius), vertex(x, radius)];
        });
      const top = edges.map(pair => pair[0]);
      const bottom = edges.map(pair => pair[1]).reverse();
      view.querySelector(".sleeve-cloth").setAttribute("d", "M" + [...top, ...bottom].join(" L") + " Z");
      view.querySelector(".sleeve-seams").setAttribute("d", edges.map(([a,b]) => "M" + a + " L" + b).join(" "));
      view.querySelector(".sleeve-bones").setAttribute("d", "M26 138 H145 L" + wristX + " " + wristY);
      const wrist = view.querySelector(".sleeve-wrist");
      wrist.setAttribute("cx", wristX);
      wrist.setAttribute("cy", wristY);
    });
  }

  bend.addEventListener("input", showSleeve);
  showSleeve();
  lab.hidden = false;
})();

(() => {
  const lab = document.getElementById("merge-lab");
  const variants = document.getElementById("merge-variants");
  const lines = lab.querySelectorAll(".merge-line");
  const presets = lab.querySelectorAll("[data-variants]");

  function showMerge() {
    const outfits = variants.valueAsNumber;
    const tops = Math.min(outfits, 4);
    const bottoms = Math.min(outfits, 7);
    const parts = 1 + tops + bottoms;
    const draws = [parts, outfits * 3, outfits];
    const label = outfits + "종";
    document.getElementById("merge-value").value = label;
    variants.setAttribute("aria-valuetext", label);
    presets.forEach(button => button.setAttribute("aria-pressed", button.dataset.variants === variants.value));
    lines.forEach((line, i) => {
      line.querySelector("strong").textContent = draws[i] + "회";
      line.querySelector("i").style.width = (draws[i] / 84 * 100) + "%";
    });
    document.getElementById("merge-sum").textContent =
      "몸통 1종 + 상의 " + tops + "종 + 바지 " + bottoms + "종으로 완성 복장 " + label + "을 그립니다.";
    document.getElementById("merge-reason").textContent = outfits === parts
      ? "파츠별 인스턴싱과 1섹션 병합의 호출 수가 같습니다. 포즈 처리 시간과 병합 비용도 비교하세요."
      : outfits < parts
        ? "1섹션으로 병합하면 파츠별 인스턴싱보다 " + (parts - outfits) + "회 적게 그립니다. 같은 완성 메시를 여러 명이 재사용합니다."
        : "파츠별 인스턴싱이 1섹션으로 병합할 때보다 " + (outfits - parts) + "회 적습니다. 따로 두면 서로 다른 복장끼리도 부위를 공유할 수 있습니다.";
  }

  presets.forEach(button => button.addEventListener("click", () => {
    variants.value = button.dataset.variants;
    showMerge();
  }));
  variants.addEventListener("input", showMerge);
  showMerge();
  lab.hidden = false;
})();

(() => {
  const lab = document.getElementById("monster-lab");
  if (!lab) return;

  const get = id => document.getElementById(id);
  const types = [["wolf", "늑대"], ["slime", "슬라임"], ["mage", "마법사"], ["golem", "골렘"], ["bat", "박쥐"]];
  const total = 120;
  const nearby = [[-28,-46], [19,-54], [53,-24], [-28,46], [19,54], [53,24]];
  const stages = {
    patrol: [40, "순찰", "다른 늑대와 걷기 트랙을 공유합니다. 멀리 있어도 같은 서버 개체를 계속 추적합니다."],
    prepare: [21, "전투 준비", "개별 Pawn 복제와 외형 로딩을 미리 준비합니다. 화면에는 아직 경량 늑대 한 마리만 보입니다."],
    fight: [8, "물기 공격", "같은 늑대의 위치와 공격 진행 시점을 맞추고 준비된 Pawn을 보여 줍니다. 물기를 처음부터 재생하지 않습니다."],
    leave: [18, "이탈 중", "진입선 15m를 벗어나도 20m 안입니다. 교전 때 준비된 Pawn을 유지해 경계에서 반복 교체를 막습니다."],
    return: [26, "순찰 복귀", "교전이 끝나고 20m 밖으로 나갔습니다. 준비된 경량 표현으로 돌아가 보행을 이어갑니다."]
  };

  function unit(type, x, y, color) {
    return '<use href="#unit-' + type + '" x="' + x + '" y="' + y + '" fill="var(--' + color + ')"/>';
  }

  function drawPacks() {
    const group = types.slice(0, Number(get("monster-types").value));
    const perType = total / group.length;
    const names = group.flatMap(([type]) => Array(perType).fill(type));
    // Reserve one wolf and one mage for the two independently tracked encounters.
    names.splice(names.indexOf("wolf"), 1);
    names.splice(names.indexOf("mage"), 1);
    const icons = nearby.map(([x,y],i) => {
      const index = names.indexOf(group[i % group.length][0]);
      return unit(names.splice(index, 1)[0], 280+x, 185+y, "server");
    });
    // Each quadrant contains 28 background monsters beyond the 20 m ring.
    for (const dx of [-1,1]) {
      for (const dy of [-1,1]) {
        [4,4,5,7,8].forEach((count, row) => {
          for (let col=0; col<count; col++) {
            const x = 280 + dx * (250 - col * 32 + row % 2 * 9);
            const y = 185 + dy * (50 + row * 27 + col % 2 * 5);
            icons.push(unit(names.pop(), x, y, "observer"));
          }
        });
      }
    }
    get("field-pack").innerHTML = icons.join("");
    get("field-species").innerHTML = group.map(([type,name]) =>
      '<span><svg aria-hidden="true" viewBox="-10 -10 20 20"><use href="#unit-' + type + '" fill="currentColor"/></svg>' +
      name + ' ' + perType + '</span>').join("");
  }

  function showEncounter() {
    const step = lab.querySelector('input[name="wolf-step"]:checked').value;
    const [meters, label, reason] = stages[step];
    const delayed = step === "fight" && get("wolf-late").checked;
    const ready = (step === "fight" && !delayed) || step === "leave";
    const caster = get("mage-cast").checked;
    const full = nearby.length + Number(ready) + Number(caster);
    get("field-wolf").setAttribute("transform", "translate(" + (280 - meters * 5) + " 185)");
    get("wolf-warning").style.display = step === "fight" ? "" : "none";
    get("wolf-clock").hidden = step !== "fight";
    get("field-wolf").style.color = ready ? "var(--server)" : "var(--observer)";
    get("field-mage").style.color = caster ? "var(--server)" : "var(--observer)";
    get("mage-ray").style.display = caster ? "" : "none";
    get("field-full").textContent = full + "마리";
    get("field-light").textContent = (total - full) + "마리";
    get("field-status").textContent = "늑대 17번 · " + meters + "m · " + (delayed ? "준비 지연" : label);
    get("field-reason").textContent = delayed
      ? "경량 늑대를 계속 보여 주고 별도로 받은 물기 예고를 표시합니다. 서버 판정은 기다리지 않습니다. 이탈 전에는 준비가 끝난다고 가정합니다."
      : reason;
    get("field-threat").textContent = caster
      ? "마법사는 45m 거리에서 나를 조준하므로 개별 Pawn으로 표시합니다."
      : "마법사가 쉬고 있습니다. 같은 거리에 있어도 지금은 경량 인스턴스로 표시합니다.";
  }

  get("monster-types").addEventListener("change", drawPacks);
  lab.addEventListener("change", showEncounter);
  drawPacks();
  showEncounter();
  lab.hidden = false;
})();

(() => {
  const lab = document.getElementById("pair-lab");
  if (!lab) return;
  const steps = {
    waiting: ["loading", "light", "A에게 전투용 Pawn을 보냈지만 아직 외형이 준비되지 않았습니다. 이 예시에서는 연결이 끝날 때까지 기존 경량 모습을 유지합니다."],
    a: ["pawn", "light", lab.querySelector("#pair-explain").textContent],
    both: ["pawn", "pawn", "B도 가까워져 전투에 합류합니다. 두 사람에게 같은 서버 Pawn이 복제됩니다. 서버의 전투용 Character는 여전히 하나입니다."],
    b: ["light", "pawn", "A가 멀어져 A 쪽 복제 Pawn만 정리됐습니다. B가 계속 싸우므로 서버의 Character와 늑대의 체력·위협도는 유지됩니다."],
    idle: ["light", "light", "두 사람 모두 멀어지고 전투가 끝났습니다. 서버는 마지막 위치와 상태를 기록하고 Character를 회수합니다. 늑대는 같은 엔티티로 귀환합니다."]
  };
  function setView(id, player, body) {
    const view = lab.querySelector(id);
    const near = body !== "light";
    view.dataset.body = body;
    view.querySelector("b").textContent = player + " · " + (near ? "5m" : "45m");
    view.querySelector("span").textContent = "엔티티 701" + (near ? " + 복제 Pawn" : "");
    view.querySelector("strong").textContent = body === "pawn" ? "개별 Character" :
      body === "loading" ? "경량 메시 · 준비 중" : "경량 스킨드 메시";
  }
  function showPair() {
    const mode = lab.querySelector('input[name="pair-mode"]:checked').value;
    const [a, b, note] = steps[mode];
    lab.querySelector("#pair-count").textContent = "엔티티 1개 + 전투용 Character " + (mode === "idle" ? 0 : 1) + "개";
    setView("#pair-a", "A", a);
    setView("#pair-b", "B", b);
    lab.querySelector("#pair-explain").textContent = note;
  }
  lab.addEventListener("change", showPair);
  showPair();
  lab.querySelector(".pair-switch").hidden = false;
})();
