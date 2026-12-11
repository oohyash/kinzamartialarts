(function () {
  "use strict";
  const C = window.KINZA;
  if (!C) {
    console.error("KINZA config.js failed to load.");
    return;
  }

  const LS_KEY = "kinza-lang";
  const codes = C.languages.map((l) => l.code);
  let lang;
  try {
    lang = localStorage.getItem(LS_KEY);
  } catch (e) {}
  if (!codes.includes(lang)) lang = C.defaultLanguage || "en";

  const tl = (v, code) =>
    v == null
      ? ""
      : typeof v === "object" && !Array.isArray(v)
      ? v[code] || v.en || ""
      : String(v);
  const t = (v) => tl(v, lang);
  const get = (path) =>
    path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const waLink = (msg) =>
    `https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
  const openWA = (msg) => {
    const url = waLink(msg);
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  };

  function formatSlotTime(start, end) {
    const parse = (hhmm) => {
      const [h, m] = hhmm.split(":").map(Number);
      const ampm = h >= 12 ? "PM" : "AM";
      const h12 = h % 12 || 12;
      return { str: `${h12}:${String(m).padStart(2, "0")}`, ampm };
    };
    const s = parse(start);
    const e = parse(end);
    return s.ampm === e.ampm
      ? `${s.str} – ${e.str} ${e.ampm}`
      : `${s.str} ${s.ampm} – ${e.str} ${e.ampm}`;
  }

  const renderers = [];
  const registerRenderer = (fn) => renderers.push(fn);

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = get(el.dataset.i18n);
      if (val !== undefined) el.textContent = t(val);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const val = get(el.dataset.i18nPh);
      if (val !== undefined) el.placeholder = t(val);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = get(el.dataset.i18nAria);
      if (val !== undefined) el.setAttribute("aria-label", t(val));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const val = get(el.dataset.i18nTitle);
      if (val !== undefined) el.setAttribute("title", t(val));
    });

    const page = document.body.dataset.page;
    const meta = C.text.meta || {};
    if (page === "home") {
      document.title = t(meta.homeTitle);
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", t(meta.homeDesc));
    } else if (page === "gallery") {
      document.title = t(meta.galleryTitle);
    } else if (page === "admission") {
      document.title = t(meta.admissionTitle);
    } else if (page === "notFound") {
      document.title = t(meta.notFoundTitle);
    }
  }

  function updateLangButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  function setLang(code) {
    if (!codes.includes(code)) return;
    lang = code;
    try {
      localStorage.setItem(LS_KEY, code);
    } catch (e) {}
    document.documentElement.lang = code;
    applyI18n();
    renderers.forEach((fn) => fn());
    updateLangButtons();
  }

  function initLangSwitcher() {
    const box = document.getElementById("lang-switch");
    if (!box) return;
    box.innerHTML = C.languages
      .map(
        (l) =>
          `<button type="button" class="lang-btn" data-lang="${esc(l.code)}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`
      )
      .join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (btn) setLang(btn.dataset.lang);
    });
  }

  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Accessible Modal System
  let activeModal = null;
  let prevFocus = null;
  function openModal(el) {
    if (!el) return;
    prevFocus = document.activeElement;
    activeModal = el;
    el.hidden = false;
    document.body.style.overflow = "hidden";
    const focusable = el.querySelector("input, select, button:not(.modal-close), a");
    if (focusable) focusable.focus();
  }
  function closeModal(el) {
    const target = el || activeModal;
    if (!target) return;
    target.hidden = true;
    document.body.style.overflow = "";
    activeModal = null;
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
  }

  // Header scroll & Mobile drawer
  function initShell() {
    const header = document.getElementById("site-header");
    const sentinel = document.getElementById("top-sentinel");
    if (header && sentinel && "IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          header.classList.toggle("scrolled", !entries[0].isIntersecting);
        },
        { threshold: 0 }
      ).observe(sentinel);
    }

    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("menu-open");
    const closeBtn = document.getElementById("menu-close");
    if (drawer && openBtn && closeBtn) {
      const closeDrawer = () => {
        drawer.hidden = true;
        document.body.style.overflow = "";
      };
      openBtn.addEventListener("click", () => {
        drawer.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
      });
      closeBtn.addEventListener("click", closeDrawer);
      drawer.querySelectorAll("a, button[data-open-trial]").forEach((a) =>
        a.addEventListener("click", closeDrawer)
      );
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !drawer.hidden) closeDrawer();
      });
    }

    const fy = document.getElementById("footer-year");
    if (fy) fy.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // HOME PAGE RENDERERS & INTERACTIONS
  // =========================================================================
  function initHome() {
    let activeProg = 0;
    let activeBatchGroup = 0;
    let activeBelt = 0;
    let beltAutoTimer = null;
    let activeJourneyTab = "ach";
    let activeInfoTab = "faq";
    const openFaqIndices = new Set();
    let duoP = 0;
    let duoUserInteracted = false;
    let selectedPayAmt = "1000";
    let qrLoaded = false;

    const trialModal = document.getElementById("trial-modal");
    const payModal = document.getElementById("pay-modal");

    // Global modal triggers & close handlers
    document.querySelectorAll("[data-open-trial]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(trialModal));
    });
    const payBtn = document.getElementById("open-pay-btn");
    if (payBtn) {
      payBtn.addEventListener("click", () => {
        if (!qrLoaded) {
          const qrImg = document.getElementById("upi-qr-img");
          if (qrImg) qrImg.src = C.payment.qrImage;
          qrLoaded = true;
        }
        updateUpiLinks();
        openModal(payModal);
      });
    }
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.closest(".modal-backdrop")));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeModal(bd);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeModal) closeModal();
    });

    // Hero word stagger + static WA links
    function renderHero() {
      const h1 = document.getElementById("hero-title");
      if (h1) {
        const words = t(C.text.hero.title).split(/\s+/);
        h1.innerHTML = words
          .map(
            (w, i) =>
              `<span class="word" style="animation-delay:${i * 75}ms">${esc(w)}</span>`
          )
          .join(" ");
      }
      const chips = document.getElementById("hero-chips");
      if (chips) {
        chips.innerHTML = C.text.hero.chips
          .map((c) => `<span class="hero-chip">${esc(t(c))}</span>`)
          .join("");
      }
      const genUrl = waLink(C.whatsappMessages.general);
      ["hero-wa-btn", "about-wa-btn", "wa-fab", "mbar-wa"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.href = genUrl;
          el.target = "_blank";
          el.rel = "noopener";
        }
      });

      const telHref = `tel:+91${C.contact.phone}`;
      ["about-call-btn", "mbar-call"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = telHref;
      });

      const upiTxt = document.getElementById("upi-id-txt");
      if (upiTxt) upiTxt.textContent = C.payment.upiId;

      const syncImg = (el, path) => {
        if (el && path && el.getAttribute("src") !== path) el.setAttribute("src", path);
      };
      document.querySelectorAll(".brand img").forEach((img) => syncImg(img, C.images.logo));
      syncImg(document.querySelector(".coach-frame img"), C.images.coach);
      syncImg(document.querySelector('.duo-frames img:not(.duo-boy)'), C.images.duoGirl);
      syncImg(document.querySelector(".duo-frames img.duo-boy"), C.images.duoBoy);
      syncImg(document.querySelector(".insta-qr-box img"), C.images.instaQr);

      const heroSource = document.querySelector(".hero-media source");
      if (heroSource && C.images.heroMobile && heroSource.getAttribute("srcset") !== C.images.heroMobile) {
        heroSource.setAttribute("srcset", C.images.heroMobile);
      }
      const heroImg = document.querySelector(".hero-media img");
      if (heroImg && C.images.heroDesktop) {
        syncImg(heroImg, C.images.heroDesktop);
        const wantSrcset = `${C.images.heroDesktopSmall} 1000w, ${C.images.heroDesktop} 1600w`;
        if (heroImg.getAttribute("srcset") !== wantSrcset) {
          heroImg.setAttribute("srcset", wantSrcset);
        }
      }
    }

    function renderMarquee() {
      const track = document.getElementById("marquee-track");
      if (!track) return;
      const items = C.text.marquee
        .map((m) => `<span>${esc(t(m))}</span><span class="marquee-dot">•</span>`)
        .join("");
      track.innerHTML = `<div class="marquee-group">${items}</div><div class="marquee-group">${items}</div>`;
    }

    // 3. Programs Tabs
    function renderPrograms() {
      const tabsEl = document.getElementById("prog-tabs");
      const panelEl = document.getElementById("prog-panel");
      if (!tabsEl || !panelEl) return;

      tabsEl.innerHTML = C.programs
        .map(
          (p, i) =>
            `<button type="button" class="tab-btn" role="tab" aria-selected="${i === activeProg}" data-pidx="${i}">${esc(t(p.name))}</button>`
        )
        .join("");

      const prog = C.programs[activeProg] || C.programs[0];
      const msg = C.whatsappMessages.program.replace("{program}", prog.name.en);
      panelEl.innerHTML = `
        <div class="prog-panel">
          <div class="prog-img-wrap">
            <img src="${esc(prog.image)}" width="800" height="1067" loading="lazy" decoding="async" alt="${esc(t(prog.name))}">
          </div>
          <div>
            <span class="prog-badge">${esc(t(C.text.classes.forLabel))} ${esc(t(prog.forWho))}</span>
            <h3 class="display prog-name">${esc(t(prog.name))}</h3>
            <p class="prog-desc">${esc(t(prog.short))}</p>
            <div class="prog-actions">
              <a href="${esc(waLink(msg))}" target="_blank" rel="noopener" class="btn btn-wa">
                <svg class="ico"><use href="#i-wa"/></svg>
                <span>${esc(t(C.text.classes.btnWa))}</span>
              </a>
              <button type="button" class="btn btn-primary" id="prog-trial-btn">${esc(t(C.text.classes.btnTrial))}</button>
            </div>
          </div>
        </div>`;
      const tb = document.getElementById("prog-trial-btn");
      if (tb) {
        tb.addEventListener("click", () => {
          const sel = document.getElementById("tr-prog");
          if (sel) sel.value = prog.id;
          openModal(trialModal);
        });
      }
    }

    const progTabs = document.getElementById("prog-tabs");
    if (progTabs) {
      progTabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-pidx]");
        if (b) {
          activeProg = Number(b.dataset.pidx);
          renderPrograms();
        }
      });
      progTabs.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          activeProg =
            (activeProg + (e.key === "ArrowRight" ? 1 : -1) + C.programs.length) %
            C.programs.length;
          renderPrograms();
          progTabs.querySelector(`[data-pidx="${activeProg}"]`)?.focus();
        }
      });
    }

    // 4. Duo Circular Slider
    const duoEl = document.getElementById("duo-widget");
    const duoRing = document.getElementById("duo-ring");
    const duoKnob = document.getElementById("duo-knob");
    const duoArc = document.getElementById("duo-arc");
    const duoRange = document.getElementById("duo-range");
    const duoBadge = document.getElementById("duo-badge");
    const duoLabels = document.getElementById("duo-labels");
    const CIRC = 2 * Math.PI * 92; // 578.05

    function updateDuoBadge() {
      if (!duoBadge) return;
      duoBadge.textContent =
        duoP >= 0.5 ? t(C.text.duo.boyLabel) : t(C.text.duo.girlLabel);
    }

    function setDuoP(val, fromUser = false) {
      if (fromUser) duoUserInteracted = true;
      duoP = Math.max(0, Math.min(1, val));
      if (duoEl) duoEl.style.setProperty("--p", duoP.toFixed(4));
      if (duoLabels) duoLabels.style.setProperty("--p", duoP.toFixed(4));
      if (duoArc) {
        duoArc.setAttribute(
          "stroke-dasharray",
          `${(duoP * CIRC).toFixed(2)} ${CIRC.toFixed(2)}`
        );
      }
      if (duoRange) {
        duoRange.value = String(Math.round(duoP * 100));
        duoRange.style.setProperty("--p", duoP.toFixed(4));
      }
      if (duoKnob) duoKnob.setAttribute("aria-valuenow", String(Math.round(duoP * 100)));
      updateDuoBadge();
    }

    if (duoEl && duoRing && duoKnob) {
      let dragging = false;
      const pointerToP = (ev) => {
        const r = duoEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = ev.clientX - cx;
        const dy = ev.clientY - cy;
        const angle = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
        return angle / 360;
      };
      const onRingDown = (ev) => {
        dragging = true;
        duoUserInteracted = true;
        ev.currentTarget.setPointerCapture(ev.pointerId);
        setDuoP(pointerToP(ev), true);
      };
      const onKnobDown = (ev) => {
        dragging = true;
        duoUserInteracted = true;
        ev.currentTarget.setPointerCapture(ev.pointerId);
      };
      const onMove = (ev) => {
        if (!dragging) return;
        const np = pointerToP(ev);
        if (duoP > 0.75 && np < 0.25) setDuoP(1, true);
        else if (duoP < 0.25 && np > 0.75) setDuoP(0, true);
        else setDuoP(np, true);
      };
      const onUp = () => {
        dragging = false;
      };
      duoRing.addEventListener("pointerdown", onRingDown);
      duoKnob.addEventListener("pointerdown", onKnobDown);
      [duoRing, duoKnob].forEach((el) => {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);
      });
      duoKnob.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          setDuoP(duoP + 0.05, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          setDuoP(duoP - 0.05, true);
        }
      });
      if (duoRange) {
        duoRange.addEventListener("input", () => {
          setDuoP(Number(duoRange.value) / 100, true);
        });
      }

      // Auto-demo once when scrolled into view
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced && "IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            if (!entries[0].isIntersecting) return;
            obs.disconnect();
            if (duoUserInteracted) return;
            const start = performance.now();
            const dur = 3000;
            const step = (now) => {
              if (duoUserInteracted) return;
              const u = Math.min(1, (now - start) / dur);
              const val = u < 0.5 ? u * 2 : (1 - u) * 2;
              setDuoP(0.5 - 0.5 * Math.cos(Math.PI * val), false);
              if (u < 1) requestAnimationFrame(step);
              else setDuoP(0, false);
            };
            requestAnimationFrame(step);
          },
          { threshold: 0.35 }
        );
        obs.observe(duoEl);
      }
    }

    // 5. About Coach
    function renderAbout() {
      const pts = document.getElementById("coach-points");
      if (pts) {
        pts.innerHTML = C.text.about.highlights
          .map(
            (h) =>
              `<div class="coach-point"><svg class="ico"><use href="#i-check"/></svg><span>${esc(t(h))}</span></div>`
          )
          .join("");
      }
      const qBox = document.getElementById("about-quote");
      if (qBox && C.quotes[0]) {
        qBox.innerHTML = `<blockquote>“${esc(t(C.quotes[0].text))}”</blockquote><cite>— ${esc(t(C.quotes[0].author))}</cite>`;
      }
    }

    // 6. Batches + Live IST Status
    function getIstNow() {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return {
        day: dayMap[map.weekday],
        mins: Number(map.hour) * 60 + Number(map.minute)
      };
    }
    const toMins = (hhmm) => {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    };

    function renderBatches() {
      const tabsEl = document.getElementById("batch-tabs");
      const gridEl = document.getElementById("batch-grid");
      if (!tabsEl || !gridEl) return;

      tabsEl.innerHTML = C.batches.groups
        .map(
          (g, i) =>
            `<button type="button" class="tab-btn" role="tab" aria-selected="${i === activeBatchGroup}" data-bidx="${i}">${esc(t(g.name))}</button>`
        )
        .join("");

      const grp = C.batches.groups[activeBatchGroup] || C.batches.groups[0];
      const now = getIstNow();
      const isClassDay = C.batches.days.includes(now.day);

      gridEl.innerHTML = grp.slots
        .map((slot) => {
          const sMin = toMins(slot.start);
          const eMin = toMins(slot.end);
          let badge = "";
          if (isClassDay && now.mins >= sMin && now.mins < eMin) {
            badge = `<span class="batch-status live">${esc(t(C.text.batches.liveNow))}</span>`;
          } else if (isClassDay && now.mins < sMin) {
            badge = `<span class="batch-status today">${esc(t(C.text.batches.today))}</span>`;
          }
          const periodIco = slot.period === "morning" ? "#i-sun" : "#i-moon";
          const periodLbl =
            slot.period === "morning"
              ? t(C.text.batches.morning)
              : t(C.text.batches.evening);
          const timeStr = formatSlotTime(slot.start, slot.end);
          const waMsg = `Hi Kinza Martial Arts! I want to join ${grp.name.en} — ${slot.name.en} (${timeStr}).`;

          return `
            <article class="batch-card">
              <div class="batch-top">
                <span class="batch-period"><svg class="ico"><use href="${periodIco}"/></svg>${esc(periodLbl)} • ${esc(t(slot.name))}</span>
                ${badge}
              </div>
              <div class="display batch-time">${esc(timeStr)}</div>
              <div class="batch-days">${esc(t(C.batches.daysLabel))}</div>
              <a href="${esc(waLink(waMsg))}" target="_blank" rel="noopener" class="btn btn-wa btn-sm" style="margin-top:auto">
                <svg class="ico"><use href="#i-wa"/></svg>
                <span>${esc(t(C.text.batches.joinBtn))}</span>
              </a>
            </article>`;
        })
        .join("");
    }

    const batchTabs = document.getElementById("batch-tabs");
    if (batchTabs) {
      batchTabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-bidx]");
        if (b) {
          activeBatchGroup = Number(b.dataset.bidx);
          renderBatches();
        }
      });
    }
    setInterval(renderBatches, 60000);

    // 7. Fees
    function renderFees() {
      const grid = document.getElementById("fee-grid");
      if (!grid) return;
      grid.innerHTML = C.fees.plans
        .map((p) => {
          const msg = C.whatsappMessages.fee.replace("{plan}", p.name.en);
          return `
            <article class="fee-card ${p.featured ? "featured" : ""}">
              ${p.featured ? `<span class="fee-tag">${esc(t(C.text.fees.popular))}</span>` : ""}
              <h3 style="margin:0;font-size:1.35rem">${esc(t(p.name))}</h3>
              <div class="fee-price">
                <span class="fee-amount">₹${p.amount.toLocaleString("en-IN")}</span>
                <span class="fee-per">${esc(t(p.per))}</span>
              </div>
              <ul class="fee-list">
                ${p.points
                  .map(
                    (pt) =>
                      `<li><svg class="ico"><use href="#i-check"/></svg><span>${esc(t(pt))}</span></li>`
                  )
                  .join("")}
              </ul>
              <a href="${esc(waLink(msg))}" target="_blank" rel="noopener" class="btn btn-wa">
                <svg class="ico"><use href="#i-wa"/></svg>
                <span>${esc(t(C.text.fees.enquireBtn))}</span>
              </a>
            </article>`;
        })
        .join("");
    }

    // 9. Belt Grading
    function renderBelts() {
      const row = document.getElementById("belt-row");
      const card = document.getElementById("belt-card");
      if (!row || !card) return;

      row.innerHTML = C.belts
        .map((b, i) => {
          const stroke = b.color.toLowerCase() === "#f4f4f5" ? "#71717a" : "#27272a";
          return `
            <button type="button" class="belt-item ${i === activeBelt ? "active" : ""}" data-belt="${i}" style="transition-delay:${i * 75}ms">
              <svg class="belt-svg" viewBox="0 0 64 36" aria-hidden="true">
                <rect x="4" y="9" width="56" height="10" rx="4" fill="${esc(b.color)}" stroke="${stroke}" stroke-width="1.5"/>
                ${b.isBlack ? `<rect x="46" y="9.5" width="7" height="9" fill="#e10600"/>` : ""}
                <path d="M28 19 20 33h7l5-11 5 11h7l-8-14Z" fill="${esc(b.color)}" stroke="${stroke}" stroke-width="1.2"/>
                <rect x="26" y="8" width="12" height="12" rx="3" fill="${esc(b.color)}" stroke="${stroke}" stroke-width="1.5"/>
              </svg>
              <span>${esc(t(b.name))}</span>
            </button>`;
        })
        .join("");

      const cur = C.belts[activeBelt] || C.belts[0];
      card.innerHTML = `
        <div>
          <span class="belt-pill">${esc(t(C.text.belts.timeLabel))} ${esc(t(cur.time))}</span>
          <h3 class="display" style="font-size:1.75rem;margin-bottom:6px">${esc(t(cur.name))}</h3>
          <p style="margin:0;color:#e4e4e7"><strong>${esc(t(C.text.belts.learnLabel))}</strong> ${esc(t(cur.learn))}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="belt-trial-btn">${esc(t(C.text.hero.ctaTrial))}</button>
      `;
      const bt = document.getElementById("belt-trial-btn");
      if (bt) bt.addEventListener("click", () => openModal(trialModal));
    }

    const beltRow = document.getElementById("belt-row");
    const beltWrap = document.getElementById("belt-track-wrap");
    if (beltRow) {
      beltRow.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-belt]");
        if (btn) {
          clearInterval(beltAutoTimer);
          beltAutoTimer = null;
          activeBelt = Number(btn.dataset.belt);
          renderBelts();
        }
      });
    }
    if (beltWrap && "IntersectionObserver" in window) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const bObs = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          beltWrap.classList.add("in");
          bObs.disconnect();
          if (!reduced && !beltAutoTimer) {
            beltAutoTimer = setInterval(() => {
              activeBelt = (activeBelt + 1) % C.belts.length;
              renderBelts();
            }, 2500);
          }
        },
        { threshold: 0.25 }
      );
      bObs.observe(beltWrap);
    } else if (beltWrap) {
      beltWrap.classList.add("in");
    }

    // 10. Our Journey (Achievements, Tournaments, Progress Report)
    let statsAnimated = false;
    function animateStats() {
      if (statsAnimated) return;
      statsAnimated = true;
      document.querySelectorAll("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 900;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          el.textContent = `${Math.round(p * target)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }

    function renderJourney() {
      const tabsEl = document.getElementById("journey-tabs");
      const panelEl = document.getElementById("journey-panel");
      if (!tabsEl || !panelEl) return;

      tabsEl.querySelectorAll("[data-jtab]").forEach((b) => {
        b.setAttribute("aria-selected", String(b.dataset.jtab === activeJourneyTab));
      });

      if (activeJourneyTab === "ach") {
        panelEl.innerHTML = `
          <div class="stats-grid">
            ${C.achievements.stats
              .map(
                (s) => `
              <div class="stat-box">
                <div class="stat-num" data-count="${s.value}" data-suffix="${esc(s.suffix)}">${statsAnimated ? s.value + esc(s.suffix) : "0" + esc(s.suffix)}</div>
                <div class="stat-lbl">${esc(t(s.label))}</div>
              </div>`
              )
              .join("")}
          </div>
          <div class="cards-3">
            ${C.achievements.cards
              .map(
                (c) => `
              <article class="media-card">
                <img src="${esc(c.image)}" width="800" height="600" loading="lazy" decoding="async" alt="${esc(t(c.title))}">
                <div class="media-card-body">
                  <h3>${esc(t(c.title))}</h3>
                  <p>${esc(t(c.text))}</p>
                </div>
              </article>`
              )
              .join("")}
          </div>`;
        if ("IntersectionObserver" in window && !statsAnimated) {
          const sObs = new IntersectionObserver(
            (entries) => {
              if (entries[0].isIntersecting) {
                animateStats();
                sObs.disconnect();
              }
            },
            { threshold: 0.2 }
          );
          sObs.observe(panelEl);
        } else {
          animateStats();
        }
      } else if (activeJourneyTab === "tour") {
        const items = C.gallery.items
          .filter((it) => !it.hidden && it.cats && it.cats.includes("tournament"))
          .slice(0, 3);
        panelEl.innerHTML = `
          <div class="cards-3">
            ${items
              .map((it) => {
                const imgSrc = it.type === "video" ? it.poster : it.thumb || it.src;
                return `
                  <a href="gallery.html?cat=tournament" target="_blank" rel="noopener" class="media-card">
                    <img src="${esc(encodeURI(imgSrc))}" width="600" height="450" loading="lazy" decoding="async" alt="${esc(t(it.title))}">
                    <div class="media-card-body">
                      <h3>${esc(t(it.title))}</h3>
                      <p>${it.type === "video" ? esc(t(C.text.galleryPage.videoTag)) : "Photo"}</p>
                    </div>
                  </a>`;
              })
              .join("")}
          </div>
          <div style="margin-top:20px;text-align:center">
            <a href="gallery.html?cat=tournament" target="_blank" rel="noopener" class="btn btn-primary">${esc(t(C.text.journey.seeAllTournaments))}</a>
          </div>`;
      } else {
        const pr = C.progressReport;
        panelEl.innerHTML = `
          <p class="sec-sub" style="margin:0 0 18px">${esc(t(C.text.journey.reportSub))}</p>
          <div class="report-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
                <div>
                  <strong style="font-size:1.1rem">${esc(t(pr.studentLabel))}</strong>
                  <div style="color:var(--muted);font-size:0.85rem">${esc(t(pr.belt))}</div>
                </div>
                <span class="att-badge">${esc(t(C.text.journey.attendanceLabel))}: ${pr.attendance}%</span>
              </div>
              ${pr.skills
                .map(
                  (sk) => `
                <div class="skill-row">
                  <div class="skill-head"><span>${esc(t(sk.label))}</span><span>${sk.value}%</span></div>
                  <div class="skill-bar"><div class="skill-fill" style="width:${sk.value}%"></div></div>
                </div>`
                )
                .join("")}
            </div>
            <div class="report-side">
              <div>
                <small style="color:var(--red2);font-weight:800;text-transform:uppercase">${esc(t(C.text.journey.coachNoteLabel))}</small>
                <p style="margin:8px 0 0;font-size:1rem;color:#fff">“${esc(t(pr.coachNote))}”</p>
              </div>
              <a href="${esc(waLink(C.whatsappMessages.report))}" target="_blank" rel="noopener" class="btn btn-wa">
                <svg class="ico"><use href="#i-wa"/></svg>
                <span>${esc(t(C.text.journey.reportBtn))}</span>
              </a>
            </div>
          </div>`;
      }
    }

    const journeyTabs = document.getElementById("journey-tabs");
    if (journeyTabs) {
      journeyTabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-jtab]");
        if (b) {
          activeJourneyTab = b.dataset.jtab;
          renderJourney();
        }
      });
    }

    // 11. Home Gallery Teaser
    function renderHomeGallery() {
      const el = document.getElementById("home-gallery-collage");
      if (!el) return;
      el.innerHTML = C.homeGallery
        .map(
          (src, idx) =>
            `<a href="gallery.html" target="_blank" rel="noopener"><img src="${esc(encodeURI(src))}" width="600" height="750" loading="lazy" decoding="async" alt="Kinza Martial Arts photo ${idx + 1}"></a>`
        )
        .join("");
    }

    // 12. Testimonials & Quote Banner
    function renderReviews() {
      const track = document.getElementById("review-track");
      if (track) {
        track.innerHTML = C.testimonials
          .map(
            (r) => `
          <article class="review-card">
            <div>
              <div class="stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
              <p class="review-text" style="margin-top:10px">“${esc(t(r.text))}”</p>
            </div>
            <div class="review-author">
              <strong>${esc(t(r.name))}</strong>
              <span>${esc(t(r.role))}</span>
            </div>
          </article>`
          )
          .join("");
      }
      const gUrl =
        C.contact.googleReviewUrl ||
        "https://www.google.com/search?q=Kinza+Martial+Arts";
      ["google-review-btn", "google-review-btn-2"].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.href = gUrl;
      });
    }

    const revTrack = document.getElementById("review-track");
    document.getElementById("rev-prev")?.addEventListener("click", () => {
      revTrack?.scrollBy({ left: -340, behavior: "smooth" });
    });
    document.getElementById("rev-next")?.addEventListener("click", () => {
      revTrack?.scrollBy({ left: 340, behavior: "smooth" });
    });

    function renderQuoteBanner() {
      const qb = document.getElementById("quote-banner");
      if (qb && C.quotes[1]) {
        qb.innerHTML = `<div class="container"><blockquote>“${esc(t(C.quotes[1].text))}”</blockquote><cite>— ${esc(t(C.quotes[1].author))}</cite></div>`;
      }
    }

    // 14. FAQ + Rules Accordion
    function renderInfo() {
      const tabsEl = document.getElementById("info-tabs");
      const panelEl = document.getElementById("info-panel");
      if (!tabsEl || !panelEl) return;

      tabsEl.querySelectorAll("[data-itab]").forEach((b) => {
        b.setAttribute("aria-selected", String(b.dataset.itab === activeInfoTab));
      });

      if (activeInfoTab === "faq") {
        panelEl.innerHTML = `<div class="acc-list">${C.faq
          .map(
            (item, idx) => `
          <details class="acc-item" data-fidx="${idx}" ${openFaqIndices.has(idx) ? "open" : ""}>
            <summary><span>${esc(t(item.q))}</span><svg class="ico chev"><use href="#i-chev"/></svg></summary>
            <div class="acc-body">${esc(t(item.a))}</div>
          </details>`
          )
          .join("")}</div>`;
        panelEl.querySelectorAll("details[data-fidx]").forEach((det) => {
          det.addEventListener("toggle", () => {
            const idx = Number(det.dataset.fidx);
            if (det.open) openFaqIndices.add(idx);
            else openFaqIndices.delete(idx);
          });
        });
      } else {
        panelEl.innerHTML = `
          <div class="rules-box">
            <ul class="rules-list">
              ${C.rules.map((r) => `<li>${esc(t(r))}</li>`).join("")}
            </ul>
          </div>`;
      }
    }

    document.getElementById("info-tabs")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-itab]");
      if (b) {
        activeInfoTab = b.dataset.itab;
        renderInfo();
      }
    });

    // 15 & 16. Instagram & Contact
    function renderContact() {
      const ih = document.getElementById("insta-handle-txt");
      if (ih) ih.textContent = C.contact.instagramHandle;
      const ib = document.getElementById("insta-follow-btn");
      if (ib) ib.href = C.contact.instagramUrl;

      const cc = document.getElementById("contact-cards");
      if (cc) {
        cc.innerHTML = `
          <a href="tel:+91${esc(C.contact.phone)}" class="c-card">
            <div class="c-ico"><svg class="ico"><use href="#i-phone"/></svg></div>
            <div><small>${esc(t(C.text.contactSec.callLabel))}</small><strong>+91 ${esc(C.contact.phone)}</strong></div>
          </a>
          <a href="${esc(waLink(C.whatsappMessages.general))}" target="_blank" rel="noopener" class="c-card">
            <div class="c-ico" style="background:rgba(37,211,102,0.16);color:var(--wa)"><svg class="ico"><use href="#i-wa"/></svg></div>
            <div><small>${esc(t(C.text.contactSec.waLabel))}</small><strong>+91 ${esc(C.contact.phone)}</strong></div>
          </a>
          <a href="mailto:${esc(C.contact.email)}" class="c-card">
            <div class="c-ico"><svg class="ico"><use href="#i-mail"/></svg></div>
            <div><small>${esc(t(C.text.contactSec.emailLabel))}</small><strong>${esc(C.contact.email)}</strong></div>
          </a>
          <div class="c-card">
            <div class="c-ico"><svg class="ico"><use href="#i-pin"/></svg></div>
            <div><small>${esc(t(C.text.contactSec.addressLabel))}</small><strong>${esc(t(C.contact.address))}</strong></div>
          </div>`;
      }

      const mb = document.getElementById("map-box");
      if (mb) {
        if (C.contact.mapEmbedUrl) {
          mb.innerHTML = `
            <iframe src="${esc(C.contact.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Kinza Martial Arts Map"></iframe>
            ${C.contact.mapDirectionsUrl ? `<a href="${esc(C.contact.mapDirectionsUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="margin:12px">${esc(t(C.text.contactSec.directionsBtn))}</a>` : ""}`;
        } else {
          mb.innerHTML = `
            <svg class="ico" style="width:40px;height:40px;color:var(--red2)"><use href="#i-pin"/></svg>
            <strong style="font-size:1.1rem">${esc(t(C.text.contactSec.mapSoonTitle))}</strong>
            <p style="margin:0;color:var(--muted);max-width:340px;font-size:0.9rem">${esc(t(C.text.contactSec.mapSoonText))}</p>
            ${C.contact.mapDirectionsUrl ? `<a href="${esc(C.contact.mapDirectionsUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${esc(t(C.text.contactSec.directionsBtn))}</a>` : ""}`;
        }
      }

      const fc = document.getElementById("footer-contact-links");
      if (fc) {
        fc.innerHTML = `
          <a href="tel:+91${esc(C.contact.phone)}">+91 ${esc(C.contact.phone)}</a>
          <a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a>
          <a href="${esc(C.contact.instagramUrl)}" target="_blank" rel="noopener">Instagram (${esc(C.contact.instagramHandle)})</a>
          <span>${esc(t(C.contact.address))}</span>`;
      }
    }

    // Trial modal selects & submit
    function renderTrialSelects() {
      const pSel = document.getElementById("tr-prog");
      const bSel = document.getElementById("tr-batch");
      if (pSel) {
        const prev = pSel.value;
        pSel.innerHTML = C.programs
          .map((p) => `<option value="${esc(p.id)}">${esc(t(p.name))}</option>`)
          .join("");
        if (prev) pSel.value = prev;
      }
      if (bSel) {
        const prev = bSel.value;
        const opts = [];
        C.batches.groups.forEach((g) => {
          g.slots.forEach((s) => {
            const val = `${g.name.en} - ${s.name.en} (${formatSlotTime(s.start, s.end)})`;
            const lbl = `${t(g.name)} – ${t(s.name)} (${formatSlotTime(s.start, s.end)})`;
            opts.push(`<option value="${esc(val)}">${esc(lbl)}</option>`);
          });
        });
        bSel.innerHTML = opts.join("");
        if (prev) bSel.value = prev;
      }
    }

    const trialForm = document.getElementById("trial-form");
    if (trialForm) {
      trialForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("tr-name").value.trim();
        const age = Number(document.getElementById("tr-age").value);
        const phone = document.getElementById("tr-phone").value.trim();
        const progId = document.getElementById("tr-prog").value;
        const batch = document.getElementById("tr-batch").value;

        document.getElementById("err-tr-name").textContent = name ? "" : t(C.text.errors.required);
        document.getElementById("err-tr-age").textContent =
          age >= 4 && age <= 80 ? "" : t(C.text.errors.age);
        document.getElementById("err-tr-phone").textContent = /^[6-9]\d{9}$/.test(phone)
          ? ""
          : t(C.text.errors.phone);

        if (!name || !(age >= 4 && age <= 80) || !/^[6-9]\d{9}$/.test(phone)) return;

        const progObj = C.programs.find((p) => p.id === progId);
        const msg = [
          "*KINZA MARTIAL ARTS — 2-DAY FREE TRIAL*",
          `👤 Name: ${name}`,
          `🎂 Age: ${age}`,
          `📱 Phone: ${phone}`,
          `🥋 Program: ${progObj ? progObj.name.en : progId}`,
          `🕒 Batch: ${batch}`
        ].join("\n");
        closeModal(trialModal);
        openWA(msg);
      });
    }

    // Pay UPI Modal
    function updateUpiLinks() {
      const appBtn = document.getElementById("upi-app-btn");
      const deskNote = document.getElementById("upi-desktop-note");
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const amtPart = selectedPayAmt ? `&am=${encodeURIComponent(selectedPayAmt)}` : "";
      const upiUrl = `upi://pay?pa=${encodeURIComponent(C.payment.upiId)}&pn=${encodeURIComponent(C.payment.payeeName)}&cu=INR&tn=${encodeURIComponent("Kinza Fees")}${amtPart}`;

      if (appBtn) {
        appBtn.href = upiUrl;
        appBtn.hidden = !isMobile;
      }
      if (deskNote) deskNote.hidden = isMobile;
    }

    document.getElementById("pay-plans")?.addEventListener("click", (e) => {
      const b = e.target.closest(".pay-plan-btn");
      if (!b) return;
      selectedPayAmt = b.dataset.amt || "";
      document.querySelectorAll(".pay-plan-btn").forEach((x) => {
        x.classList.toggle("active", x === b);
      });
      updateUpiLinks();
    });

    document.getElementById("copy-upi-btn")?.addEventListener("click", () => {
      const id = C.payment.upiId;
      const done = () => showToast(t(C.text.payModal.copied));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(id).then(done).catch(() => fallbackCopy(id, done));
      } else {
        fallbackCopy(id, done);
      }
    });
    function fallbackCopy(txt, cb) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      cb();
    }

    // Reveal-on-scroll observer
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const rObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              rObs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => rObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    registerRenderer(() => {
      renderHero();
      renderMarquee();
      renderPrograms();
      updateDuoBadge();
      renderAbout();
      renderBatches();
      renderFees();
      renderBelts();
      renderJourney();
      renderHomeGallery();
      renderReviews();
      renderQuoteBanner();
      renderInfo();
      renderContact();
      renderTrialSelects();
    });
  }

  window.KINZA_APP = {
    getLang: () => lang,
    setLang,
    t,
    tl,
    esc,
    waLink,
    openWA,
    registerRenderer,
    showToast,
    formatSlotTime
  };

  initLangSwitcher();
  initShell();
  if (document.body.dataset.page === "home") initHome();
  setLang(lang);
})();
