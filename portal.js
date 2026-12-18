(function () {
  const cfg = window.PORTAL_CONFIG;
  if (cfg && cfg.firebase && cfg.firebase.apiKey !== "YOUR_FIREBASE_API_KEY" && typeof firebase !== "undefined" && !firebase.apps.length) {
    firebase.initializeApp(cfg.firebase);
  }
  window.PortalFirebase = {
    db: typeof firebase !== "undefined" && firebase.firestore ? firebase.firestore() : null,
    storage: typeof firebase !== "undefined" && firebase.storage ? firebase.storage() : null
  };

  const dict = {
    bn: {
      welcomeHeading: "This Little World Is Just For You", beginBtn: "Begin The Celebration",
      gateTitle: "Birthday Passcode", gateSubtitle: "এই বিশেষ দিনটি উপভোগ করতে Birthday Password দিন।",
      gatePlaceholder: "Birthday Password লিখুন", gateSubmit: "প্রবেশ করুন",
      birthdayDateLabel: "০৬ এপ্রিল ২০২৭", heroSub: "Midnight Gold Celebration", scrollHint: "নিচে স্ক্রল করুন",
      galleryTitle: "Photo Memories Gallery", gallerySub: "হাতড়ে পাওয়া কিছু অমূল্য মুহূর্ত",
      videoTitle: "Video Memories", videoSub: "চলমান স্মৃতির সোনালি রিল",
      lettersTitle: "Special Letters", lettersSub: "হৃদয়ের গভীর থেকে লেখা চিঠি",
      prevLetter: "আগের চিঠি", nextLetter: "পরের চিঠি",
      timelineTitle: "Memory Timeline", timelineSub: "সিনেমার গল্পের মতো সাজানো সময়রেখা",
      musicTitle: "Music Corner", musicSub: "Golden Vinyl Player — আপনার পছন্দের সুর", playlistLabel: "প্লেলিস্ট",
      cakeTitle: "Birthday Cake & Lantern Spark", cakeSub: "মোমবাতি নেভাতে বা সোনালি আলো ছড়াতে ট্যাপ করুন",
      blowCandleBtn: "মোমবাতি নেভান ও আলো ছড়ান",
      defaultCakeWish: "০৬ এপ্রিল ২০২৭-এর প্রতিটি আলো আপনার জীবনকে রাঙিয়ে দিক।",
      surpriseTitle: "Secret Surprise", surpriseSub: "সোনালি ফয়েল ঘষে বা ট্যাপ করে গোপন বার্তা দেখুন",
      resetScratchBtn: "আবার ঢেকে দিন", finalWishTitle: "Final Wish", finalWishSub: "চিরকালীন শুভকামনা",
      endingQuote: "তারাদের দিগন্তে ছড়িয়ে থাকুক আমাদের সব সুন্দর স্মৃতি।",
      replayBtn: "আবার শুরু থেকে দেখুন", langToggle: "English", emptyItems: "এখনো কোনো কনটেন্ট যুক্ত করা হয়নি।"
    },
    en: {
      welcomeHeading: "This Little World Is Just For You", beginBtn: "Begin The Celebration",
      gateTitle: "Birthday Passcode", gateSubtitle: "Enter the Birthday Password to unlock this celebration.",
      gatePlaceholder: "Enter Birthday Password", gateSubmit: "Unlock",
      birthdayDateLabel: "06 April 2027", heroSub: "Midnight Gold Celebration", scrollHint: "Scroll to explore",
      galleryTitle: "Photo Memories Gallery", gallerySub: "Treasured frames captured in time",
      videoTitle: "Video Memories", videoSub: "A film strip of living memories",
      lettersTitle: "Special Letters", lettersSub: "Handwritten notes from the heart",
      prevLetter: "Previous Letter", nextLetter: "Next Letter",
      timelineTitle: "Memory Timeline", timelineSub: "Our story unfolding scene by scene",
      musicTitle: "Music Corner", musicSub: "Golden Vinyl Player — Curated tracks for you", playlistLabel: "Playlist",
      cakeTitle: "Birthday Cake & Lantern Spark", cakeSub: "Tap to blow out the candle and release golden sparks",
      blowCandleBtn: "Blow Candle & Release Sparks",
      defaultCakeWish: "May every golden spark of 06 April 2027 brighten your days ahead.",
      surpriseTitle: "Secret Surprise", surpriseSub: "Scratch or tap the gold foil to reveal a hidden note",
      resetScratchBtn: "Cover Foil Again", finalWishTitle: "Final Wish", finalWishSub: "A keepsake wish for the journey ahead",
      endingQuote: "Across the starlight horizon, every memory stays glowing.",
      replayBtn: "Replay From Start", langToggle: "বাংলা", emptyItems: "No items published in this section yet."
    }
  };

  const getLang = () => { const s = localStorage.getItem(cfg.storageKeys.lang); return s === "en" || s === "bn" ? s : cfg.defaultLang || "bn"; };
  const t = (k) => (dict[getLang()] && dict[getLang()][k]) || dict.bn[k] || k;
  const pickText = (item, b) => !item ? "" : (getLang() === "en" ? item[b + "En"] || item[b + "Bn"] || "" : item[b + "Bn"] || item[b + "En"] || "");
  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function applyI18n() {
    document.documentElement.lang = getLang();
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
  }

  function initParticles(canvasId, count) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas && canvas.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, pts = [];
    const resize = () => {
      const r = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null;
      w = canvas.width = Math.max(1, (r && r.width) || window.innerWidth);
      h = canvas.height = Math.max(1, (r && r.height) || window.innerHeight);
    };
    const seed = () => {
      const n = window.innerWidth < 600 ? Math.min(count, 18) : count;
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.2, vy: 0.25 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 0.3, a: 0.25 + Math.random() * 0.7 }));
    };
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.y -= p.vy; p.x += p.vx;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.a})`; ctx.fill();
      }
      requestAnimationFrame(step);
    };
    resize(); seed(); step();
    window.addEventListener("resize", () => { resize(); seed(); });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-visible"));
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.12 });
    els.forEach((e) => obs.observe(e));
  }

  function setupCake(wishText) {
    const stage = document.getElementById("cakeStage"), btn = document.getElementById("blowCandleBtn"), flame = document.getElementById("cakeFlame"), field = document.getElementById("lanternSparkField"), box = document.getElementById("cakeWishReveal"), p = document.getElementById("cakeWishText");
    if (!stage || !btn) return;
    const go = () => {
      if (flame) flame.classList.add("is-blown");
      if (p && wishText) p.textContent = wishText;
      if (box) box.classList.add("is-shown");
      if (field) {
        field.innerHTML = "";
        for (let i = 0; i < 20; i++) {
          const sp = document.createElement("span");
          sp.className = "floating-lantern-spark";
          sp.style.left = `${8 + Math.random() * 84}%`; sp.style.bottom = `${5 + Math.random() * 25}%`;
          sp.style.animationDelay = `${(Math.random() * 1.3).toFixed(2)}s`;
          field.appendChild(sp);
        }
      }
    };
    btn.onclick = go; stage.onclick = go;
  }

  function setupScratch() {
    const c = document.getElementById("scratchFoilCanvas"), rBtn = document.getElementById("resetScratchBtn");
    const ctx = c && c.getContext("2d");
    if (!ctx) return;
    let down = false;
    const paint = () => {
      const p = c.parentElement, w = c.width = (p && p.clientWidth) || 320, h = c.height = (p && p.clientHeight) || 200;
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#d4af37"); g.addColorStop(0.5, "#f3d97c"); g.addColorStop(1, "#9c7818");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(15, 13, 10, 0.72)"; ctx.font = "600 15px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("✦ SCRATCH / TAP TO REVEAL ✦", w / 2, h / 2);
    };
    const dot = (e) => {
      if (!down) return; e.preventDefault();
      const rect = c.getBoundingClientRect(), t = e.touches && e.touches[0];
      const x = (t ? t.clientX : e.clientX) - rect.left, y = (t ? t.clientY : e.clientY) - rect.top;
      ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
    };
    c.addEventListener("pointerdown", (e) => { down = true; dot(e); });
    window.addEventListener("pointerup", () => { down = false; });
    c.addEventListener("pointermove", dot);
    c.addEventListener("touchstart", (e) => { down = true; dot(e); }, { passive: false });
    c.addEventListener("touchmove", dot, { passive: false });
    c.addEventListener("touchend", () => { down = false; });
    if (rBtn) rBtn.onclick = paint;
    paint();
  }

  let items = [], letters = [], letterIdx = 0, gallery = [], lbIdx = 0, tracks = [], trackIdx = 0, canAutoAudio = false;
  const audioEl = document.getElementById("vinylAudioElement");

  function openLbUrl(url, cap, dt) {
    const m = document.getElementById("lightboxModal"), img = document.getElementById("lightboxImg"), c = document.getElementById("lightboxCaption");
    if (!m || !img || !url) return;
    img.src = url; if (c) c.textContent = dt ? `${cap || ""} • ${dt}` : (cap || "");
    m.classList.add("is-open"); m.setAttribute("aria-hidden", "false");
  }
  function openLb(i) {
    if (!gallery.length) return;
    lbIdx = (i + gallery.length) % gallery.length;
    const it = gallery[lbIdx]; openLbUrl(it.mediaUrl, pickText(it, "title"), it.dateLabel);
  }

  function renderAll() {
    const photos = items.filter((i) => i.section === "hero" || i.section === "gallery");
    const mainWrap = document.getElementById("heroMainPhoto"), subWrap = document.getElementById("heroSubPhotos");
    if (mainWrap && subWrap) {
      const hm = items.find((i) => i.section === "hero" && i.type === "main") || photos[0];
      if (hm && hm.mediaUrl) { mainWrap.innerHTML = `<img src="${esc(hm.mediaUrl)}" alt="${esc(pickText(hm, "title"))}" />`; mainWrap.onclick = () => openLbUrl(hm.mediaUrl, pickText(hm, "title"), hm.dateLabel); }
      subWrap.innerHTML = photos.filter((p) => p !== hm).slice(0, 3).map((p) => `<button type="button" class="hero-sub-card" data-url="${esc(p.mediaUrl)}" data-cap="${esc(pickText(p, "title"))}" data-date="${esc(p.dateLabel)}"><img src="${esc(p.mediaUrl)}" alt="${esc(pickText(p, "title"))}" loading="lazy" /></button>`).join("");
      subWrap.querySelectorAll(".hero-sub-card").forEach((b) => { b.onclick = () => openLbUrl(b.dataset.url, b.dataset.cap, b.dataset.date); });
    }

    gallery = items.filter((i) => i.section === "gallery");
    const gGrid = document.getElementById("masonryGalleryGrid");
    if (gGrid) {
      gGrid.innerHTML = gallery.length ? gallery.map((it, idx) => `<article class="masonry-card reveal-on-scroll" data-idx="${idx}"><img src="${esc(it.mediaUrl)}" alt="${esc(pickText(it, "title"))}" loading="lazy" /><div class="masonry-meta"><span class="masonry-caption">${esc(pickText(it, "title"))}</span>${it.dateLabel ? `<span class="masonry-date">${esc(it.dateLabel)}</span>` : ""}</div></article>`).join("") : `<p class="empty-note">${esc(t("emptyItems"))}</p>`;
      gGrid.querySelectorAll(".masonry-card").forEach((card) => { card.onclick = () => openLb(Number(card.dataset.idx || 0)); });
    }

    const vids = items.filter((i) => i.section === "videos"), vStrip = document.getElementById("filmStripList"), vPlayer = document.getElementById("customVideoPlayer"), vMeta = document.getElementById("activeVideoMeta");
    if (vStrip && vPlayer) {
      vStrip.innerHTML = vids.length ? vids.map((v, idx) => `<button type="button" class="film-thumb" data-idx="${idx}"><img src="${esc(v.coverUrl || "")}" alt="${esc(pickText(v, "title"))}" loading="lazy" /><span class="film-play-badge">▶</span><span class="film-thumb-title">${esc(pickText(v, "title"))}</span></button>`).join("") : `<p class="empty-note">${esc(t("emptyItems"))}</p>`;
      vStrip.querySelectorAll(".film-thumb").forEach((b) => { b.onclick = () => { const v = vids[Number(b.dataset.idx || 0)]; if (!v) return; vPlayer.src = v.mediaUrl || ""; if (v.coverUrl) vPlayer.poster = v.coverUrl; if (vMeta) vMeta.innerHTML = `<h3>${esc(pickText(v, "title"))}</h3><p>${esc(pickText(v, "body"))}</p>`; vPlayer.play().catch(() => {}); }; });
    }

    letters = items.filter((i) => i.section === "letters");
    const lTitle = document.getElementById("letterTitle"), lDate = document.getElementById("letterDate"), lBody = document.getElementById("letterBody");
    if (lTitle && lBody) {
      const showL = (i) => {
        if (!letters.length) { lTitle.textContent = t("lettersTitle"); lBody.textContent = t("emptyItems"); if (lDate) lDate.textContent = ""; return; }
        letterIdx = (i + letters.length) % letters.length;
        const cur = letters[letterIdx];
        lTitle.textContent = pickText(cur, "title"); if (lDate) lDate.textContent = cur.dateLabel || "";
        lBody.textContent = pickText(cur, "body");
        lBody.classList.remove("ink-reveal"); void lBody.offsetWidth; lBody.classList.add("ink-reveal");
      };
      const pBtn = document.getElementById("prevLetterBtn"), nBtn = document.getElementById("nextLetterBtn");
      if (pBtn) pBtn.onclick = () => showL(letterIdx - 1);
      if (nBtn) nBtn.onclick = () => showL(letterIdx + 1);
      showL(letterIdx);
    }

    const tl = items.filter((i) => i.section === "timeline"), tlEl = document.getElementById("storyTimelineList");
    if (tlEl) tlEl.innerHTML = tl.length ? tl.map((m) => `<article class="timeline-scene reveal-on-scroll"><div class="timeline-marker"></div><div class="timeline-card">${m.dateLabel ? `<span class="timeline-date">${esc(m.dateLabel)}</span>` : ""}<h3>${esc(pickText(m, "title"))}</h3>${m.mediaUrl ? `<img src="${esc(m.mediaUrl)}" alt="${esc(pickText(m, "title"))}" loading="lazy" />` : ""}<p>${esc(pickText(m, "body"))}</p></div></article>`).join("") : `<p class="empty-note">${esc(t("emptyItems"))}</p>`;

    const sur = items.find((i) => i.section === "surprise"), sEl = document.getElementById("scratchRevealContent");
    if (sEl) sEl.innerHTML = sur ? `${pickText(sur, "title") ? `<h3>${esc(pickText(sur, "title"))}</h3>` : ""}<p>${esc(pickText(sur, "body"))}</p>${sur.mediaUrl ? `<img src="${esc(sur.mediaUrl)}" alt="" loading="lazy" />` : ""}` : `<p>${esc(t("emptyItems"))}</p>`;

    const wish = items.find((i) => i.section === "final_wish"), wTxt = document.getElementById("finalWishBody"), wPh = document.getElementById("finalWishPhoto");
    if (wTxt) wTxt.textContent = wish ? (pickText(wish, "body") || pickText(wish, "title")) : t("defaultCakeWish");
    if (wPh && wish && wish.mediaUrl) wPh.innerHTML = `<img src="${esc(wish.mediaUrl)}" alt="" loading="lazy" />`;

    const cake = items.find((i) => i.section === "cake");
    setupCake(cake ? pickText(cake, "body") : t("defaultCakeWish"));

    tracks = items.filter((i) => i.section === "music" && i.mediaUrl);
    const plEl = document.getElementById("vinylPlaylist"), trEl = document.getElementById("vinylTrackTitle"), ppBtn = document.getElementById("vinylPlayPauseBtn"), disc = document.getElementById("goldenVinylDisc"), arm = document.getElementById("vinylTonearm");
    const loadTr = (idx, auto) => {
      if (!tracks.length || !audioEl) return;
      trackIdx = (idx + tracks.length) % tracks.length;
      audioEl.src = tracks[trackIdx].mediaUrl;
      if (trEl) trEl.textContent = pickText(tracks[trackIdx], "title") || `Track ${trackIdx + 1}`;
      plEl?.querySelectorAll(".playlist-item").forEach((b, k) => b.classList.toggle("is-active", k === trackIdx));
      if (auto && canAutoAudio) audioEl.play().then(() => { disc?.classList.add("is-spinning"); arm?.classList.add("is-playing"); if (ppBtn) ppBtn.textContent = "❚❚"; }).catch(() => {});
    };
    if (plEl) {
      plEl.innerHTML = tracks.length ? tracks.map((tr, idx) => `<button type="button" class="playlist-item ${idx === trackIdx ? "is-active" : ""}" data-idx="${idx}">${esc(pickText(tr, "title") || `Track ${idx + 1}`)}</button>`).join("") : `<p class="empty-note">${esc(t("emptyItems"))}</p>`;
      plEl.querySelectorAll(".playlist-item").forEach((b) => { b.onclick = () => { canAutoAudio = true; loadTr(Number(b.dataset.idx || 0), true); }; });
      if (tracks[0] && !audioEl.src) loadTr(0, false);
    }
    if (ppBtn) ppBtn.onclick = () => { canAutoAudio = true; if (!audioEl.src && tracks.length) return loadTr(0, true); if (audioEl.paused) audioEl.play().then(() => { disc?.classList.add("is-spinning"); arm?.classList.add("is-playing"); ppBtn.textContent = "❚❚"; }).catch(() => {}); else { audioEl.pause(); disc?.classList.remove("is-spinning"); arm?.classList.remove("is-playing"); ppBtn.textContent = "▶"; } };
    const prevT = document.getElementById("vinylPrevBtn"), nextT = document.getElementById("vinylNextBtn");
    if (prevT) prevT.onclick = () => { canAutoAudio = true; loadTr(trackIdx - 1, true); };
    if (nextT) nextT.onclick = () => { canAutoAudio = true; loadTr(trackIdx + 1, true); };
    if (audioEl) audioEl.onended = () => loadTr(trackIdx + 1, true);
    window.__portalLoadTrack = loadTr;

    initReveal();
  }

  async function unlock(token) {
    document.getElementById("birthdayGate")?.classList.remove("is-open");
    document.getElementById("welcomeScreen")?.classList.add("is-visible");
    try {
      const r = await fetch(cfg.backendBaseUrl + cfg.endpoints.getContent, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessionToken: token, scope: "birthday" }) });
      const d = await r.json();
      items = Array.isArray(d.items) ? d.items : [];
    } catch (_) {}
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyI18n();
    initParticles("welcomeParticlesCanvas", 32);
    initParticles("endingParticlesCanvas", 24);
    setupScratch();

    const m = document.getElementById("lightboxModal");
    const closeM = () => m?.classList.remove("is-open");
    document.getElementById("lightboxClose")?.addEventListener("click", closeM);
    document.getElementById("lightboxPrev")?.addEventListener("click", () => openLb(lbIdx - 1));
    document.getElementById("lightboxNext")?.addEventListener("click", () => openLb(lbIdx + 1));
    m?.addEventListener("click", (e) => { if (e.target === m) closeM(); });

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      localStorage.setItem(cfg.storageKeys.lang, getLang() === "bn" ? "en" : "bn");
      applyI18n(); renderAll();
    });

    document.getElementById("beginCelebrationBtn")?.addEventListener("click", () => {
      canAutoAudio = true;
      const ws = document.getElementById("welcomeScreen");
      ws?.classList.add("is-exiting");
      setTimeout(() => {
        ws?.classList.remove("is-visible", "is-exiting");
        document.getElementById("birthdayExperience")?.classList.add("is-visible");
        initReveal();
        if (tracks.length && window.__portalLoadTrack) window.__portalLoadTrack(trackIdx, true);
      }, 500);
    });

    document.getElementById("replayPortalBtn")?.addEventListener("click", () => {
      audioEl?.pause();
      document.getElementById("birthdayExperience")?.classList.remove("is-visible");
      document.getElementById("welcomeScreen")?.classList.add("is-visible");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    try {
      const s = JSON.parse(localStorage.getItem(cfg.storageKeys.birthdaySession) || "null");
      if (s && s.token && s.expiresAt && Date.now() < s.expiresAt) return unlock(s.token);
    } catch (_) {}

    const gate = document.getElementById("birthdayGate"), form = document.getElementById("birthdayGateForm"), inp = document.getElementById("birthdayPasswordInput"), err = document.getElementById("birthdayGateError");
    gate?.classList.add("is-open");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault(); if (err) err.textContent = "";
      try {
        const r = await fetch(cfg.backendBaseUrl + cfg.endpoints.verifyBirthday, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: inp?.value || "" }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.ok || !d.sessionToken) { if (err) err.textContent = d.message || "Birthday Password সঠিক নয়।"; return; }
        localStorage.setItem(cfg.storageKeys.birthdaySession, JSON.stringify({ token: d.sessionToken, role: "birthday", expiresAt: Date.now() + (d.expiresInMs || 12096e5) }));
        if (inp) inp.value = "";
        unlock(d.sessionToken);
      } catch (_) { if (err) err.textContent = "নেটওয়ার্ক বা সার্ভার ত্রুটি।"; }
    });
  });
})();
