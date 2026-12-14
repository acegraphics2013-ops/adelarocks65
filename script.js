(function () {
  "use strict";

  const data = window.ADELA_EVENT_DATA;
  if (!data) return;

  // Helper to safely set text
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  // Hydrate Event Metadata from data.js
  function hydrateEventMeta() {
    const ev = data.event;
    setText("hero-org", ev.organization);
    setText("hero-tagline", ev.tagline.toUpperCase());
    setText("hero-subtitle", ev.subtitle);
    setText("hero-date-meta", `${ev.displayDate} · Part I: ${ev.daytimeReviewTime} · Part II: ${ev.showTime}`);
    setText("info-date", ev.displayDate);
    setText("info-time", `Part I Review: ${ev.daytimeReviewTime} · Part II Gala: ${ev.showTime}`);
    setText("info-venue", ev.venueName);
    setText("info-address", ev.venueAddress);
    setText("info-dress", ev.dressCode);
    setText("info-hosts", ev.hosts);

    const bannerImg = document.getElementById("hero-banner-img");
    if (bannerImg && ev.bannerImage) {
      bannerImg.src = ev.bannerImage;
    }
  }

  // Live Countdown Timer
  function startCountdown() {
    const targetMs = new Date(data.event.targetDateISO).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    const tick = () => {
      const diff = targetMs - Date.now();
      if (Number.isNaN(targetMs) || diff <= 0) {
        setText("cd-days", "00");
        setText("cd-hours", "00");
        setText("cd-minutes", "00");
        setText("cd-seconds", "00");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setText("cd-days", pad(days));
      setText("cd-hours", pad(hours));
      setText("cd-minutes", pad(minutes));
      setText("cd-seconds", pad(seconds));
    };

    tick();
    window.setInterval(tick, 1000);
  }

  // Render Program Setlist
  function renderProgram(filterPart = "all") {
    const container = document.getElementById("program-list");
    if (!container) return;

    const items =
      filterPart === "all"
        ? data.program
        : data.program.filter((item) => item.part === filterPart);

    container.replaceChildren();

    items.forEach((act) => {
      const card = document.createElement("article");
      card.className = "act-card card";

      const timeCol = document.createElement("div");
      timeCol.className = "act-time-col";

      const actNum = document.createElement("span");
      actNum.className = "act-num";
      actNum.textContent = act.actNumber;

      const actTime = document.createElement("strong");
      actTime.className = "act-time";
      actTime.textContent = act.time;

      const actDur = document.createElement("span");
      actDur.className = "act-duration";
      actDur.textContent = act.duration;

      timeCol.append(actNum, actTime, actDur);

      const mainCol = document.createElement("div");
      const partSpan = document.createElement("span");
      partSpan.className = "act-part";
      partSpan.textContent = act.partLabel;

      const title = document.createElement("h3");
      title.className = "act-title";
      title.textContent = act.title;

      const desc = document.createElement("p");
      desc.className = "act-desc";
      desc.textContent = act.description;

      mainCol.append(partSpan, title, desc);

      if (Array.isArray(act.setlist) && act.setlist.length > 0) {
        const listEl = document.createElement(act.setlistOrdered === false ? "ul" : "ol");
        listEl.className = "act-setlist";
        act.setlist.forEach((songTitle) => {
          const li = document.createElement("li");
          li.textContent = songTitle;
          listEl.appendChild(li);
        });
        mainCol.appendChild(listEl);
      }

      if (act.performers && act.performers.trim()) {
        const perf = document.createElement("div");
        perf.className = "act-performers";
        perf.textContent = `Person Responsible: ${act.performers}`;
        mainCol.appendChild(perf);
      }

      const stageBadge = document.createElement("span");
      stageBadge.className = "stage-pill";
      stageBadge.textContent = act.stage;

      card.append(timeCol, mainCol, stageBadge);
      container.appendChild(card);
    });
  }

  function setupProgramTabs() {
    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProgram(btn.dataset.filter || "all");
      });
    });
  }

  // Render Milestones
  function renderMilestones() {
    const grid = document.getElementById("milestones-grid");
    if (!grid) return;
    grid.replaceChildren();

    data.milestones.forEach((m) => {
      const card = document.createElement("article");
      card.className = "milestone-card card";

      const era = document.createElement("span");
      era.className = "milestone-era";
      era.textContent = m.era;

      const title = document.createElement("h3");
      title.textContent = m.title;

      const summary = document.createElement("p");
      summary.textContent = m.summary;

      card.append(era, title, summary);
      grid.appendChild(card);
    });
  }

  // Render History Chapters (Old & New ASTMMC Building)
  function renderHistory() {
    const grid = document.getElementById("history-grid");
    if (!grid || !Array.isArray(data.history)) return;
    grid.replaceChildren();

    data.history.forEach((chapter) => {
      const card = document.createElement("article");
      card.className = "history-card card";

      const head = document.createElement("div");
      head.className = "history-head";

      const era = document.createElement("span");
      era.className = "history-era";
      era.textContent = chapter.era;

      const title = document.createElement("h3");
      title.className = "history-title";
      title.textContent = chapter.title;

      head.append(era, title);
      card.appendChild(head);

      chapter.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.className = "history-paragraph";
        p.textContent = text;
        card.appendChild(p);
      });

      grid.appendChild(card);
    });
  }

  // Render Highlights
  function renderHighlights() {
    const grid = document.getElementById("highlights-grid");
    if (!grid) return;
    grid.replaceChildren();

    data.highlights.forEach((h) => {
      const card = document.createElement("article");
      card.className = "highlight-card card";

      const badge = document.createElement("span");
      badge.className = "highlight-badge";
      badge.textContent = h.badge;

      const title = document.createElement("h3");
      title.textContent = h.title;

      const desc = document.createElement("p");
      desc.textContent = h.description;

      card.append(badge, title, desc);
      grid.appendChild(card);
    });
  }

  // Render FAQs
  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.replaceChildren();

    data.faqs.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = index === 0 ? "faq-item open" : "faq-item";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "faq-trigger";
      trigger.setAttribute("aria-expanded", index === 0 ? "true" : "false");

      const qText = document.createElement("span");
      qText.textContent = item.question;

      const icon = document.createElement("span");
      icon.className = "faq-icon";
      icon.textContent = "+";

      trigger.append(qText, icon);

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.textContent = item.answer;

      trigger.addEventListener("click", () => {
        const isOpen = wrapper.classList.toggle("open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      wrapper.append(trigger, panel);
      list.appendChild(wrapper);
    });
  }

  // Calendar (.ics) Download
  function setupCalendarDownload() {
    const btn = document.getElementById("add-calendar-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const start = new Date(data.event.targetDateISO);
      const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
      const toICS = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ASTMMC//Adela Rocks 65//EN",
        "BEGIN:VEVENT",
        `UID:adela-rocks-65-2026@astmmc`,
        `DTSTAMP:${toICS(new Date())}`,
        `DTSTART:${toICS(start)}`,
        `DTEND:${toICS(end)}`,
        `SUMMARY:${data.event.title}: ${data.event.tagline} (${data.event.shortOrg})`,
        `DESCRIPTION:${data.event.subtitle} — Dress Code: ${data.event.dressCode}`,
        `LOCATION:${data.event.venueName}, ${data.event.venueAddress}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "adela-rocks-65-invitation.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // Program Print Handler
  function setupPrintProgram() {
    const printProgramBtn = document.getElementById("print-program-btn");
    if (printProgramBtn) {
      printProgramBtn.addEventListener("click", () => window.print());
    }
  }

  // Mobile Menu
  function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Ambient Gold Ember Sparkles
  function initSparkles() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("sparkle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 54 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -(Math.random() * 0.58 + 0.18),
      alpha: Math.random() * 0.65 + 0.2,
      isSilver: idx % 4 === 0
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isSilver
          ? `rgba(226, 232, 240, ${p.alpha * 0.75})`
          : `rgba(245, 208, 97, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    draw();
  }

  // Boot
  hydrateEventMeta();
  startCountdown();
  renderProgram("all");
  setupProgramTabs();
  renderMilestones();
  renderHistory();
  renderHighlights();
  renderFaqs();
  setupCalendarDownload();
  setupPrintProgram();
  setupMobileNav();
  initSparkles();
})();
