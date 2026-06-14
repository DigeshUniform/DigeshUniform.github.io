/* ============================================================
   DIGESH — Interactions
   Theme, language, header, mobile menu, scroll reveals,
   scroll-scrubbed hero video, marquee, forms.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------- THEME -------------------- */
  const THEME_KEY = "digesh-theme";

  function currentTheme() {
    return root.classList.contains("dark") ? "dark" : "light";
  }
  function setTheme(theme) {
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }
  function initThemeToggles() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    });
  }

  /* -------------------- LANGUAGE -------------------- */
  function initLanguage() {
    const initial = window.DigeshI18n.resolveInitial();
    // clone marquee BEFORE first apply so clones inherit data-i18n + get translated
    setupMarquee();
    window.DigeshI18n.apply(initial);

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.DigeshI18n.apply(btn.getAttribute("data-lang"));
      });
    });
  }

  /* -------------------- HEADER -------------------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* -------------------- MOBILE MENU -------------------- */
  function initMobileMenu() {
    const header = document.querySelector(".site-header");
    const menu = document.getElementById("mobile-menu");
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtn = document.querySelector("[data-menu-close]");
    if (!menu || !openBtn) return;

    const open = () => {
      menu.classList.add("is-open");
      if (header) header.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      menu.classList.remove("is-open");
      if (header) header.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) close();
    });
  }

  /* -------------------- SCROLL REVEAL -------------------- */
  function initReveal() {
    // NB: only .reveal / .reveal-fade are observed. The clip-wipe (.clip-in) is
    // driven by its nearest .reveal ancestor — observing a clip-path:inset(…100%)
    // element directly deadlocks IntersectionObserver (zero intersection area).
    const els = document.querySelectorAll(".reveal, .reveal-fade");
    if (!("IntersectionObserver" in window) || prefersReduced) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* -------------------- MARQUEE -------------------- */
  function setupMarquee() {
    document.querySelectorAll("[data-marquee]").forEach((track) => {
      if (track.dataset.cloned === "true") return;
      const items = Array.from(track.children);
      items.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      track.dataset.cloned = "true";
    });
  }

  /* -------------------- HERO SCROLL-SCRUB VIDEO -------------------- */
  function initHeroVideo() {
    const scroller = document.querySelector(".hero-scroll");
    if (!scroller) return;
    const video = scroller.querySelector(".hero-video");
    const content = scroller.querySelector(".hero-content");
    const cue = scroller.querySelector("[data-scroll-cue]");
    if (!video) return;

    // Devices/contexts where scroll-scrubbing is unreliable → graceful fallback.
    const canScrub =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !prefersReduced &&
      window.innerWidth >= 1024;

    if (!canScrub) {
      // Simple, reliable: collapse the tall track and autoplay a muted loop.
      scroller.classList.add("is-simple");
      video.muted = true;
      video.loop = true;
      video.setAttribute("playsinline", "");
      if (prefersReduced) {
        // Keep a still frame for reduced-motion users.
        video.removeAttribute("autoplay");
        video.pause();
      } else {
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      }
      return;
    }

    // Scrub mode
    video.muted = true;
    video.pause();
    let duration = 0;
    let target = 0;
    let currentT = 0;
    let raf = null;

    const onMeta = () => {
      duration = video.duration || 0;
    };
    if (video.readyState >= 1) onMeta();
    video.addEventListener("loadedmetadata", onMeta);

    function progress() {
      const rect = scroller.getBoundingClientRect();
      const total = scroller.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      return total > 0 ? scrolled / total : 0;
    }

    function tick() {
      // ease toward target time for buttery scrubbing (all-intra video → cheap seeks)
      currentT += (target - currentT) * 0.16;
      if (duration && Math.abs(target - currentT) > 0.001) {
        try {
          video.currentTime = currentT;
        } catch (e) {}
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    }

    function onScroll() {
      const p = progress();
      if (duration) target = p * duration;
      // fade the headline out over the last third of the scrub
      if (content) {
        const o = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.4);
        content.style.opacity = o.toFixed(3);
        content.style.transform = "translateY(" + (-p * 40).toFixed(1) + "px)";
      }
      if (cue) cue.style.opacity = p > 0.04 ? "0" : "";
      if (!raf) raf = requestAnimationFrame(tick);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    // prime first frame
    video.addEventListener("loadeddata", () => {
      try {
        video.currentTime = 0.001;
      } catch (e) {}
      onScroll();
    });
  }

  /* -------------------- FORMS (front-end only) -------------------- */
  function initForms() {
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
      const note = form.querySelector("[data-form-note]");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        if (note) {
          note.hidden = false;
          note.classList.add("is-visible");
        }
        form.reset();
        if (note && typeof note.scrollIntoView === "function") {
          note.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
        }
      });
    });
  }

  /* -------------------- FOOTER YEAR -------------------- */
  function initYear() {
    const y = new Date().getFullYear();
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = y));
  }

  /* -------------------- INIT -------------------- */
  function init() {
    initThemeToggles();
    initLanguage();
    initHeader();
    initMobileMenu();
    initHeroVideo();
    initReveal();
    initForms();
    initYear();
    // enable theme colour transitions only after first paint
    requestAnimationFrame(() => root.classList.add("theme-ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
