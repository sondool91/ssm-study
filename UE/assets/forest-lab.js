(() => {
  "use strict";
  const panel = document.getElementById("forest-lab");
  const canvas = panel.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const range = panel.querySelector("#forest-range");
  const split = panel.querySelector("#forest-split");
  const modes = [...panel.querySelectorAll("[data-forest-mode]")];
  const byId = id => panel.querySelector("#forest-" + id);
  const show = (id, text) => { byId(id).textContent = text; };
  const rows = 25, cols = 40, groupSize = 5;
  const cell = 20, cameraX = 440, cameraY = 520, slope = 16 / rows;
  const palette = ["#6aefb8", "#ffc961", "#87bbff"];
  let mode = "ism";

  function drawTree(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - 1.45, y + 5, 2.9, 4);
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.lineTo(x + 6, y + 1);
    ctx.lineTo(x + 3.5, y + 1);
    ctx.lineTo(x + 8, y + 6);
    ctx.lineTo(x - 8, y + 6);
    ctx.lineTo(x - 3.5, y + 1);
    ctx.lineTo(x - 6, y + 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(8,32,49,.24)";
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 5, y + 5);
    ctx.lineTo(x, y + 5);
    ctx.fill();
  }

  function drawMap(limit) {
    ctx.setTransform(canvas.width / 880, 0, 0, canvas.height / 600, 0, 0);
    ctx.fillStyle = "#102a36";
    ctx.fillRect(0, 0, 880, 600);
    const view = new Path2D();
    view.moveTo(cameraX, cameraY);
    view.lineTo(cameraX - limit * cell * slope, cameraY - limit * cell);
    view.lineTo(cameraX + limit * cell * slope, cameraY - limit * cell);
    view.closePath();
    ctx.fillStyle = "#1d414e";
    ctx.fill(view);

    // Each block contains 5 x 5 trees. Test its far edge against the wedge before visiting its points.
    const lod = [0, 0, 0];
    let groups = 0;
    for (let row = 0; row < rows; row += groupSize) {
      for (let col = 0; col < cols; col += groupSize) {
        const x = col - cols / 2;
        const edge = Math.max(0, x, -x - groupSize);
        const touches = row < limit && edge < Math.min(row + groupSize, limit) * slope;
        if (touches) groups++;
        if (mode === "hism") {
          ctx.fillStyle = touches ? "rgba(255,214,126,.065)" : "rgba(4,19,25,.21)";
          ctx.strokeStyle = touches ? "#c9d5c7" : "#365563";
          ctx.lineWidth = touches ? 1.7 : 1;
          const bounds = [cameraX + x*cell + 1, cameraY - (row+groupSize)*cell + 1, cell*groupSize-2, cell*groupSize-2];
          ctx.fillRect(...bounds);
          ctx.strokeRect(...bounds);
        }

        for (let r = row; r < row + groupSize; r++) {
          for (let c = col; c < col + groupSize; c++) {
            const offset = c + 0.5 - cols/2;
            const visible = r < limit && Math.abs(offset) < (r + 0.5) * slope;
            const depth = mode === "hism" ? row : r;
            const level = depth < 10 ? 0 : depth < 18 ? 1 : 2;
            if (visible) lod[level]++;
            let ink = visible ? palette[level] : "#385665";
            if (mode === "nanite" && visible) ink = "#79e5da";
            drawTree(cameraX + offset * cell, cameraY - (r + 0.5)*cell, ink);
          }
        }
      }
    }

    ctx.strokeStyle = "#f1f6ef";
    ctx.lineWidth = 2.3;
    ctx.stroke(view);
    ctx.fillStyle = "#f1f6ef";
    ctx.beginPath();
    ctx.moveTo(cameraX, cameraY + 3);
    ctx.lineTo(cameraX + 13, cameraY + 32);
    ctx.lineTo(cameraX, cameraY + 26);
    ctx.lineTo(cameraX - 13, cameraY + 32);
    ctx.closePath();
    ctx.fill();
    ctx.font = '600 22px "Malgun Gothic", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("카메라", cameraX, 582);
    return { lod, groups };
  }

  function refresh() {
    const limit = Number(range.value);
    const sections = split.checked ? 2 : 1;
    const { lod, groups } = drawMap(limit);
    const visible = lod.reduce((a, b) => a + b, 0);
    const used = lod.filter(count => count > 0).length;
    const nanite = mode === "nanite";
    modes.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.forestMode === mode)));
    byId("triangle-row").hidden = nanite;
    const triangles = lod[0] * 10000 + lod[1] * 3000 + lod[2] * 500;
    show("triangles", nanite ? "" : triangles.toLocaleString("ko-KR") + "개");
    byId("levels").hidden = nanite;
    byId("clusters").hidden = !nanite;
    show("distance", limit + " / 25행");
    range.setAttribute("aria-valuetext", "앞에서 " + limit + "행까지");
    show("visible", visible + "그루");
    show("rejected", (rows * cols - visible) + "그루");
    show("heading", { ism:"나무마다 상세 수준 선택", hism:"공간 트리에서 구역 선택", nanite:"나무 안의 클러스터 선택" }[mode]);
    show("stage", { ism:"ISM · GPU Scene", hism:"HISM · CPU + GPU", nanite:"NANITE · ISM / HISM" }[mode]);
    show("work-title", { ism:"그룹이 뷰에 걸침", hism:"시야와 겹친 구역", nanite:"상세 수준 선택 기준" }[mode]);
    show("work", { ism:"1,000그루 후보", hism:groups + " / 40개", nanite:"화면에 투영된 오차" }[mode]);
    show("breakdown-title", nanite ? "재질 섹션" : "LOD 0 / 1 / 2");
    show("breakdown", nanite ? sections + "개" : lod.join(" / "));
    show("draw-title", nanite ? "Draw Call" : "베이스 패스 유효 묶음");
    show("batches", nanite ? "별도 측정" : used + " LOD × " + sections + "섹션 = " + (used * sections) + "개");
    const notes = {
      ism: "전체 범위가 시야에 걸렸습니다. GPU가 나무별로 시야와 화면 크기를 검사합니다. 같은 LOD와 섹션을 함께 그릴 수 있습니다.",
      hism: "구역 단위로 " + ((40 - groups) * groupSize * groupSize) + "그루를 먼저 뺍니다. 남은 " + (groups * groupSize * groupSize) + "그루 중 시야 안의 나무를 셉니다. 흰 격자 수는 호출 수가 아닙니다.",
      nanite: "청록색은 시야 안에 든 나무입니다. 각 나무에서 어떤 삼각형 묶음을 쓸지는 이 평면도로 알 수 없습니다. " + (split.checked ? "두 재질의 처리 비용은 재질과 래스터 경로에 따라 달라집니다." : "클러스터 수와 GPU 시간을 확인하세요.")
    };
    show("note", notes[mode]);
  }

  modes.forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.forestMode;
    refresh();
  }));
  range.addEventListener("input", refresh);
  split.addEventListener("change", refresh);
  byId("reset").addEventListener("click", () => {
    mode = "ism";
    split.checked = false;
    range.value = range.defaultValue;
    refresh();
  });
  refresh();
  panel.hidden = false;
})();

(() => {
  "use strict";
  const lab = document.getElementById("plant-panel");
  if (!lab) return;
  const nanite = lab.querySelector("#plant-nanite");
  const changes = lab.querySelector("#plant-changes");
  const split = lab.querySelector("#plant-split");
  const text = (name, value) => { lab.querySelector("#plant-" + name).textContent = value; };

  function updatePlacement() {
    const choice = lab.querySelector('input[name="plant-route"]:checked').value;
    const foliage = choice === "foliage";
    const converted = choice === "hism" && changes.checked && nanite.checked;
    const hierarchical = foliage || (choice === "hism" && !converted);
    changes.disabled = foliage;
    changes.parentElement.hidden = foliage;
    const owner = foliage ? "Instanced Foliage Actor" : "PCG 생성 대상 액터";
    const component = hierarchical ? "HISM" : "ISM";
    const className = foliage ? "UFoliageInstancedStaticMeshComponent"
      : hierarchical ? "UHierarchicalInstancedStaticMeshComponent" : "UInstancedStaticMeshComponent";
    const proxy = nanite.checked ? "Nanite::FSceneProxy"
      : hierarchical ? "FHierarchicalStaticMeshSceneProxy" : "FInstancedStaticMeshSceneProxy";

    text("owner", owner);
    text("distribution", split.checked ? "500그루씩 2곳" : "1,000그루 한 곳");
    text("count", component + (split.checked ? " 2개" : " 1개"));
    text("class", className);
    text("render", nanite.checked ? "Nanite" : "일반 " + component);
    text("proxy", proxy);
    let answer;
    if (foliage) {
      answer = "Static Mesh Foliage는 HISM 파생 컴포넌트를 유지합니다. 나나이트를 켜면 그리기에 쓰는 프록시가 바뀝니다.";
    } else if (choice === "ism") {
      answer = "새 가중치 항목의 기본값은 ISM입니다. 나나이트를 꺼도 이 설정에서 자동으로 HISM이 되지는 않습니다.";
    } else if (converted) {
      answer = "표준 HISM을 지정했지만 나나이트 메시이고 변경을 허용했으므로 PCG가 ISM을 만듭니다. Allow Descriptor Changes를 꺼서 비교해 보세요.";
    } else if (nanite.checked) {
      answer = "변경을 막아 HISM이 유지됩니다. 주 화면은 여전히 나나이트 경로로 그립니다.";
    } else {
      answer = "표준 HISM을 지정했고 나나이트가 꺼져 있으므로 일반 HISM의 공간 트리를 사용합니다.";
    }
    if (split.checked) answer += " 소유 액터가 다르면 같은 메시도 따로 관리합니다.";
    text("answer", answer);
  }

  lab.addEventListener("change", updatePlacement);
  updatePlacement();
  lab.hidden = false;
})();

