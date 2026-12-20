(() => {
  "use strict";

  for (const pair of document.querySelectorAll("[data-zoom-label]")) {
    const images = pair.querySelectorAll("img[data-focus]");
    if (!images.length) continue;

    for (const image of images) {
      const [zoom, x, y] = image.dataset.focus.split(" ").map(Number);
      const link = image.closest("a");
      // The focus point uses percentages of the full capture. Keep the source link intact.
      link.classList.add("focus-frame");
      link.style.setProperty("--zoom", zoom);
      link.style.setProperty("--start-x", (x - 50 / zoom) + "%");
      link.style.setProperty("--start-y", (y - 50 / zoom) + "%");
    }

    const tools = document.createElement("div");
    tools.className = "viewport-tools";
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.textContent = pair.dataset.zoomLabel;
    const caption = document.createElement("span");
    caption.setAttribute("role", "status");
    caption.textContent = "원본 구도";
    button.addEventListener("click", () => {
      const enlarged = pair.classList.toggle("is-enlarged");
      button.setAttribute("aria-pressed", String(enlarged));
      caption.textContent = enlarged ? "확대 중 · 다시 누르면 원본 구도로 돌아갑니다." : "원본 구도";
    });
    tools.append(button, caption);
    pair.before(tools);
  }
})();
