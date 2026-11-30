(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const opening = $("#abertura");
  const enterButton = $("#entrar");
  const site = $("#conteudo");
  const progressBar = $("#progressBar");
  const video = $("#memoryVideo");
  const letterButton = $("#abrirCarta");
  const letterDialog = $("#cartaDialog");

  /* ---------- Abertura ---------- */
  let entered = false;

  function enterExperience() {
    if (entered || !opening || !site) return;
    entered = true;

    document.documentElement.classList.add("is-entered");
    opening.classList.add("is-leaving");
    site.classList.add("is-visible");
    site.removeAttribute("aria-hidden");
    site.removeAttribute("inert");
    site.inert = false;

    // O player externo só é requisitado depois do toque no lírio.
    if (video && video.dataset.src && !video.src) {
      video.src = video.dataset.src;
      video.loading = "eager";
    }

    const finish = () => {
      opening.hidden = true;
      window.scrollTo({ top: 0, behavior: "auto" });
      updateProgress();
      site.focus({ preventScroll: true });
    };

    if (reduceMotion.matches) finish();
    else window.setTimeout(finish, 820);
  }

  if (enterButton) {
    enterButton.addEventListener("click", enterExperience);
    enterButton.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        enterExperience();
      }
    });
  }

  /* ---------- Progresso de leitura ---------- */
  let ticking = false;

  function updateProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateProgress();
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  /* ---------- Revelação suave das seções ---------- */
  const revealItems = $$("[data-reveal]");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Navegação ativa ---------- */
  const navLinks = $$(".topbar nav a");
  const observedSections = $$("#historia, #lembrancas, #musica, #encerro");

  if ("IntersectionObserver" in window && observedSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
          if (isCurrent) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-32% 0px -56% 0px", threshold: 0 });

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Carta final ---------- */
  function openDialog(dialog, opener) {
    if (!dialog) return;
    dialog.dataset.openerId = opener && opener.id ? opener.id : "";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  if (letterButton && letterDialog) {
    letterButton.addEventListener("click", () => openDialog(letterDialog, letterButton));

    $$("[data-fechar-carta]", letterDialog).forEach((button) => {
      button.addEventListener("click", () => closeDialog(letterDialog));
    });

    letterDialog.addEventListener("click", (event) => {
      if (event.target === letterDialog) closeDialog(letterDialog);
    });

    letterDialog.addEventListener("close", () => {
      const opener = document.getElementById(letterDialog.dataset.openerId || "");
      if (opener) opener.focus();
    });
  }

  window.LIRIOS_DIALOG = { openDialog, closeDialog, reduceMotion };
})();
