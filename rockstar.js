/* rockstar.js
   Page chrome & interaction layer: navigation, scrollspy, reveal motion,
   back-to-top, share/copy, and toasts. Rendering stays in script.js. */

(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Toast ---------- */

  let toastTimer = null;

  function toast(message) {
    const node = document.getElementById("toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove("is-visible"), 3400);
  }

  window.AR = window.AR || {};
  window.AR.toast = toast;

  /* ---------- Mobile navigation ---------- */

  const body = document.body;
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const scrim = document.getElementById("nav-scrim");

  const navIsOpen = () => body.classList.contains("nav-open");
  let navFocusTimer = null;

  function setNav(open, options) {
    const settings = options || {};
    body.classList.toggle("nav-open", open);

    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    if (scrim) scrim.hidden = !open;

    if (open && settings.focusFirst && menu) {
      const firstLink = menu.querySelector("a");
      if (firstLink) {
        window.clearTimeout(navFocusTimer);
        navFocusTimer = window.setTimeout(
          () => {
            if (navIsOpen() && document.activeElement === toggle) {
              firstLink.focus({ preventScroll: true });
            }
          },
          reducedMotion.matches ? 20 : 270
        );
      }
    }

    if (!open && settings.returnFocus && toggle) {
      toggle.focus({ preventScroll: true });
    }
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      setNav(!navIsOpen(), { focusFirst: !navIsOpen() });
    });

    if (scrim) {
      scrim.addEventListener("click", () => setNav(false, { returnFocus: true }));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navIsOpen()) {
        setNav(false, { returnFocus: true });
        return;
      }

      if (event.key !== "Tab" || !navIsOpen()) return;

      const shell = document.querySelector(".nav-shell");
      const focusables = shell
        ? $$("a[href], button:not([disabled])", shell).filter(
            (element) => element.getClientRects().length > 0
          )
        : [];
      if (focusables.length < 2) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (!navIsOpen()) return;
      if (event.target.closest("#nav-menu") || event.target.closest("#nav-toggle")) return;
      setNav(false);
    });

    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => setNav(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && navIsOpen()) setNav(false);
    });
  }

  /* ---------- Scroll progress, header state, back-to-top ---------- */

  const header = $(".site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const toTop = document.getElementById("to-top");
  let scrollQueued = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = documentHeight - viewportHeight;

    if (progressBar) {
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if (header) header.classList.toggle("is-scrolled", scrollY > 12);
    if (toTop) toTop.classList.toggle("is-visible", scrollY > 620);

    updateActiveLink();
    scrollQueued = false;
  }

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });
  }

  /* ---------- Scrollspy ---------- */

  const navLinks = $$(".nav-link");
  const sectionLinks = new Map();
  let activeLink = null;

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.charAt(0) !== "#") return;
    const target =
      href === "#top" ? document.querySelector(".hero") : document.getElementById(href.slice(1));
    if (target) sectionLinks.set(target, link);
  });

  const sections = Array.from(sectionLinks.keys());

  function setActiveLink(link) {
    if (!link || link === activeLink) return;
    activeLink = link;
    navLinks.forEach((candidate) => {
      const isActive = candidate === link;
      candidate.classList.toggle("is-active", isActive);
      if (isActive) candidate.setAttribute("aria-current", "location");
      else candidate.removeAttribute("aria-current");
    });
  }

  function updateActiveLink() {
    if (!sections.length) return;
    const probe = 160;
    let current = sections[0];

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= probe) current = section;
    });

    const atBottom =
      window.innerHeight + (window.scrollY || window.pageYOffset) >=
      document.documentElement.scrollHeight - 48;
    if (atBottom) current = sections[sections.length - 1];

    setActiveLink(sectionLinks.get(current));
  }

  /* ---------- Reveal on scroll ---------- */

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealTargets = $$(
      ".section-header, .invite-letter, .detail-card, .act-card, .stat-box, .milestone-card, .history-card, .highlight-card, .attire-copy, .attire-figure, .faq-item, .faq-aside"
    );

    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach((element) => observer.observe(element));
  }

  /* ---------- Share & copy ---------- */

  const shareTitle = "ADELA ROCKS · 65 Years Strong";
  const shareText =
    "You're invited: ADELA ROCKS — 65th Anniversary & 2026 Year-End Celebration on December 17, 2026.";

  async function copyInviteLink() {
    const url = window.location.href;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        toast("Invite link copied — share the spotlight!");
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = url;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-1000px";
      document.body.appendChild(helper);
      helper.select();

      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (copyError) {
        copied = false;
      }
      helper.remove();

      toast(
        copied
          ? "Invite link copied — share the spotlight!"
          : "Copy the address from your browser to share the invite."
      );
    }
  }

  async function shareInvite() {
    const payload = { title: shareTitle, text: shareText, url: window.location.href };

    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    copyInviteLink();
  }

  $$("[data-share-btn]").forEach((button) => {
    button.addEventListener("click", shareInvite);
  });

  $$("[data-copy-btn]").forEach((button) => {
    button.addEventListener("click", copyInviteLink);
  });

  // Downloading a calendar file is the end of the task; close the mobile drawer.
  $$("[data-calendar-btn]").forEach((button) => {
    button.addEventListener("click", () => {
      if (navIsOpen()) setNav(false);
    });
  });

  /* ---------- Boot ---------- */

  updateScrollUI();
  window.addEventListener("load", updateScrollUI);
  window.addEventListener("pageshow", updateScrollUI);

  /* ---------- Background music ---------- */

  const musicToggle = document.getElementById("music-toggle");
  const musicFrame = document.getElementById("music-frame");
  let isPlaying = false;

  // Load the local MP3 once the page is ready
  if (musicToggle && musicFrame) {
    // Create the audio element; start muted so browsers allow autoplay
    const audio = document.createElement("audio");
    audio.src = "./assets/Bon Jovi - It's My Life (Lyrics).mp3";
    audio.preload = "auto";
    audio.volume = 0.8;
    audio.muted = true;           // start muted → satisfies autoplay policy
    audio.loop = true;
    // Make it visible so browsers don't block hidden elements; position off-screen
    audio.style.cssText = "position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;";
    musicFrame.appendChild(audio);

    // On first user gesture (click toggle), unmute and play
    musicToggle.addEventListener("click", () => {
      if (isPlaying) {
        // Pause the music
        audio.pause();
        isPlaying = false;
        musicToggle.setAttribute("aria-pressed", "false");
        musicToggle.setAttribute("title", "Background music: It's My Life — Bon Jovi");
        musicToggle.textContent = "Play music";
        musicToggle.classList.remove("is-playing");
        return;
      }

      // Unmute first (required by browsers after the user gesture)
      audio.muted = false;

      // Play — this is now allowed because the user clicked
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          isPlaying = true;
          musicToggle.setAttribute("aria-pressed", "true");
          musicToggle.setAttribute("title", "Pause background music: It's My Life — Bon Jovi");
          musicToggle.textContent = "Pause music";
          musicToggle.classList.add("is-playing");
        }).catch((err) => {
          // Fallback: show prompt if even after gesture autoplay is blocked
          console.log("Autoplay blocked:", err);
          musicToggle.textContent = "Click to enable music";
          musicToggle.title = "Enable background music — click once to unmute";
        };
      }

      // Light retry in case the first play() promise rejection is transient
      setTimeout(() => {
        if (!isPlaying) {
          audio.muted = false;
          const retryPlay = audio.play();
          if (retryPlay !== undefined) {
            retryPlay.then(() => {
              isPlaying = true;
              musicToggle.setAttribute("aria-pressed", "true");
              musicToggle.setAttribute("title", "Pause background music: It's My Life — Bon Jovi");
              musicToggle.textContent = "Pause music";
              musicToggle.classList.add("is-playing");
            });
          }
        }
      }, 150);
    });
  }
})();
