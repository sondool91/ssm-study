(() => {
  "use strict";
  const lesson = document.querySelector("[data-interview-lesson]");
  if (!lesson) return;

  const questions = Array.from(lesson.querySelectorAll("[data-question]"));
  const markers = questions.map(question => question.querySelector("[data-practiced]"));
  const progress = document.getElementById("practice-progress");
  const nextButton = document.getElementById("practice-next");
  const timerButton = document.getElementById("practice-timer");
  const resetTimerButton = document.getElementById("practice-timer-reset");
  const clock = document.getElementById("practice-clock");
  const timerStatus = document.getElementById("timer-status");
  const savedKey = "interview-practice-lionheart-0001";
  let position = -1;
  let secondsLeft = 60;
  let timerId;
  let deadline;
  let practiced = new Set();

  try {
    const stored = JSON.parse(localStorage.getItem(savedKey) || "[]");
    if (Array.isArray(stored)) practiced = new Set(stored);
  } catch (_) { /* Practice controls also work when file storage is unavailable. */ }

  function updateProgress() {
    const count = markers.filter(marker => marker.checked).length;
    progress.textContent = count + " / " + questions.length + "문항 말해 봄";
  }

  markers.forEach(marker => {
    marker.checked = practiced.has(marker.value);
    marker.addEventListener("change", () => {
      if (marker.checked) practiced.add(marker.value);
      else practiced.delete(marker.value);
      try { localStorage.setItem(savedKey, JSON.stringify(Array.from(practiced))); } catch (_) {}
      updateProgress();
    });
  });
  updateProgress();

  const weightSlider = lesson.querySelector("#weight-value");
  if (weightSlider) {
    const ranges = [...lesson.querySelectorAll(".weight-strip [data-end]")];
    const result = lesson.querySelector("#weight-result");

    function showSelection() {
      const value = weightSlider.valueAsNumber;
      const index = ranges.findIndex(range => value < Number(range.dataset.end));
      ranges.forEach((range, i) => range.classList.toggle("selected", i === index));
      result.value = "난수 " + value + " → 스킬 " + (index + 1) + " 선택";
    }

    weightSlider.addEventListener("input", showSelection);
    showSelection();
    lesson.querySelector("#weight-controls").hidden = false;
  }

  const order = questions.slice();
  for (let index = order.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }

  nextButton.addEventListener("click", () => {
    const currentId = location.hash.slice(1);
    do {
      position = (position + 1) % order.length;
    } while (order[position].id === currentId && order.length > 1);

    const question = order[position];
    question.querySelectorAll("details").forEach(details => { details.open = false; });
    location.hash = question.id;
    question.focus({ preventScroll: true });
    question.scrollIntoView({ block: "start" });
  });

  function drawTimer() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, "0");
    clock.textContent = minutes + ":" + seconds;
    timerButton.textContent = timerId ? "일시정지" : secondsLeft > 0 && secondsLeft < 60 ? "계속하기" : "60초 시작";
  }

  function stopTimer() {
    window.clearInterval(timerId);
    timerId = undefined;
  }

  function tickTimer() {
    secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!secondsLeft) {
      stopTimer();
      timerStatus.textContent = "60초가 지났습니다. 답변을 펼쳐 비교해 보세요.";
    }
    drawTimer();
  }

  timerButton.addEventListener("click", () => {
    if (timerId) {
      tickTimer();
      stopTimer();
    } else {
      if (secondsLeft === 0) secondsLeft = 60;
      timerStatus.textContent = "";
      deadline = Date.now() + secondsLeft * 1000;
      timerId = window.setInterval(tickTimer, 200);
    }
    drawTimer();
  });

  resetTimerButton.addEventListener("click", () => {
    stopTimer();
    secondsLeft = 60;
    timerStatus.textContent = "";
    drawTimer();
  });
})();
