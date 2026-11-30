(() => {
  "use strict";

  const memories = Array.isArray(window.LIRIOS_MEMORIES) ? window.LIRIOS_MEMORIES : [];
  const root = document.getElementById("galeria");
  if (!root || !memories.length) return;

  const track = document.getElementById("galeriaFaixa");
  const viewport = document.getElementById("galeriaViewport");
  const dotsHost = document.getElementById("galeriaPontos");
  const prevButton = document.getElementById("galeriaAnterior");
  const nextButton = document.getElementById("galeriaProxima");
  const expandButton = document.getElementById("galeriaAmpliar");
  const liveRegion = document.getElementById("galeriaViva");
  const note = document.getElementById("galeriaNota");

  const dialog = document.getElementById("memoriaDialog");
  const dialogFrame = document.getElementById("memoriaMoldura");
  const dialogCaption = document.getElementById("memoriaDialogLegenda");
  const dialogAlt = document.getElementById("memoriaDialogAlt");
  const dialogClose = document.getElementById("memoriaFechar");
  const dialogPrev = document.getElementById("memoriaAnterior");
  const dialogNext = document.getElementById("memoriaProxima");

  if (!track || !viewport || !dotsHost) return;

  const state = { index: 0, cards: [], dots: [] };
  const MARK = "assets/images/memory-mark.svg";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function placeholder() {
    const wrap = element("div", "memory-card__placeholder");
    wrap.setAttribute("aria-hidden", "true");
    const mark = element("img");
    mark.src = MARK;
    mark.alt = "";
    wrap.appendChild(mark);
    wrap.appendChild(element("p", "", "Fotografia original pendente"));
    return wrap;
  }

  function buildCards() {
    const fragment = document.createDocumentFragment();

    memories.forEach((memory, index) => {
      const card = element("article", "memory-card");
      card.dataset.index = String(index);
      card.setAttribute("aria-label", `Memória: ${memory.caption}`);

      const frame = element("div", "memory-card__frame");
      const image = element("img", "memory-card__image");
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      frame.appendChild(image);
      frame.appendChild(placeholder());

      card.appendChild(frame);
      card.appendChild(element("p", "memory-card__caption", memory.caption));
      fragment.appendChild(card);
      state.cards.push(card);
    });

    track.appendChild(fragment);
  }

  // Manifesto local: evita requisições 404 quando as fotos ainda não foram adicionadas.
  function loadManifest() {
    if (typeof fetch !== "function") return Promise.resolve(new Set());

    return fetch("assets/data/galeria-manifest.json", { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) return new Set();
        return response.json();
      })
      .then((data) => {
        const files = data && Array.isArray(data.fotos) ? data.fotos : [];
        return new Set(files.filter((file) => typeof file === "string"));
      })
      .catch(() => new Set());
  }

  function resolveImages() {
    return loadManifest().then((availableFiles) => {
      return memories.map((memory, index) => {
        const fileName = memory.src.split("/").pop();
        const available = availableFiles.has(fileName);
        const card = state.cards[index];
        if (!card) return false;

        if (available) {
          const image = card.querySelector(".memory-card__image");
          if (image) {
            image.src = memory.src;
            image.alt = memory.alt || memory.caption;
          }
          card.classList.add("has-image");
        } else {
          const image = card.querySelector(".memory-card__image");
          if (image) image.remove();
          card.classList.add("is-missing");
        }

        return available;
      });
    });
  }

  function buildDots() {
    const fragment = document.createDocumentFragment();

    memories.forEach((memory, index) => {
      const dot = element("button", "gallery__dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Ver memória: ${memory.caption}`);
      dot.setAttribute("aria-pressed", "false");
      dot.title = memory.label || memory.caption;
      dot.addEventListener("click", () => goTo(index));
      fragment.appendChild(dot);
      state.dots.push(dot);
    });

    dotsHost.appendChild(fragment);
  }

  function stepSize() {
    if (state.cards.length < 2) return state.cards[0] ? state.cards[0].offsetWidth : 0;
    return Math.abs(state.cards[1].offsetLeft - state.cards[0].offsetLeft);
  }

  function applyPosition(animate = true) {
    if (!animate) {
      track.style.transition = "none";
      window.requestAnimationFrame(() => { track.style.transition = ""; });
    }
    const offset = stepSize() * state.index;
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  }

  function updateControls() {
    state.dots.forEach((dot, index) => {
      dot.setAttribute("aria-pressed", index === state.index ? "true" : "false");
    });

    if (prevButton) prevButton.disabled = state.index === 0;
    if (nextButton) nextButton.disabled = state.index === memories.length - 1;

    if (liveRegion) {
      const current = memories[state.index];
      liveRegion.textContent = `Memória atual: ${current ? current.caption : ""}`;
    }
  }

  function goTo(index, animate = true) {
    const bounded = Math.min(memories.length - 1, Math.max(0, index));
    state.index = bounded;
    applyPosition(animate);
    updateControls();
  }

  function renderDialog(index) {
    if (!dialogFrame || !dialogCaption || !dialogAlt) return;
    const memory = memories[index];
    if (!memory) return;

    dialogFrame.replaceChildren();
    const card = state.cards[index];
    const hasImage = card && card.classList.contains("has-image");

    if (hasImage) {
      const image = element("img");
      image.src = memory.src;
      image.alt = memory.alt || memory.caption;
      image.decoding = "async";
      dialogFrame.appendChild(image);
    } else {
      const framePlaceholder = placeholder();
      framePlaceholder.classList.remove("memory-card__placeholder");
      framePlaceholder.classList.add("memory-dialog__placeholder");
      framePlaceholder.removeAttribute("aria-hidden");
      dialogFrame.appendChild(framePlaceholder);
    }

    dialogCaption.textContent = memory.caption;
    dialogAlt.textContent = memory.alt || "";

    if (dialogPrev) dialogPrev.disabled = index === 0;
    if (dialogNext) dialogNext.disabled = index === memories.length - 1;
  }

  function openMemory(index) {
    renderDialog(index);
    const helper = window.LIRIOS_DIALOG;
    if (helper && dialog) helper.openDialog(dialog, expandButton);
    else if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  }

  /* ---------- Ligação dos controles ---------- */
  if (prevButton) prevButton.addEventListener("click", () => goTo(state.index - 1));
  if (nextButton) nextButton.addEventListener("click", () => goTo(state.index + 1));
  if (expandButton) expandButton.addEventListener("click", () => openMemory(state.index));

  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(state.index + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); goTo(state.index - 1); }
    if (event.key === "Home") { event.preventDefault(); goTo(0); }
    if (event.key === "End") { event.preventDefault(); goTo(memories.length - 1); }
  });

  let pointerStart = null;
  viewport.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  viewport.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    goTo(state.index + (dx < 0 ? 1 : -1));
  });

  viewport.addEventListener("pointercancel", () => { pointerStart = null; });

  if (dialog) {
    if (dialogClose) dialogClose.addEventListener("click", () => {
      const helper = window.LIRIOS_DIALOG;
      if (helper) helper.closeDialog(dialog);
      else dialog.close();
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const helper = window.LIRIOS_DIALOG;
        if (helper) helper.closeDialog(dialog);
        else dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      if (expandButton) expandButton.focus();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" && dialogNext && !dialogNext.disabled) {
        event.preventDefault();
        goTo(state.index + 1);
        renderDialog(state.index);
      }
      if (event.key === "ArrowLeft" && dialogPrev && !dialogPrev.disabled) {
        event.preventDefault();
        goTo(state.index - 1);
        renderDialog(state.index);
      }
    });

    if (dialogPrev) dialogPrev.addEventListener("click", () => {
      goTo(state.index - 1);
      renderDialog(state.index);
    });

    if (dialogNext) dialogNext.addEventListener("click", () => {
      goTo(state.index + 1);
      renderDialog(state.index);
    });
  }

  window.addEventListener("resize", () => applyPosition(false), { passive: true });

  /* ---------- Inicialização ---------- */
  buildCards();
  buildDots();
  root.dataset.state = "loading";
  goTo(0, false);

  resolveImages().then((results) => {
    const missing = results.filter((available) => !available).length;
    root.dataset.state = "ready";
    applyPosition(false);

    if (missing && note) {
      note.textContent = "As fotografias originais aparecem aqui assim que seus arquivos forem adicionados à pasta da galeria.";
      note.hidden = false;
    }
  });
})();
