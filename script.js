(function () {
  "use strict";

  const data = window.ADELA_EVENT_DATA;
  if (!data || !data.event) return;

  const event = data.event;
  const TZ = "Asia/Manila";
  const eventDate = String(event.targetDateISO || "").slice(0, 10);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) node.textContent = value;
  };

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };

  const toMinutes = (hhmm) => {
    const [hours, minutes] = String(hhmm).split(":").map(Number);
    return hours * 60 + minutes;
  };

  const dateLabel = String(event.displayDate || "").replace(" | ", " · ");

  /* ---------- Hydrate event metadata ---------- */

  function hydrateEventMeta() {
    setText("hero-org", event.organization);
    setText("hero-tagline", String(event.tagline || "").toUpperCase());
    setText("hero-subtitle", event.subtitle);
    setText("hero-date", event.shortDate || dateLabel);
    setText("hero-venue", event.venueShort || event.venueName);
    setText("hero-dress", event.dressCode);
    setText(
      "hero-date-meta",
      `${dateLabel} · Part I: ${event.daytimeReviewTime} · Part II: ${event.showTime}`
    );

    setText("info-date", dateLabel);
    setText("info-time", `Part I Review: ${event.daytimeReviewTime} · Part II Gala: ${event.showTime}`);
    setText("info-venue", event.venueName);
    setText("info-address", event.venueAddress);
    setText("info-dress", event.dressCode);
    setText("info-hosts", event.hosts);

    const banner = document.getElementById("hero-banner-img");
    if (banner && event.bannerImage) banner.src = event.bannerImage;

    const status = document.getElementById("countdown-status-text");
    if (status) {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: TZ,
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        })
          .format(new Date(event.targetDateISO))
          .replace(",", " ·");
        status.textContent = `${formatted} PHT`;
      } catch (error) {
        status.textContent = "Dec 17 · 6:00 PM PHT";
      }
    }
  }

  /* ---------- Countdown ---------- */

  function startCountdown() {
    const target = Date.parse(event.targetDateISO);
    const fallbackEnd = Number.isNaN(target) ? Date.now() : target + 5 * 60 * 60 * 1000;
    const end = Date.parse(event.encoreEndISO || event.endDateISO || "") || fallbackEnd;
    const card = $(".countdown-card");
    const label = document.getElementById("countdown-label");
    const status = document.getElementById("countdown-status-text");
    const pad = (value) => String(Math.max(0, value)).padStart(2, "0");
    const units = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      minutes: document.getElementById("cd-minutes"),
      seconds: document.getElementById("cd-seconds")
    };
    let last = {};

    const setUnit = (key, value) => {
      if (last[key] === value || !units[key]) return;
      units[key].textContent = value;
      last[key] = value;
    };

    const tick = () => {
      if (Number.isNaN(target)) return;

      const now = Date.now();
      const diff = target - now;

      if (diff > 0) {
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff / 3600000) % 24);
        const minutes = Math.floor((diff / 60000) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setUnit("days", pad(days));
        setUnit("hours", pad(hours));
        setUnit("minutes", pad(minutes));
        setUnit("seconds", pad(seconds));

        if (label) label.textContent = "Countdown to showtime";
        if (status) status.textContent = "Dec 17 · 6:00 PM PHT";
        if (card) card.classList.remove("is-live");
        return;
      }

      setUnit("days", "00");
      setUnit("hours", "00");
      setUnit("minutes", "00");
      setUnit("seconds", "00");

      const isLive = now <= end;
      if (label) label.textContent = isLive ? "Showtime is here" : "That's a wrap";
      if (status) status.textContent = isLive ? "Live now · VTP Hall" : "65 years strong";
      if (card) card.classList.toggle("is-live", isLive);
    };

    tick();
    window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tick();
    });
  }

  /* ---------- Program ---------- */

  let activeFilter = "all";

  function getManilaNow() {
    try {
      const formatter = new Intl.DateTimeFormat("en-CA", {
        timeZone: TZ,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      });
      const parts = {};
      formatter.formatToParts(new Date()).forEach((part) => {
        if (part.type !== "literal") parts[part.type] = part.value;
      });
      return {
        date: `${parts.year}-${parts.month}-${parts.day}`,
        minutes: Number(parts.hour) * 60 + Number(parts.minute)
      };
    } catch (error) {
      const now = new Date();
      const pad = (value) => String(value).padStart(2, "0");
      return {
        date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
        minutes: now.getHours() * 60 + now.getMinutes()
      };
    }
  }

  function getLiveAct() {
    if (!eventDate) return null;
    const now = getManilaNow();
    if (now.date !== eventDate) return null;
    return (
      data.program.find(
        (act) =>
          act.start &&
          act.end &&
          now.minutes >= toMinutes(act.start) &&
          now.minutes < toMinutes(act.end)
      ) || null
    );
  }

  function buildActCard(act, isLive) {
    const card = make("article", "act-card card");
    if (isLive) {
      card.classList.add("is-now");
      card.setAttribute("aria-current", "step");
    }

    const timeCol = make("div", "act-time-col");
    timeCol.append(
      make("span", "act-num", act.actNumber),
      make("strong", "act-time", act.time),
      make("span", "act-duration", act.duration)
    );

    const main = make("div", "act-main");
    const topline = make("div", "act-topline");
    topline.append(make("span", "act-part", act.partLabel));
    if (isLive) topline.append(make("span", "now-badge", "On stage now"));
    main.append(topline, make("h3", "act-title", act.title), make("p", "act-desc", act.description));

    if (Array.isArray(act.setlist) && act.setlist.length > 0) {
      const ordered = act.setlistOrdered === true;
      const list = make(ordered ? "ol" : "ul", "act-setlist" + (ordered ? " is-ordered" : ""));
      list.setAttribute("aria-label", "Setlist");
      act.setlist.forEach((entry) => {
        list.append(make("li", null, entry));
      });
      main.append(list);
    }

    const hasPerformers = Array.isArray(act.performers)
      ? act.performers.length > 0
      : typeof act.performers === "string" && act.performers.trim().length > 0;

    if (hasPerformers) {
      const performers = make("p", "act-performers");
      performers.append(make("span", null, "Featuring"));
      const performerList = make("span", "act-performer-value");
      const groups = Array.isArray(act.performers) ? act.performers : [{ name: act.performers }];
      groups.forEach((person, index) => {
        if (index > 0) performerList.append(document.createTextNode(" & "));
        performerList.append(make("strong", null, person.name));
        if (person.role) performerList.append(make("em", "act-role", `, ${person.role}`));
      });
      performers.append(performerList);
      main.append(performers);
    }

    card.append(timeCol, main, make("span", "stage-pill", act.stage));
    return card;
  }

  function renderProgram(filter = activeFilter) {
    activeFilter = filter;

    const container = document.getElementById("program-list");
    if (!container) return;

    const items =
      filter === "all"
        ? data.program.slice()
        : data.program.filter((act) => act.part === filter);

    const liveAct = getLiveAct();
    const fragment = document.createDocumentFragment();
    let currentPart = null;

    items.forEach((act) => {
      if (act.part !== currentPart) {
        currentPart = act.part;
        const meta = (data.parts && data.parts[act.part]) || {
          label: act.partLabel,
          title: "",
          meta: ""
        };
        const group = make("div", "timeline-group");
        const label = meta.title ? `${meta.label} — ${meta.title}` : meta.label;
        group.append(make("span", "timeline-group-label", label));
        if (meta.meta) group.append(make("span", "timeline-group-meta", meta.meta));
        fragment.append(group);
      }

      fragment.append(buildActCard(act, liveAct ? act.id === liveAct.id : false));
    });

    container.replaceChildren(fragment);

    const status = document.getElementById("program-status");
    if (status) {
      const count = items.length;
      let message =
        filter === "all"
          ? `Showing all ${count} program moments.`
          : `Showing ${count} ${count === 1 ? "moment" : "moments"} in this act.`;
      if (liveAct && items.some((act) => act.id === liveAct.id)) {
        message = `On stage now: ${liveAct.title}. ${message}`;
      }
      status.textContent = message;
    }
  }

  function setupProgramTabs() {
    const buttons = $$(".tab-btn");
    if (!buttons.length) return;

    const counts = { all: data.program.length };
    data.program.forEach((act) => {
      counts[act.part] = (counts[act.part] || 0) + 1;
    });

    buttons.forEach((button) => {
      const count = button.querySelector(".chip-count");
      if (count) count.textContent = String(counts[button.dataset.filter] || 0);

      button.addEventListener("click", () => {
        buttons.forEach((other) => {
          const isActive = other === button;
          other.classList.toggle("active", isActive);
          other.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        renderProgram(button.dataset.filter || "all");
      });
    });

    const controls = $(".program-controls");
    if (controls) {
      controls.addEventListener("keydown", (keyEvent) => {
        const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
        if (!keys.includes(keyEvent.key)) return;
        keyEvent.preventDefault();

        const currentIndex = buttons.indexOf(document.activeElement);
        if (currentIndex === -1 && keyEvent.key !== "Home") return;

        let nextIndex = currentIndex;
        if (keyEvent.key === "ArrowRight") nextIndex = (currentIndex + 1) % buttons.length;
        if (keyEvent.key === "ArrowLeft") nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        if (keyEvent.key === "Home") nextIndex = 0;
        if (keyEvent.key === "End") nextIndex = buttons.length - 1;

        buttons[nextIndex].focus();
        buttons[nextIndex].click();
      });
    }
  }

  function watchLiveAct() {
    let lastLiveId = getLiveAct() ? getLiveAct().id : null;

    window.setInterval(() => {
      const live = getLiveAct();
      const liveId = live ? live.id : null;
      if (liveId !== lastLiveId) {
        lastLiveId = liveId;
        renderProgram(activeFilter);
      }
    }, 30000);
  }

  /* ---------- Milestones, history, highlights ---------- */

  function renderMilestones() {
    const grid = document.getElementById("milestones-grid");
    if (!grid || !Array.isArray(data.milestones)) return;
    const fragment = document.createDocumentFragment();

    data.milestones.forEach((milestone, index) => {
      const card = make("article", "milestone-card card");
      card.append(
        make("span", "milestone-era", milestone.era),
        make("h3", null, milestone.title),
        make("p", null, milestone.summary),
        make("span", "milestone-index", String(index + 1).padStart(2, "0"))
      );
      fragment.append(card);
    });

    grid.replaceChildren(fragment);
  }

  function renderHistory() {
    const grid = document.getElementById("history-grid");
    if (!grid || !Array.isArray(data.history)) return;
    const fragment = document.createDocumentFragment();

    data.history.forEach((chapter) => {
      const card = make("article", "history-card card");
      const head = make("div", "history-head");
      head.append(
        make("span", "history-era", chapter.era),
        make("h3", "history-title", chapter.title)
      );
      card.append(head);

      chapter.paragraphs.forEach((paragraph) => {
        card.append(make("p", "history-paragraph", paragraph));
      });

      fragment.append(card);
    });

    grid.replaceChildren(fragment);
  }

  function renderHighlights() {
    const grid = document.getElementById("highlights-grid");
    if (!grid || !Array.isArray(data.highlights)) return;
    const fragment = document.createDocumentFragment();

    data.highlights.forEach((highlight, index) => {
      const card = make("article", "highlight-card card");
      const top = make("div", "highlight-top");
      top.append(
        make("span", "highlight-badge", highlight.badge),
        make("span", "highlight-index", String(index + 1).padStart(2, "0"))
      );
      card.append(top, make("h3", null, highlight.title), make("p", null, highlight.description));
      fragment.append(card);
    });

    grid.replaceChildren(fragment);
  }

  /* ---------- FAQ ---------- */

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list || !Array.isArray(data.faqs)) return;
    const fragment = document.createDocumentFragment();

    data.faqs.forEach((item, index) => {
      const details = document.createElement("details");
      details.className = "faq-item";
      details.name = "adela-rocks-faq";
      if (index === 0) details.open = true;

      const summary = document.createElement("summary");
      summary.className = "faq-trigger";
      summary.append(make("span", null, item.question));
      const icon = make("span", "faq-icon", "+");
      icon.setAttribute("aria-hidden", "true");
      summary.append(icon);

      const panel = make("div", "faq-panel", item.answer);
      details.append(summary, panel);

      details.addEventListener("toggle", () => {
        if (!details.open) return;
        $$(".faq-item", list).forEach((other) => {
          if (other !== details && other.open) other.open = false;
        });
      });

      fragment.append(details);
    });

    list.replaceChildren(fragment);
  }

  /* ---------- Calendar ---------- */

  function icsDate(value) {
    const date = new Date(value);
    const pad = (part) => String(part).padStart(2, "0");
    return (
      `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
      `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
    );
  }

  const escapeICS = (value) =>
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");

  function buildICS() {
    const location = `${event.venueName}, ${event.venueAddress}`;
    const commonDescription =
      `${event.subtitle}. Dress code: ${event.dressCode}. Program hosts: ${event.hosts}.`;

    const events = [
      {
        uid: "adela-rocks-65-part1@astmmc",
        start: event.partOneStartISO,
        end: event.partOneEndISO,
        summary: `${event.title} · Part I: Performance Review`,
        description: `Part I — Performance review and year-end assessment. ${commonDescription}`
      },
      {
        uid: "adela-rocks-65-gala@astmmc",
        start: event.targetDateISO,
        end: event.endDateISO,
        summary: `${event.title}: ${event.tagline} — 65th Anniversary & 2026 Year-End Celebration`,
        description: `Part II — The anniversary gala. ${commonDescription}`
      }
    ].filter((entry) => entry.start && entry.end);

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ASTMMC//Adela Rocks 65//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      `X-WR-CALNAME:${escapeICS(`${event.title} · ${event.tagline}`)}`
    ];

    events.forEach((entry) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${entry.uid}`,
        `DTSTAMP:${icsDate(new Date())}`,
        `DTSTART:${icsDate(entry.start)}`,
        `DTEND:${icsDate(entry.end)}`,
        `SUMMARY:${escapeICS(entry.summary)}`,
        `DESCRIPTION:${escapeICS(entry.description)}`,
        `LOCATION:${escapeICS(location)}`,
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }

  function downloadCalendar() {
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = event.calendarFileName || "adela-rocks-65.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function setupCalendarDownload() {
    $$("[data-calendar-btn]").forEach((button) => {
      button.addEventListener("click", () => {
        downloadCalendar();
        if (window.AR && typeof window.AR.toast === "function") {
          window.AR.toast("Calendar saved — see you at the show!");
        }
      });
    });
  }

  /* ---------- Print ---------- */

  function setupPrintProgram() {
    const button = document.getElementById("print-program-btn");
    if (button) button.addEventListener("click", () => window.print());
  }

  /* ---------- Ambient sparkles ---------- */

  function initSparkles() {
    const canvas = document.getElementById("sparkle-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = null;
    let resizeTimer = null;

    const buildParticles = () => {
      const isSmall = width < 720;
      const count = isSmall ? 24 : 44;
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.9 + 0.5,
        velocityX: (Math.random() - 0.5) * 0.32,
        velocityY: -(Math.random() * 0.46 + 0.12),
        alpha: Math.random() * 0.6 + 0.2,
        isSilver: index % 4 === 0
      }));
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildParticles();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        if (particle.y < -10) {
          particle.y = height + 10;
          particle.x = Math.random() * width;
        }
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.isSilver
          ? `rgba(226, 232, 240, ${particle.alpha * 0.7})`
          : `rgba(242, 193, 78, ${particle.alpha})`;
        context.fill();
      });

      frameId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (frameId === null) draw();
    };

    const stop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    resize();
    start();

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
  }

  /* ---------- Boot ---------- */

  hydrateEventMeta();
  startCountdown();
  setupProgramTabs();
  renderProgram("all");
  renderMilestones();
  renderHistory();
  renderHighlights();
  renderFaqs();
  setupCalendarDownload();
  setupPrintProgram();
  initSparkles();
  watchLiveAct();
})();
