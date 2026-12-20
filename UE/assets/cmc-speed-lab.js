(() => {
  "use strict";

  const lab = document.getElementById("speed-lab");
  const speed = document.getElementById("cmc-speed");
  const acceleration = document.getElementById("cmc-accel");
  const speedValue = document.getElementById("cmc-speed-value");
  const accelerationValue = document.getElementById("cmc-accel-value");
  const result = document.getElementById("cmc-result");
  const chart = document.getElementById("cmc-chart");
  const context = chart.getContext("2d");
  if (!context) return;

  const baseline = { speed: Number(speed.defaultValue), acceleration: Number(acceleration.defaultValue) };
  const maxTime = 2;
  const maxSpeed = Number(speed.max);

  function speedAt(time) {
    return Math.min(acceleration.valueAsNumber * time, speed.valueAsNumber);
  }

  function draw() {
    const currentSpeed = speed.valueAsNumber;
    const currentAcceleration = acceleration.valueAsNumber;
    const width = chart.clientWidth;
    const height = chart.clientHeight;
    if (!width || !height) return;

    const ratio = window.devicePixelRatio || 1;
    chart.width = Math.round(width * ratio);
    chart.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const colors = getComputedStyle(lab);
    const muted = colors.getPropertyValue("--muted").trim();
    const accent = colors.getPropertyValue("--accent").trim();
    const left = 38;
    const top = 27;
    const right = width - 18;
    const bottom = height - 42;
    const x = time => left + time / maxTime * (right - left);
    const y = velocity => bottom - velocity / maxSpeed * (bottom - top);

    context.font = '12px "Segoe UI", "Malgun Gothic", sans-serif';
    context.fillStyle = muted;
    context.strokeStyle = colors.getPropertyValue("--line").trim();
    context.textAlign = "left";
    context.fillText("속도 (cm/s)", left, 16);
    for (let velocity = 0; velocity <= maxSpeed; velocity += 200) {
      const row = y(velocity);
      context.textAlign = "right";
      context.fillText(String(velocity), left - 6, row + 4);
      context.beginPath();
      context.moveTo(left, row);
      context.lineTo(right, row);
      context.stroke();
    }
    context.textAlign = "center";
    for (let time = 0; time <= maxTime; time += 0.5) {
      context.fillText(String(time), x(time), bottom + 16);
    }
    context.fillText("시간 (초)", (left + right) / 2, height - 5);

    function drawCurve(topSpeed, accel, color, dash) {
      const endOfRamp = Math.min(topSpeed / accel, maxTime);
      context.beginPath();
      context.moveTo(x(0), y(0));
      context.lineTo(x(endOfRamp), y(Math.min(accel * endOfRamp, topSpeed)));
      context.lineTo(x(maxTime), y(Math.min(accel * maxTime, topSpeed)));
      context.strokeStyle = color;
      context.lineWidth = dash.length ? 2 : 3;
      context.setLineDash(dash);
      context.stroke();
      context.setLineDash([]);
    }

    const sampleX = x(0.5);
    context.beginPath();
    context.moveTo(sampleX, top);
    context.lineTo(sampleX, bottom);
    context.strokeStyle = muted;
    context.setLineDash([2, 4]);
    context.stroke();

    drawCurve(baseline.speed, baseline.acceleration, muted, [5, 4]);
    drawCurve(currentSpeed, currentAcceleration, accent, []);

    context.beginPath();
    context.arc(sampleX, y(speedAt(0.5)), 5, 0, Math.PI * 2);
    context.fillStyle = accent;
    context.fill();
    context.strokeStyle = colors.getPropertyValue("--paper").trim();
    context.lineWidth = 2;
    context.stroke();
  }

  function update() {
    const currentSpeed = speed.valueAsNumber;
    const currentAcceleration = acceleration.valueAsNumber;
    speedValue.value = `${currentSpeed} cm/s`;
    accelerationValue.value = `${currentAcceleration} cm/s²`;
    result.textContent = `0.5초 후 ${speedAt(0.5)} cm/s, 1초 후 ${speedAt(1)} cm/s입니다. 최고 속도까지 ${(currentSpeed / currentAcceleration).toFixed(2)}초 걸립니다.`
      + (currentSpeed === baseline.speed && currentAcceleration === baseline.acceleration ? " 기준선과 실선이 겹칩니다." : "");
    draw();
  }

  speed.addEventListener("input", update);
  acceleration.addEventListener("input", update);
  function applyPreset(topSpeed, accel) {
    speed.value = topSpeed;
    acceleration.value = accel;
    update();
  }

  document.getElementById("cmc-reset").addEventListener("click", () => applyPreset(baseline.speed, baseline.acceleration));
  document.getElementById("cmc-half-speed").addEventListener("click", () => applyPreset(baseline.speed / 2, baseline.acceleration));
  document.getElementById("cmc-half-accel").addEventListener("click", () => applyPreset(baseline.speed, baseline.acceleration / 2));

  lab.hidden = false;
  update();
  new ResizeObserver(draw).observe(chart);
  new MutationObserver(draw).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
})();
