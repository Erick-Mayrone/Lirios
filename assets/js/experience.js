(() => {
  "use strict";

  const entry = document.getElementById("entry");
  const preloader = document.getElementById("preloader");
  const enterButton = document.getElementById("enterExperience");
  const experience = document.getElementById("experience");
  const progress = document.getElementById("readingProgress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let entered = false;

  function revealEntry() {
    if (preloader) preloader.classList.add("is-done");
    if (entry) entry.classList.add("is-ready");
  }

  if (document.readyState === "complete") {
    requestAnimationFrame(revealEntry);
  } else {
    window.addEventListener("load", revealEntry, { once: true });
  }
  // Never leave the loading veil on screen if a third-party resource stalls.
  window.setTimeout(revealEntry, 5000);

  function openExperience() {
    if (entered || !entry || !experience) return;
    entered = true;
    entry.classList.add("is-leaving");
    experience.inert = false;
    experience.removeAttribute("inert");
    experience.removeAttribute("aria-hidden");
    experience.classList.add("is-open");
    document.querySelector(".reading-progress")?.classList.add("is-visible");
    const video = experience.querySelector(".video-section iframe[data-src]");
    if (video && !video.src) {
      video.src = video.dataset.src;
      video.loading = "eager";
    }
    if (video) video.loading = "eager";
    document.body.classList.add("has-entered");

    const finish = () => {
      entry.hidden = true;
      window.scrollTo({ top: 0, behavior: "auto" });
      updateProgress();
      const first = document.querySelector(".video-section");
      if (first && reduceMotion.matches) first.classList.add("is-visible");
    };
    if (reduceMotion.matches) finish();
    else window.setTimeout(finish, 820);
  }

  if (enterButton) enterButton.addEventListener("click", openExperience);

  let scrollQueued = false;
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      updateProgress();
      scrollQueued = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  const revealItems = [...document.querySelectorAll(".section-reveal")];
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach(item => observer.observe(item));
  }

  const letterDialog = document.getElementById("letterDialog");
  const openLetter = document.getElementById("openLetter");
  const closeLetter = document.getElementById("closeLetter");
  if (letterDialog && openLetter) {
    openLetter.addEventListener("click", () => {
      if (typeof letterDialog.showModal === "function") letterDialog.showModal();
    });
    closeLetter?.addEventListener("click", () => letterDialog.close());
    letterDialog.addEventListener("click", event => {
      if (event.target === letterDialog) letterDialog.close();
    });
  }


})();
