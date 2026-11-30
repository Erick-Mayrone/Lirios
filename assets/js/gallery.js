(() => {
  "use strict";

  const cards = [...document.querySelectorAll("[data-memory]")];
  const dialog = document.getElementById("memoryDialog");
  const image = document.getElementById("dialogImage");
  const title = document.getElementById("dialogTitle");
  const text = document.getElementById("dialogText");
  const closeButton = document.getElementById("closeMemory");
  const previousButton = document.getElementById("previousMemory");
  const nextButton = document.getElementById("nextMemory");
  if (!cards.length || !dialog || !image || !title || !text) return;

  let current = 0;
  let opener = null;
  let pointerStart = null;

  function render(index) {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    const cardImage = card.querySelector("img");
    const cardTitle = card.querySelector(".memory-card__title");
    const cardText = card.querySelector(".memory-card__text");
    if (!cardImage || !cardTitle || !cardText) return;
    image.src = cardImage.currentSrc || cardImage.src;
    image.alt = cardImage.alt;
    title.textContent = cardTitle.textContent.trim();
    text.textContent = cardText.textContent.trim();
    image.alt = cardImage.alt;
  }

  function open(index, source) {
    opener = source || cards[index];
    render(index);
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  cards.forEach((card, index) => card.addEventListener("click", () => open(index, card)));
  closeButton?.addEventListener("click", close);
  previousButton?.addEventListener("click", () => render(current - 1));
  nextButton?.addEventListener("click", () => render(current + 1));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener("close", () => {
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      render(current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      render(current + 1);
    }
  });

  // Touch and pointer swipe support in the full-screen viewer.
  dialog.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  dialog.addEventListener("pointerup", event => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    render(current + (dx < 0 ? 1 : -1));
  });
  dialog.addEventListener("pointercancel", () => { pointerStart = null; });
})();
