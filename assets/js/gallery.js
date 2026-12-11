(function () {
  "use strict";
  const C = window.KINZA;
  const A = window.KINZA_APP;
  if (!C || !A) return;

  const items = C.gallery.items.filter((it) => !it.hidden);
  const params = new URLSearchParams(location.search);
  let activeCat = params.get("cat") || (location.hash === "#videos" ? "videos" : "all");
  if (!C.gallery.categories.some((c) => c.id === activeCat)) activeCat = "all";

  let filtered = [];
  let lbIndex = -1;

  function matchesCat(it, catId) {
    if (catId === "all") return true;
    if (catId === "photos") return it.type === "image";
    if (catId === "videos") return it.type === "video";
    return Array.isArray(it.cats) && it.cats.includes(catId);
  }

  function renderGallery() {
    const filterEl = document.getElementById("gal-filters");
    const gridEl = document.getElementById("gal-grid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = C.gallery.categories
      .map((cat) => {
        const count = items.filter((it) => matchesCat(it, cat.id)).length;
        return `
          <button type="button" class="filter-chip ${cat.id === activeCat ? "active" : ""}" role="tab" aria-selected="${cat.id === activeCat}" data-cat="${A.esc(cat.id)}">
            <span>${A.esc(A.t(cat.label))}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    filtered = items.filter((it) => matchesCat(it, activeCat));
    if (!filtered.length) {
      gridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px 0">${A.esc(A.t(C.text.galleryPage.empty))}</p>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((it, idx) => {
        const title = A.t(it.title);
        const imgPath = it.type === "video" ? it.poster : it.thumb || it.src;
        const thumbHtml = imgPath
          ? `<img src="${A.esc(encodeURI(imgPath))}" width="600" height="750" loading="lazy" decoding="async" alt="${A.esc(title)}">`
          : `<div class="gal-fallback"></div>`;

        return `
          <button type="button" class="gal-tile" data-gidx="${idx}" aria-label="${A.esc(title)}">
            ${thumbHtml}
            ${it.type === "video" ? `<span class="gal-tag">${A.esc(A.t(C.text.galleryPage.videoTag))}</span><span class="gal-play"><svg class="ico"><use href="#i-play"/></svg></span>` : ""}
            <span class="gal-cap">${A.esc(title)}</span>
          </button>`;
      })
      .join("");

    if (lbIndex >= 0 && lbIndex < filtered.length) {
      document.getElementById("lb-caption").textContent = A.t(filtered[lbIndex].title);
    }
  }

  document.getElementById("gal-filters")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderGallery();
  });

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lb-media");
  const lbCounter = document.getElementById("lb-counter");
  const lbCaption = document.getElementById("lb-caption");
  const lbStage = document.getElementById("lb-stage");

  function clearVideo() {
    const v = lbMedia?.querySelector("video");
    if (v) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    if (lbMedia) lbMedia.innerHTML = "";
  }

  function showSlide(idx) {
    if (!filtered.length || !lb) return;
    lbIndex = (idx + filtered.length) % filtered.length;
    const it = filtered[lbIndex];
    clearVideo();

    if (it.type === "video") {
      const posterAttr = it.poster ? `poster="${A.esc(encodeURI(it.poster))}"` : "";
      lbMedia.innerHTML = `<video controls playsinline autoplay preload="metadata" ${posterAttr} src="${A.esc(encodeURI(it.src))}"></video>`;
    } else {
      lbMedia.innerHTML = `<img src="${A.esc(encodeURI(it.src))}" alt="${A.esc(A.t(it.title))}">`;
    }
    lbCounter.textContent = `${lbIndex + 1} / ${filtered.length}`;
    lbCaption.textContent = A.t(it.title);
  }

  function openLightbox(idx) {
    if (!lb) return;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    showSlide(idx);
    document.getElementById("lb-close")?.focus();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    clearVideo();
    lb.hidden = true;
    document.body.style.overflow = "";
    lbIndex = -1;
  }

  document.getElementById("gal-grid")?.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-gidx]");
    if (tile) openLightbox(Number(tile.dataset.gidx));
  });
  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => showSlide(lbIndex - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => showSlide(lbIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showSlide(lbIndex - 1);
    else if (e.key === "ArrowRight") showSlide(lbIndex + 1);
  });

  if (lbStage) {
    let startX = 0;
    lbStage.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    lbStage.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (dx > 50) showSlide(lbIndex - 1);
      else if (dx < -50) showSlide(lbIndex + 1);
    });
  }

  A.registerRenderer(renderGallery);
  renderGallery();
})();
