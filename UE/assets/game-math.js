(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const angle = byId("dot-angle");
  const length = byId("dot-length");
  const height = byId("sweep-height");
  const dotCanvas = byId("dot-plot");
  const normalCanvas = byId("normal-plot");
  const normalScale = byId("normal-scale");
  const sweepCanvas = byId("sweep-plot");

  if (!angle || !length || !height || !dotCanvas || !sweepCanvas) return;

  const angleValue = byId("dot-angle-value");
  const lengthValue = byId("dot-length-value");
  const dotOutput = byId("dot-output");
  const heightValue = byId("sweep-height-value");
  const sweepOutput = byId("sweep-output");

  function plotContext(canvas) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = window.devicePixelRatio || 1;
    const context = canvas.getContext("2d");

    if (!context || !width || !height) return null;

    const pixelWidth = Math.round(width * scale);
    const pixelHeight = Math.round(height * scale);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

    const style = getComputedStyle(document.body);
    const colors = {};
    for (const name of ["paper", "text", "muted", "line", "accent", "server", "observer"]) {
      colors[name] = style.getPropertyValue("--" + name).trim();
    }

    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    context.fillStyle = colors.paper;
    context.fillRect(0, 0, width, height);
    context.font = '15px "Segoe UI", "Malgun Gothic", sans-serif';
    context.lineCap = "round";
    context.lineJoin = "round";

    return { context, width, height, colors };
  }

  function line(context, x1, y1, x2, y2, color, width = 1) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  }

  function circle(context, x, y, radius, color, fill = true) {
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    if (fill) {
      context.fillStyle = color;
      context.fill();
    } else {
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.stroke();
    }
  }

  function arrow(context, x1, y1, x2, y2, color) {
    line(context, x1, y1, x2, y2, color, 3);
    const direction = Math.atan2(y2 - y1, x2 - x1);
    const tipLength = 8;

    context.beginPath();
    context.moveTo(x2, y2);
    for (const angleOffset of [-Math.PI / 6, Math.PI / 6]) {
      const edgeAngle = direction + angleOffset;
      context.lineTo(x2 - tipLength * Math.cos(edgeAngle), y2 - tipLength * Math.sin(edgeAngle));
    }
    context.closePath();
    context.fillStyle = color;
    context.fill();
  }

  function label(context, text, x, y, color, align = "left") {
    context.textAlign = align;
    context.fillStyle = color;
    context.fillText(text, x, y);
  }

  function rounded(number, digits = 2) {
    return Number(number.toFixed(digits)) + "";
  }

  function dotState() {
    const degrees = Number(angle.value);
    const vectorLength = Number(length.value);
    const radians = degrees * Math.PI / 180;
    const cosine = degrees === 90 ? 0 : Math.cos(radians);

    return { degrees, vectorLength, radians, cosine };
  }

  function drawDot() {
    const plot = plotContext(dotCanvas);
    if (!plot) return;

    const { context, width, height, colors } = plot;
    const { degrees, vectorLength, radians, cosine } = dotState();
    const originX = width / 2;
    const originY = height - 55;
    const unit = Math.min((width / 2 - 30) / 3, (originY - 23) / 3);
    const aX = originX + unit;
    const bX = originX + unit * vectorLength * cosine;
    const bY = originY - unit * vectorLength * Math.sin(radians);

    line(context, 13, originY, width - 13, originY, colors.line, 2);
    line(context, originX, 14, originX, originY + 12, colors.line, 2);
    label(context, "+X", width - 12, originY + 22, colors.muted, "right");
    label(context, "+Z", 12, 20, colors.muted);
    context.setLineDash([4, 4]);
    line(context, bX, bY, bX, originY, colors.observer, 2);
    context.setLineDash([]);
    label(context, "0", originX - 10, originY + 22, colors.muted);

    if (degrees > 0) {
      const arcRadius = Math.min(29, unit * 0.72);
      context.beginPath();
      context.arc(originX, originY, arcRadius, -radians, 0);
      context.strokeStyle = colors.muted;
      context.lineWidth = 1;
      context.stroke();
    }

    arrow(context, originX, originY, aX, originY, colors.accent);
    arrow(context, originX, originY, bX, bY, colors.server);
    if (degrees === 0 && vectorLength === 1) {
      circle(context, aX, originY, 6, colors.accent, false);
    } else if (degrees === 0 && vectorLength > 1) {
      circle(context, aX, originY, 4, colors.accent);
    }

    circle(context, bX, originY, 3, colors.observer);
    const guideY = originY + 32;
    line(context, originX, guideY, bX, guideY, colors.observer, 3);
    circle(context, bX, guideY, 4, colors.observer);
    label(context, "A · B = " + rounded(vectorLength * cosine), originX, height - 4, colors.observer, "center");
    label(context, "A", aX, originY + 22, colors.accent, "center");
    label(context, "B", bX + 4, Math.max(19, bY - 9), colors.server);
  }

  function updateDot() {
    const { degrees, vectorLength, cosine } = dotState();
    const dot = vectorLength * cosine;

    angleValue.value = degrees + "°";
    lengthValue.value = vectorLength.toFixed(1);
    const alignment = cosine === 0 ? "직각" : cosine > 0 ? "앞쪽" : "뒤쪽";
    dotOutput.textContent = "A · B = " + vectorLength.toFixed(1) + " × cos " + degrees + "° ≈ " +
      rounded(dot) + " (" + alignment + "). B를 정규화하면 내적은 약 " + rounded(cosine) + "입니다.";
    drawDot();
  }

  function drawNormal() {
    const plot = plotContext(normalCanvas);
    if (!plot) return;
    const { context, width, height, colors } = plot;
    const scale = Number(normalScale.value);
    const x = width / 2;
    const y = height * 0.69;
    const size = Math.min(width * 0.35, y - 31);
    const tx = scale / Math.hypot(scale, 1);
    const tz = 1 / Math.hypot(scale, 1);

    line(context, x, 14, x, height - 12, colors.line);
    line(context, 12, y, width - 12, y, colors.line);
    label(context, "+Z", x + 7, 22, colors.muted);
    label(context, "+X", width - 10, y + 20, colors.muted, "right");

    const extent = Math.min((x - 16) / tx, (height - y - 8) / tz);
    line(context, x - extent * tx, y + extent * tz, x, y, colors.muted, 2);
    arrow(context, x, y, x + size * tx, y - size * tz, colors.accent);
    label(context, "T", x + size * tx + 8, y - size * tz, colors.accent);
    if (scale !== 1) {
      context.setLineDash([6, 6]);
      arrow(context, x, y, x - size * tx, y - size * tz, colors.server);
      context.setLineDash([]);
      label(context, "×", x - size * tx - 8, y - size * tz + 3, colors.server, "right");
    }
    arrow(context, x, y, x - size * tz, y - size * tx, colors.observer);
    label(context, "N", x - size * tz, y - size * tx - 10, colors.observer, "center");

    const d = size * 0.16;
    const cornerX = x + d * (tx - tz);
    const cornerY = y - d * (tz + tx);
    line(context, x + d * tx, y - d * tz, cornerX, cornerY, colors.muted, 2);
    line(context, x - d * tz, y - d * tx, cornerX, cornerY, colors.muted, 2);
    circle(context, x, y, 4, colors.text);
  }

  function updateNormal() {
    const s = Number(normalScale.value);
    byId("scale-value").value = s.toFixed(1) + "배";
    byId("normal-tangent").textContent = "접선 T = (" + s + ", 0, 1)";
    byId("normal-wrong").textContent = "X × " + s + " → (−" + s + ", 0, 1) · T = " + (1 - s * s);
    byId("normal-right").textContent = "X ÷ " + s + " → (−1/" + s + ", 0, 1) · T = 0";
    drawNormal();
  }

  function sweepState() {
    const z = Number(height.value);
    // With Start.X = 0 and unit direction +X, entry distance is also the contact X coordinate.
    const discriminant = 1 - z * z;
    const entryDistance = discriminant >= 0 ? 5 - Math.sqrt(discriminant) : null;

    return { z, entryDistance };
  }

  function drawSweep() {
    const plot = plotContext(sweepCanvas);
    if (!plot) return;

    const { context, width, height, colors } = plot;
    const { z, entryDistance } = sweepState();
    const chartHeight = height - 25;
    const unit = Math.min((width - 58) / 10, (chartHeight - 42) / 5);
    const centerX = width / 2;
    const centerY = chartHeight / 2;
    const startX = centerX - unit * 5;
    const endX = centerX + unit * 5;
    const pathY = centerY - z * unit;

    context.setLineDash([4, 4]);
    line(context, startX - 10, centerY, endX + 10, centerY, colors.line, 2);
    line(context, startX, 13, startX, chartHeight - 8, colors.line);
    context.setLineDash([]);
    circle(context, centerX, centerY, unit, colors.muted, false);
    circle(context, centerX, centerY, 3, colors.muted);
    label(context, "r = 1", 12, height - 10, colors.muted);
    label(context, "X → · Z ↑", centerX, height - 10, colors.muted, "center");

    const pathColor = entryDistance === null ? colors.server : colors.observer;
    arrow(context, startX, pathY, endX, pathY, pathColor);
    circle(context, startX, pathY, 4, pathColor);

    const pointLabelY = pathY < 35 ? pathY + 19 : pathY - 10;
    label(context, "시작", startX, pointLabelY, colors.text, "center");
    label(context, "끝", endX, pointLabelY, colors.text, "center");

    if (entryDistance !== null) {
      const contactX = startX + entryDistance * unit;
      circle(context, contactX, pathY, 8, colors.paper);
      circle(context, contactX, pathY, 5, pathColor);
      label(context, "● 첫 접촉", width - 12, height - 10, pathColor, "right");
    }
  }

  function updateSweep() {
    const { z, entryDistance } = sweepState();
    heightValue.value = z.toFixed(1);
    if (entryDistance === null) {
      sweepOutput.textContent = "경로에도 끝점에도 겹침이 없습니다. 중심에서 경로까지의 거리가 반지름보다 큽니다.";
    } else {
      sweepOutput.textContent = "첫 접점 (" + rounded(entryDistance) + ", 0, " + rounded(z) +
        ") · EntryDistance = " + rounded(entryDistance) + " · EntryFraction = " +
        rounded(entryDistance / 10, 3) + ". 끝점은 구 밖입니다.";
    }
    drawSweep();
  }

  angle.addEventListener("input", updateDot);
  length.addEventListener("input", updateDot);
  height.addEventListener("input", updateSweep);
  normalScale.addEventListener("input", updateNormal);

  const redraw = () => {
    drawDot();
    drawNormal();
    drawSweep();
  };

  const sizeObserver = new ResizeObserver(redraw);
  sizeObserver.observe(dotCanvas);
  sizeObserver.observe(normalCanvas);
  sizeObserver.observe(sweepCanvas);
  new MutationObserver(redraw).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("resize", redraw);

  updateDot();
  updateNormal();
  updateSweep();
})();
