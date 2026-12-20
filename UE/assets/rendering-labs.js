(() => {
  "use strict";

  const distance = document.getElementById("view-distance");
  function projectPoint() {
    const x = distance.valueAsNumber;
    const nx = 100 / x;
    const ny = 50 / x;
    const depth = 10 / x;
    const u = 400 * (1 + nx), v = 400 * (1 - ny);
    const sx = 30 + u * 0.32, sy = 26 + v * 0.32;
    const point = document.getElementById("projected");
    point.setAttribute("cx",sx);
    point.setAttribute("cy",sy);
    const tag = document.getElementById("pixel-label");
    tag.setAttribute("x",Math.min(224,sx));
    tag.setAttribute("y",sy - 14);
    document.getElementById("offset-path").setAttribute("d","M158 154 H"+sx+" V"+sy);
    const show = (key,value) => { document.getElementById(key).textContent=value; };
    const pair = "("+u.toFixed(1)+", "+v.toFixed(1)+")";
    show("distance-number",x+" cm");
    show("pt-world","("+x+", 100, 50) cm");
    show("pt-clip","(100, 50, 10, "+x+")");
    show("pt-ndc","("+[nx,ny,depth].map(v=>v.toFixed(4)).join(", ")+")");
    show("pt-screen",pair+" px");
    show("pixel-label",pair);
    show("pt-restore","현재 깊이는 약 "+depth.toFixed(5)+"입니다. 반올림 전 깊이로 10을 나누면 X = "+x+" cm가 됩니다.");
  }
  distance.oninput=projectPoint;
  document.getElementById("view-reset").onclick=()=>{distance.value="200"; projectPoint();};
  projectPoint();

  const raster = document.getElementById("raster-pixels");
  const texels = document.getElementById("sample-texels");
  const column = document.getElementById("pixel-x");
  const row = document.getElementById("pixel-y");
  const [a,b,c] = [[-0.38,0.76],[-0.76,-0.74],[1.30,-0.44]].map(([x,y])=>[(1+x)*6,(1-y)*4]);
  const area2 = ([ax,ay],[bx,by],[cx,cy]) => (bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
  const area = area2(a,b,c);
  const cover = Array.from({length:96},(_,index)=>{
    const p = [index%12+.5,Math.floor(index/12)+.5];
    const weights = [area2(p,b,c)/area,area2(a,p,c)/area,area2(a,b,p)/area];
    return weights.every(w=>w>=0) ? weights : null;
  });

  function marker(x,y){
    return '<circle cx="'+(x*30+15)+'" cy="'+(y*30+15)+'" r="9" stroke="#184db5" stroke-width="3" fill="#fff"/><circle cx="'+(x*30+15)+'" cy="'+(y*30+15)+'" r="3" fill="#184db5"/>';
  }
  function cell(x,y,color){
    return '<rect x="'+(30*x)+'" y="'+(30*y)+'" width="30" height="30" fill="'+color+'" stroke="#fff"/>';
  }
  const screen = cover.map((hit,i)=>{
    const x=i%12, y=Math.floor(i/12);
    return cell(x,y,hit?"#ffdfaa":"#e1e9f4")+'<circle cx="'+(x*30+15)+'" cy="'+(y*30+15)+'" r="2.2" fill="'+(hit?"#8c450a":"#8aa2be")+'"/>';
  }).join("")+'<polygon points="'+[a,b,c].map(p=>p.map(n=>n*30).join(",")).join(" ")+'" stroke="#ab4c0c" stroke-width="2.2" fill="none"/>';
  const palette = ["#ffe0aa","#f9b673","#ed954d","#ffcf93"];
  const shades = [0,1,2,1,0, 1,2,1,2,1, 2,1,3,1,2, 1,2,1,2,1, 0,1,2,1,0];
  const texture = shades.map((shade,i)=>cell(i%5,Math.floor(i/5),palette[shade])).join("");
  function selectPixel(){
    const x=column.valueAsNumber, y=row.valueAsNumber;
    document.getElementById("col-read").value=x;
    document.getElementById("row-read").value=y;
    const read=document.getElementById("pixel-math");
    const sample=cover[12*y+x];
    raster.innerHTML=screen+marker(x,y);
    texels.innerHTML=texture;
    const point="중심 ("+(x+.5)+", "+(y+.5)+")";
    if(!sample){
      read.textContent=point+"이 삼각형 밖에 있습니다. 이 삼각형은 이 픽셀에 색을 쓰지 않습니다.";
      return;
    }
    const u=sample[0]*0.25+sample[2], v=sample[1]+sample[2];
    const tx=Math.floor(u*5), ty=Math.floor(v*5);
    texels.innerHTML+=marker(tx,ty);
    read.textContent=point+" → A, B, C의 가중치 ("+sample.map(w=>w.toFixed(3)).join(", ")+") → UV ("+u.toFixed(2)+", "+v.toFixed(2)+") → 텍셀 ("+tx+", "+ty+")";
  }
  raster.addEventListener("click",event=>{
    const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(raster.getScreenCTM().inverse());
    column.value=Math.floor(p.x/30);
    row.value=Math.floor(p.y/30);
    selectPixel();
  });
  column.oninput=row.oninput=selectPixel;
  document.getElementById("pixel-reset").onclick=()=>{column.value="7";row.value="3";selectPixel();};
  selectPixel();

  const msaaLab = document.getElementById("msaa-sample-lab");
  if (msaaLab) {
    // Direct3D standard offsets in sixteenths of a pixel, relative to its center.
    const patterns = {
      1: [[0, 0]],
      2: [[4, 4], [-4, -4]],
      4: [[-2, -6], [6, -2], [-6, 2], [2, 6]],
      8: [[1, -3], [-1, 3], [5, 1], [-3, -5], [-5, 5], [-7, -1], [3, 7], [7, -7]]
    };
    const edgeInput = document.getElementById("msaa-edge");
    const position = document.getElementById("msaa-pos");
    const slope = 60;
    msaaLab.style.setProperty("--msaa-slope", slope + "%");
    const examples = [...msaaLab.querySelectorAll(".msaa-case")].map(panel => {
      const pixel = panel.querySelector(".msaa-pixel");
      const points = patterns[panel.dataset.count].map(([dx, dy]) => {
        const x = (dx + 8) / 16;
        const y = (dy + 8) / 16;
        const point = document.createElement("span");
        point.className = "msaa-point";
        point.style.left = 100 * x + "%";
        point.style.top = 100 * y + "%";
        pixel.append(point);
        return { point, crossing: y * 100 + x * slope };
      });
      return {
        points,
        result: panel.querySelector("output"),
        chip: panel.querySelector(".msaa-result-chip"),
        ctx: panel.querySelector("canvas").getContext("2d")
      };
    });

    function updateMsaaExample() {
      const edge = edgeInput.valueAsNumber;
      position.value = edge;
      msaaLab.style.setProperty("--msaa-edge", edge + "%");

      for (const { points, result, chip, ctx } of examples) {
        for (const { point, crossing } of points) point.dataset.covered = String(crossing >= edge);

        // The outlined center pixel and the full preview share the same coverage test.
        const { width, height } = ctx.canvas;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const offsetX = x - (width - 1) / 2;
            const offsetY = y - (height - 1) / 2;
            const threshold = edge - offsetX * slope - offsetY * 100;
            let covered = 0;
            for (const { crossing } of points) covered += Number(crossing >= threshold);
            const brightness = covered / points.length;
            const gray = "color(srgb-linear " + [brightness, brightness, brightness].join(" ") + ")";
            ctx.fillStyle = gray;
            ctx.fillRect(x, y, 1, 1);
            if (offsetX === 0 && offsetY === 0) {
              const precision = covered % 2 && points.length === 8 ? 3 : 2;
              result.value = covered + "/" + points.length + " · " + brightness.toFixed(precision);
              chip.style.backgroundColor = gray;
            }
          }
        }
      }
    }

    for (const button of msaaLab.querySelectorAll("[data-edge]")) {
      button.addEventListener("click", () => {
        edgeInput.value = button.dataset.edge;
        updateMsaaExample();
      });
    }
    edgeInput.addEventListener("input", updateMsaaExample);
    msaaLab.querySelector(".msaa-tools").hidden = false;
    updateMsaaExample();
  }

  const angle = document.getElementById("light-angle");
  const angleResult = document.getElementById("angle-result");
  const angleLight = document.getElementById("angle-light");
  const anglePresets = [...document.querySelectorAll("[data-light-angle]")];
  const angleCanvas = document.getElementById("angle-diagram");
  const diagram = angleCanvas.getContext("2d");

  function drawAngle(radians, brightness) {
    if (!diagram) return;

    const centerX = 132;
    const centerY = 119;
    const lightDirection = radians - Math.PI / 2;
    const lightX = centerX + 82 * Math.cos(lightDirection);
    const lightY = centerY + 82 * Math.sin(lightDirection);

    function drawVector(x, y, color) {
      const direction = Math.atan2(y - centerY, x - centerX);
      diagram.strokeStyle = color;
      diagram.lineWidth = 2.5;
      diagram.beginPath();
      diagram.moveTo(centerX, centerY);
      diagram.lineTo(x, y);
      diagram.moveTo(x - 9 * Math.cos(direction - 0.48), y - 9 * Math.sin(direction - 0.48));
      diagram.lineTo(x, y);
      diagram.lineTo(x - 9 * Math.cos(direction + 0.48), y - 9 * Math.sin(direction + 0.48));
      diagram.stroke();
    }

    diagram.setTransform(2, 0, 0, 2, 0, 0);
    diagram.clearRect(0, 0, 320, 232);
    diagram.fillStyle = "#28394f";
    diagram.fillRect(36, centerY, 248, 7);
    diagram.fillStyle = "#ffe4ad";
    diagram.globalAlpha = brightness;
    diagram.fillRect(36, centerY - 2, 248, 5);
    diagram.globalAlpha = 1;

    diagram.strokeStyle = "#bac9da";
    diagram.lineWidth = 1;
    diagram.beginPath();
    diagram.arc(centerX, centerY, 33, -Math.PI / 2, lightDirection);
    diagram.stroke();

    drawVector(centerX, centerY - 102, "#8ed2ff");
    drawVector(centerX + 67 * Math.cos(lightDirection), centerY + 67 * Math.sin(lightDirection), "#ffcc76");

    diagram.fillStyle = "#ffcc76";
    diagram.beginPath();
    diagram.arc(lightX, lightY, 6, 0, Math.PI * 2);
    diagram.fill();
    diagram.font = "bold 16px system-ui";
    diagram.fillText("L", lightX + 12, lightY + 5);
    diagram.fillStyle = "#8ed2ff";
    diagram.fillText("N", centerX - 21, centerY - 91);
  }

  function updateAngle() {
    const degrees = angle.valueAsNumber;
    const radians = degrees * Math.PI / 180;
    const dot = degrees === 90 ? 0 : Math.cos(radians);
    const brightness = Math.max(dot, 0);
    angleLight.style.opacity = brightness;
    angleResult.value = [degrees + "°", "내적 " + dot.toFixed(2), "적용 밝기 " + brightness.toFixed(2)].join(" · ");

    for (const button of anglePresets) {
      button.setAttribute("aria-pressed", button.dataset.lightAngle === angle.value ? "true" : "false");
    }
    drawAngle(radians, brightness);
  }

  for (const button of anglePresets) {
    button.addEventListener("click", () => {
      angle.value = button.dataset.lightAngle;
      updateAngle();
    });
  }

  const before = document.getElementById("timing-before");
  const after = document.getElementById("timing-after");
  const timingResult = document.getElementById("timing-result");

  function updateTiming() {
    if (!before.value || !after.value) {
      timingResult.value = "측정값을 두 칸에 입력하세요.";
      return;
    }
    if (!before.validity.valid || !after.validity.valid) {
      timingResult.value = "각 측정값은 0.01ms 이상이어야 합니다.";
      return;
    }

    const delta = after.valueAsNumber - before.valueAsNumber;
    const percent = Math.abs(delta / before.valueAsNumber * 100);
    if (Math.abs(delta) < 0.005) {
      timingResult.value = "0.01ms 표시 정밀도에서 차이가 없습니다.";
    } else {
      const direction = delta < 0 ? "감소" : "증가";
      timingResult.value = `${Math.abs(delta).toFixed(2)}ms ${direction} · 기준 대비 ${percent.toFixed(1)}% ${direction}`;
    }
  }

  angle.addEventListener("input", updateAngle);
  before.addEventListener("input", updateTiming);
  after.addEventListener("input", updateTiming);
  updateAngle();
  updateTiming();

  document.getElementById("angle-lab").hidden = false;
  document.getElementById("timing-lab").hidden = false;

  const stencilLab = document.getElementById("stencil-lab");
  const boxPosition = document.getElementById("stencil-position");
  const stencilId = document.getElementById("stencil-id");
  const stencilScene = document.getElementById("stencil-scene");
  const sceneDepthReading = document.getElementById("stencil-scene-depth");
  const customDepthReading = document.getElementById("stencil-custom-depth");
  const stencilReading = document.getElementById("stencil-value");
  const prediction = stencilLab.elements.namedItem("stencil-prediction");
  const stencilCheck = document.getElementById("stencil-check");
  const stencilFeedback = document.getElementById("stencil-feedback");
  const wallDepth = 300;

  function stencilDepths() {
    const customDepth = boxPosition.value === "behind" ? 500 : 200;
    const sceneDepth = Math.min(wallDepth, customDepth);
    return { sceneDepth, customDepth };
  }

  function clearStencilFeedback() {
    delete stencilScene.dataset.outline;
    stencilFeedback.textContent = "";
  }

  function updateStencilScenario() {
    const { sceneDepth, customDepth } = stencilDepths();
    stencilScene.dataset.position = boxPosition.value;
    sceneDepthReading.textContent = sceneDepth + "cm";
    customDepthReading.textContent = customDepth + "cm";
    stencilReading.textContent = stencilId.value;

    for (const choice of prediction) choice.checked = false;
    stencilCheck.disabled = true;
    clearStencilFeedback();
  }

  boxPosition.addEventListener("change", updateStencilScenario);
  stencilId.addEventListener("change", updateStencilScenario);
  for (const choice of prediction) {
    choice.addEventListener("change", () => {
      stencilCheck.disabled = false;
      clearStencilFeedback();
    });
  }

  stencilLab.addEventListener("submit", event => {
    event.preventDefault();
    if (!prediction.value) return;

    const { sceneDepth, customDepth } = stencilDepths();
    const occluded = customDepth > sceneDepth;
    const targetId = stencilId.value === "1";
    const showOutline = occluded && targetId;
    const predictionCorrect = (prediction.value === "show") === showOutline;
    const verdict = predictionCorrect ? "예측이 맞았어요." : "예측과 달라요.";
    const outlineResult = showOutline ? "외곽선을 표시합니다." : "외곽선을 숨깁니다.";
    const depthReason = occluded
      ? "Custom Depth " + customDepth + "cm가 Scene Depth " + sceneDepth + "cm보다 커서 상자가 벽에 가려져 있어요."
      : "Scene Depth와 Custom Depth가 모두 " + customDepth + "cm예요. 이 픽셀에서 상자가 앞에 보여요.";
    const stencilReason = targetId
      ? "스텐실 ID 1은 표시 대상과 일치해요."
      : "스텐실 ID 2는 표시 대상에서 제외돼요.";

    stencilScene.dataset.outline = String(showOutline);
    stencilFeedback.textContent = [verdict, outlineResult, depthReason, stencilReason].join(" ");
  });

  updateStencilScenario();
  stencilLab.hidden = false;

  const meshLab = document.getElementById("mesh-counter");
  if (meshLab) {
    const split = document.getElementById("mesh-split");
    const depth = document.getElementById("mesh-depth");
    const outside = document.getElementById("mesh-outside");

    function refreshMeshDraws() {
      const sections = split.checked ? ["나무 30개", "금속 6개"] : ["나무 36개"];
      const baseCalls = outside.checked ? [] : sections;
      const depthCalls = outside.checked || depth.value === "skip" ? []
        : depth.value === "unified" ? ["전체 36개"] : baseCalls;
      const reason = outside.checked ? "시야에서 벗어나 두 패스 모두 이 상자를 건너뜁니다. 준비한 명령은 다음에 다시 쓸 수 있습니다."
        : depth.value === "skip" ? "사전 패스에서는 건너뛰고, 이 예에서는 베이스 패스가 깊이도 기록합니다."
        : !split.checked ? "같은 삼각형 12개를 패스마다 한 번씩 그립니다."
        : depth.value === "unified" ? "깊이는 한 번에 쓰고, 베이스 패스에서는 나무와 금속을 나누어 그립니다."
        : "깊이와 베이스 패스 양쪽에서 나무와 금속을 따로 그립니다. 상자의 삼각형 수는 그대로입니다.";

      meshLab.classList.toggle("is-split", split.checked);
      meshLab.classList.toggle("is-out", outside.checked);
      document.getElementById("mesh-label").textContent = split.checked ? "나무와 금속 두 섹션" : "나무 한 섹션";
      document.getElementById("mesh-total").textContent = "총 " + (depthCalls.length + baseCalls.length) + "회";
      document.getElementById("mesh-sum").textContent = "깊이 " + depthCalls.length + " + 베이스 " + baseCalls.length;
      document.getElementById("mesh-depth-calls").textContent = depthCalls.join("  →  ") || "건너뜀";
      document.getElementById("mesh-base-calls").textContent = baseCalls.join("  →  ") || "건너뜀";
      document.getElementById("mesh-reason").textContent = reason;
    }

    meshLab.addEventListener("change", refreshMeshDraws);
    refreshMeshDraws();
  }

  const crateLab = document.getElementById("crate-lab");
  if (crateLab) {
    const buttons = [...crateLab.querySelectorAll("[data-crate-case]")];
    const cubeField = crateLab.querySelector("#crate-array");
    const cubes = Array.from({ length: 100 }, (_, index) => {
      const cube = document.createElementNS("http://www.w3.org/2000/svg", "use");
      cube.setAttribute("href", "#crate-unit");
      cube.setAttribute("x", 20 + index % 10 * 30);
      cube.setAttribute("y", 18 + Math.floor(index / 10) * 24);
      cubeField.append(cube);
      return cube;
    });
    const bars = [...crateLab.querySelectorAll(".crate-bar")];
    for (const bar of bars) {
      for (let i = 0; i < cubes.length; i++) bar.append(document.createElement("i"));
    }

    const cases = {
      same: {
        caption: "같은 나무 상자 100개",
        automatic: [1, "100개를 한 번에"],
        explicit: [1, "컴포넌트 1개에 변환 100개"],
        why: "두 방식 모두 1회입니다. 일반 액터는 100개 명령 후보가 합쳐지고, ISM은 처음부터 한 컴포넌트가 상자 100개의 변환을 보관합니다."
      },
      materials: {
        caption: "나무 50개 · 금속 50개",
        automatic: [2, "나무 50개 + 금속 50개"],
        explicit: [2, "재질별 컴포넌트 2개에 50개씩"],
        why: "나무와 금속에 서로 다른 머티리얼 리소스가 필요합니다. 일반 액터에서는 호환되는 50개씩 모이고, ISM에서는 재질별로 컴포넌트를 따로 만들었습니다."
      },
      mid: {
        caption: "100가지 색 · 액터마다 별도 재질 인스턴스",
        automatic: [100, "서로 다른 셰이더 바인딩 100개"],
        explicit: [1, "공용 재질로 바꾸고 색을 인스턴스별로 전달"],
        why: "일반 액터마다 별도 동적 머티리얼 인스턴스(MID)를 만들고 서로 다른 색을 바인딩했습니다. ISM은 공용 재질과 개별 색 데이터로 같은 모습을 냈습니다. ‘공용 재질로 염색’을 눌러 일반 액터도 바꿔 보세요."
      },
      tint: {
        caption: "같은 100가지 색 · 공용 재질",
        automatic: [1, "공용 재질 + Custom Primitive Data"],
        explicit: [1, "공용 재질 + Per Instance Custom Data"],
        why: "색은 그대로입니다. 공용 재질이 상자별 데이터를 읽도록 바꾸면 색 차이가 베이스 패스의 병합을 막지 않습니다. 일반 액터도 1회까지 줄어들 수 있습니다."
      },
      lod: {
        caption: "앞쪽 60개 · 뒤쪽 40개",
        automatic: [2, "LOD 0에 60개 + LOD 1에 40개"],
        explicit: [2, "컴포넌트 1개 안에서 두 LOD로 분리"],
        why: "앞쪽 60개와 뒤쪽 40개가 서로 다른 정점·인덱스 범위를 씁니다. 각 LOD에서 한 번씩 그리므로 ISM 컴포넌트가 하나여도 2회가 됩니다. 그림의 색은 LOD 구분용입니다."
      }
    };

    function showCrateCase(key) {
      const item = cases[key];
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.crateCase === key)));
      cubes.forEach((cube, i) => {
        let color = "#ec9b43";
        if (key === "materials" && i % 10 >= 5) color = "#60bec2";
        if (key === "lod" && i < 40) color = "#719feb";
        if (key === "mid" || key === "tint") color = "hsl(" + (i * 137.5 % 360) + " 68% 63%)";
        cube.style.color = color;
      });
      crateLab.querySelector("#crate-caption").textContent = item.caption;
      const rows = [[100, "상자 1개씩 100번"], item.automatic, item.explicit];
      bars.forEach((bar, index) => {
        const [count, note] = rows[index];
        bar.parentElement.querySelector("strong").textContent = count + "회";
        bar.parentElement.querySelector("small").textContent = note;
        [...bar.children].forEach((tick, i) => tick.classList.toggle("issued", i < count));
      });
      crateLab.querySelector(".crate-explain").textContent = item.why;
    }

    buttons.forEach(button => button.addEventListener("click", () => showCrateCase(button.dataset.crateCase)));
    showCrateCase("same");
    crateLab.hidden = false;
  }

  const fogLab = document.getElementById("fog-light-path");
  if (!fogLab) return;

  const densityInput = fogLab.querySelector("#flp-density");
  const densityValue = fogLab.querySelector("#flp-density-value");
  const transmissionValue = fogLab.querySelector("#flp-transmission");
  const scatterValue = fogLab.querySelector("#flp-scatter");
  const litFogIllumination = 0.8;
  const fogRays = [...fogLab.querySelectorAll("[data-fog-ray]")].map(row => ({
    illumination: row.dataset.fogRay === "lit" ? litFogIllumination : 0,
    cells: [...row.querySelectorAll(".flp-cell")],
    result: row.querySelector(".flp-camera")
  }));

  function updateFog() {
    const density = densityInput.valueAsNumber;
    const opticalDepth = (density / 100) * 2.6;
    const transmission = Math.exp(-opticalDepth);
    const scatteredFraction = 1 - transmission;

    densityValue.value = density + " / 100";
    transmissionValue.value = Math.round(transmission * 100) + "%";
    scatterValue.value = (litFogIllumination * scatteredFraction).toFixed(2);

    for (const ray of fogRays) {
      const cellOpticalDepth = opticalDepth / ray.cells.length;
      const cellScattering = ray.illumination * (1 - Math.exp(-cellOpticalDepth));
      ray.cells.forEach((cell, index) => {
        const contribution = cellScattering * Math.exp(-index * cellOpticalDepth);
        cell.style.setProperty("--fog-glow", Math.min(88, contribution * 510) + "%");
        cell.style.setProperty("--fog-haze", (6 + density * 0.13) + "%");
      });

      const wall = 55 * transmission;
      const fog = ray.illumination * scatteredFraction * 100;
      const wallColor = "color-mix(in srgb, var(--muted) " + wall + "%, var(--paper))";
      ray.result.style.setProperty("--fog-result", "color-mix(in srgb, var(--fog-light) " + fog + "%, " + wallColor + ")");
    }
  }

  densityInput.addEventListener("input", updateFog);
  updateFog();
})();
