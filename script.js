(() => {
  const data = window.PORTFOLIO || { graphics: [], websites: [], videos: [] };
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const placeholder = (title, size = "square", dark = false) =>
    `<div class="ph ${size} ${dark ? "dark" : ""}"><span class="ph-label"><b>${esc(title)}</b>Add your work in content.js</span></div>`;

  /* ---------------- HERO RULER ----------------
     a design-tool style vertical ruler down the hero's left edge: ticks every 10px, numbers every 100px,
     draws in from the top on load, and an orange marker follows the cursor height like Figma's ruler */
  const heroEl = $(".hero");
  if (heroEl) {
    const ruler = document.createElement("div");
    ruler.className = "hero-ruler"; ruler.setAttribute("aria-hidden", "true");
    heroEl.prepend(ruler);
    const drawRuler = () => {
      const strip = $(".logo-strip", heroEl), H = strip ? Math.max(200, strip.offsetTop - 12) : heroEl.clientHeight;
      ruler.style.height = H + "px";
      let ticks = "", labels = "";
      for (let y = 0; y <= H; y += 10) {
        const len = y % 100 === 0 ? 12 : y % 50 === 0 ? 8 : 4;
        ticks += `M${22 - len} ${y + .5}H22`;
        if (y % 100 === 0 && y > 0) labels += `<text x="8" y="${y - 4}" transform="rotate(-90 8 ${y - 4})">${y}</text>`;
      }
      ruler.innerHTML = `<svg width="23" height="${H}" viewBox="0 0 23 ${H}"><path d="${ticks}M22.5 0V${H}" /><g>${labels}</g></svg><span class="hero-ruler-mark"><i></i></span>`;
    };
    drawRuler();
    let rw = heroEl.clientWidth, rh = heroEl.clientHeight;
    addEventListener("resize", () => { if (heroEl.clientHeight !== rh || heroEl.clientWidth !== rw) { rw = heroEl.clientWidth; rh = heroEl.clientHeight; drawRuler(); } });
    heroEl.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const y = Math.round(e.clientY - heroEl.getBoundingClientRect().top);
      const mark = ruler.querySelector(".hero-ruler-mark");
      mark.style.transform = `translateY(${y}px)`; mark.firstChild.textContent = y;
      ruler.classList.add("tracking");
    });
    heroEl.addEventListener("pointerleave", () => ruler.classList.remove("tracking"));
  }

  /* ---------------- HEADER ---------------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".mobile-menu a").forEach(a =>
    a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------------- LIGHTBOX ---------------- */
  const lb = $("#lightbox"), lbMedia = $("#lbMedia"), lbCap = $("#lbCaption");
  let lbItems = [], lbIndex = 0;
  const renderLb = () => {
    const it = lbItems[lbIndex];
    lbMedia.classList.toggle("long", !!it.long);
    lbMedia.innerHTML = it.src
      ? `<img src="${esc(it.src)}" alt="${esc(it.title)}">`
      : placeholder(it.title, it.size || "wide");
    lbMedia.scrollTop = 0;
    lbCap.textContent = it.title + (it.category ? ` · ${it.category}` : "");
  };
  const openLb = (items, i) => { lbItems = items; lbIndex = i; renderLb(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const closeLb = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  const stepLb = d => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; renderLb(); };
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => stepLb(-1));
  $(".lb-next").addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") stepLb(1);
    if (e.key === "ArrowLeft") stepLb(-1);
  });

  /* ---------------- GRAPHICS (one row per brand) ---------------- */
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const full = p => `assets/graphics/${p}.webp`;
  const thumb = p => `assets/graphics/thumbs/${p}.webp`;
  // a piece can be a single name or a [ ] group shown stacked in one slot
  const flat = b => b.pieces.flat();
  // lightbox lists, one per brand
  const brandItems = data.graphics.map(b => flat(b).map((p, i, all) => ({ src: full(p), title: `${b.brand}, ${i + 1} of ${all.length}` })));

  $("#brandIndex").innerHTML = data.graphics.map(b =>
    `<a href="#brand-${slug(b.brand)}">${esc(b.brand)}</a>`).join("");

  $("#projects").innerHTML = data.graphics.map((b, bi) => `
    <article class="project reveal" id="brand-${slug(b.brand)}">
      <div class="project-head">
        <h3><span class="num">${bi + 1}.</span> ${esc(b.brand)}</h3>
        <p class="project-desc">${esc(b.description || "")}</p>
      </div>
      <div class="strip" data-b="${bi}">
        ${(() => {
          let n = 0;
          const img = p => `<img src="${thumb(p)}" alt="${esc(b.brand)} ${esc((b.category || "design").split(" · ")[0].toLowerCase())} design, ${n + 1} of ${flat(b).length}" data-i="${n++}" loading="lazy" draggable="false">`;
          return b.pieces.map(p => Array.isArray(p)
            ? `<figure class="tile tile-stack">${p.map(img).join("")}</figure>`
            : `<figure class="tile">${img(p)}</figure>`).join("");
        })()}
      </div>
      ${b.pieces.length > 2 ? `<div class="strip-nav">
        <button class="arrow" data-dir="-1" aria-label="Scroll ${esc(b.brand)} left">←</button>
        <button class="arrow" data-dir="1" aria-label="Scroll ${esc(b.brand)} right">→</button>
        <div class="strip-progress"><i></i></div>
      </div>` : ""}
    </article>`).join("");

  document.querySelectorAll(".project").forEach(proj => {
    const strip = proj.querySelector(".strip"), bar = proj.querySelector(".strip-progress i");
    const update = () => {
      if (!bar) return;
      const max = strip.scrollWidth - strip.clientWidth;
      const w = Math.min(1, strip.clientWidth / strip.scrollWidth);
      bar.style.width = `${w * 100}%`;
      bar.style.transform = `translateX(${max > 0 ? (strip.scrollLeft / max) * ((1 / w) - 1) * 100 : 0}%)`;
    };
    strip.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    strip.querySelectorAll("img").forEach(img => img.addEventListener("load", update));
    update();
    proj.querySelectorAll(".strip-nav .arrow").forEach(btn =>
      btn.addEventListener("click", () => strip.scrollBy({ left: +btn.dataset.dir * strip.clientWidth * .75, behavior: "smooth" })));

    // click-and-drag to scroll (mouse); touch devices scroll natively
    let down = false, moved = false, startX = 0, startLeft = 0;
    strip.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = strip.scrollLeft;
    });
    window.addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; strip.classList.add("dragging"); }
      if (moved) strip.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      setTimeout(() => strip.classList.remove("dragging"), 0);
    });
    strip.addEventListener("click", e => {
      if (moved) { moved = false; return; }
      const t = e.target.closest(".tile"); if (!t) return;
      const img = e.target.closest("img") || t.querySelector("img");
      openLb(brandItems[+strip.dataset.b], +img.dataset.i);
    });

    // slow auto-drift so rows feel alive; stops while hovered, touched, focused or off screen,
    // turns around at each end, and stays off for people who prefer reduced motion
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SPEED = 22; // px per second
    let dir = 1, pos = 0, last = 0, onScreen = false, hovered = false, holdUntil = 0, raf = 0;
    const hold = ms => { holdUntil = performance.now() + ms; };
    const step = t => {
      raf = requestAnimationFrame(step);
      const dt = last ? Math.min(t - last, 50) / 1000 : 0; last = t;
      const max = strip.scrollWidth - strip.clientWidth;
      const paused = hovered || down || t < holdUntil || document.hidden || lb.classList.contains("open") || max <= 0;
      strip.style.scrollSnapType = "none"; // snapping would pull tiny steps back, and jump on pause
      if (paused) { pos = strip.scrollLeft; return; }
      if (Math.abs(pos - strip.scrollLeft) > 2) pos = strip.scrollLeft; // user scrolled: carry on from there
      pos += dir * SPEED * dt;
      if (pos >= max) { pos = max; dir = -1; hold(1200); }
      if (pos <= 0) { pos = 0; dir = 1; hold(1200); }
      strip.scrollLeft = pos;
    };
    new IntersectionObserver(([en]) => {
      onScreen = en.isIntersecting;
      if (onScreen && !raf) { last = 0; pos = strip.scrollLeft; raf = requestAnimationFrame(step); }
      if (!onScreen && raf) { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: .2 }).observe(strip);
    // pause only while the pointer is on a piece or the arrows: the rows span the full width,
    // so pausing on the whole section meant a resting mouse kept it still all the time
    proj.addEventListener("pointerover", e => { if (e.pointerType === "mouse" && e.target.closest(".tile, .strip-nav .arrow")) hovered = true; });
    proj.addEventListener("pointerout", e => { if (e.pointerType === "mouse" && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".tile, .strip-nav .arrow"))) { if (hovered) hold(600); hovered = false; } });
    proj.addEventListener("focusin", () => { hovered = true; });
    proj.addEventListener("focusout", () => { hovered = false; });
    strip.addEventListener("touchstart", () => hold(4000), { passive: true });
    strip.addEventListener("touchend", () => hold(4000), { passive: true });
    proj.querySelectorAll(".strip-nav .arrow").forEach(btn => btn.addEventListener("click", () => hold(1500)));
  });

  /* ---------------- WEBSITES ---------------- */
  const sites = $("#sitesList");
  sites.innerHTML = data.websites.map((s, i) => `
    <article class="site reveal">
      <div class="site-text">
        <h3><span class="num">${i + 1}.</span> ${esc(s.title)}</h3>
        <p>${esc(s.description || "")}</p>
        <p class="tag-list">${(s.tags || []).map(esc).join(" · ")}</p>
        <div class="site-meta">
          <div><strong>${s.device === "mobile" ? "Mobile" : "Desktop"}</strong><span class="mono">Layout</span></div>
          <div><strong>UI</strong><span class="mono">Design</span></div>
        </div>
        ${s.link ? `<a class="site-link" href="${esc(s.link)}" target="_blank" rel="noopener">View project ↗</a>` : ""}
      </div>
      ${(() => {
        const view = `<div class="browser-view" data-i="${i}">
          ${s.src ? `<img src="${esc(s.src)}" alt="${esc(s.title)} website design: ${esc(s.description || "")}" loading="lazy"><span class="scroll-hint mono">Hover to scroll</span>` : placeholder(s.title + " design", "wide")}
        </div>`;
        return s.device === "mobile"
          ? `<div class="phone-wrap"><div class="phone">${view}</div></div>`
          : `<div class="browser">
              <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${esc(s.link ? new URL(s.link).hostname : s.title.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com")}</span></div>
              ${view}
            </div>`;
      })()}
    </article>`).join("");
  // compute how far (and how long) each long screenshot should scroll on hover
  sites.querySelectorAll(".browser-view").forEach(view => {
    const img = view.querySelector("img"); if (!img) return;
    const set = () => {
      const dist = Math.max(0, img.offsetHeight - view.offsetHeight);
      view.style.setProperty("--scroll", `-${dist}px`);
      view.style.setProperty("--dur", `${Math.max(3, dist / 550)}s`);
    };
    img.complete ? set() : img.addEventListener("load", set);
    window.addEventListener("resize", set);
  });
  const siteItems = data.websites.map(s => ({ ...s, title: s.title, long: true, size: "wide" }));
  sites.addEventListener("click", e => {
    const v = e.target.closest(".browser-view"); if (!v) return;
    openLb(siteItems, +v.dataset.i);
  });

  /* ---------------- VIDEOS ---------------- */
  // until real videos are added, hide the section and its links instead of showing empty slots
  const hasVideos = data.videos.some(v => v.src);
  if (!hasVideos) {
    $("#videos").hidden = true;
    document.querySelectorAll('a[href="#videos"]').forEach(a => a.closest(".service") ? a.setAttribute("href", "#contact") : a.remove());
  }
  const reel = $("#reel");
  reel.innerHTML = data.videos.filter(v => v.src).map(v => `
    <figure class="clip" style="--ar:${esc(v.ratio || "16/9")}">
      <div class="clip-media">
        <video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""} playsinline preload="none" aria-label="${esc(v.title)}"></video>
        <button class="clip-play" aria-label="Play ${esc(v.title)}">▶</button>
      </div>
      <figcaption><b>${esc(v.title)}</b><span>${esc(v.type || "")}</span></figcaption>
    </figure>`).join("");
  reel.addEventListener("click", e => {
    const btn = e.target.closest(".clip-play"); if (!btn) return;
    const clip = btn.closest(".clip"), vid = clip.querySelector("video");
    reel.querySelectorAll("video").forEach(o => { if (o !== vid && !o.paused) o.pause(); });
    vid.controls = true; clip.classList.add("playing"); vid.play();
  });
  // only one video plays at a time
  reel.addEventListener("play", e => reel.querySelectorAll("video").forEach(o => { if (o !== e.target) o.pause(); }), true);
  document.querySelectorAll(".reel-controls .arrow").forEach(b =>
    b.addEventListener("click", () => reel.scrollBy({ left: +b.dataset.dir * (reel.clientWidth * .7), behavior: "smooth" })));
  $("#ruler").innerHTML = Array.from({ length: 15 }, (_, i) => `<span>${i}s</span>`).join("");

  /* ---------------- COPY EMAIL ---------------- */
  document.querySelectorAll(".copy-email").forEach(btn => btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.dataset.email); } catch (e) { window.location.href = "mailto:" + btn.dataset.email; return; }
    const label = btn.textContent; btn.textContent = "Copied ✓"; btn.classList.add("copied");
    setTimeout(() => { btn.textContent = label; btn.classList.remove("copied"); }, 1800);
  }));

  /* ---------------- HERO + SERVICE THUMBS ---------------- */
  const firstImg = list => (list.find(x => x.src || x.poster) || {});
  const allPieces = data.graphics.flatMap(flat);
  const thumbs = {
    graphics: allPieces.length && thumb(allPieces[0]),
    websites: firstImg(data.websites).src,
    videos: firstImg(data.videos).poster || (data.graphics[1] && thumb(data.graphics[1].pieces[0])),
  };
  const fallbackBg = "linear-gradient(135deg, #ff4f12, #1a1a1a)";
  document.querySelectorAll("[data-thumb]").forEach(el => {
    const src = thumbs[el.dataset.thumb];
    el.style.backgroundImage = src ? `url("${src}")` : fallbackBg;
    el.style.backgroundPosition = "center top";
  });

  /* floating contact icons: on phones they would sit on top of the hero buttons, so they wait until those scroll away */
  const heroActions = $(".hero-actions");
  if (heroActions) new IntersectionObserver(([en]) => document.body.classList.toggle("hero-ctas-visible", en.isIntersecting)).observe(heroActions);

  /* ---------------- SCROLL REVEAL ---------------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("visible", "in-view"); io.unobserve(en.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal, .section-head, .about-statement, .step, .cta-title").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  // service rows open their thumbnail while centred on screen (touch devices can't hover)
  const sio = new IntersectionObserver(entries => entries.forEach(en => en.target.classList.toggle("in-view", en.isIntersecting)),
    { rootMargin: "-40% 0px -40% 0px" });
  document.querySelectorAll(".service").forEach(s => sio.observe(s));
  // about illustration draws itself once it is mostly on screen
  const art = $("#aboutArt");
  if (art) new IntersectionObserver((entries, obs) => entries.forEach(en => {
    if (!en.isIntersecting) return;
    obs.disconnect();
    art.classList.add("drawn");
    // stroke draw-in via the Web Animations API (CSS transitions on stroke-dashoffset stall in Chrome here)
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    art.querySelectorAll(".doodles [pathLength]").forEach(el => {
      const dl = parseFloat(getComputedStyle(el).getPropertyValue("--dl")) || 0;
      el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: still ? 0 : 1100, delay: still ? 0 : (dl + .15) * 1000, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
    });
  }), { threshold: .35 }).observe(art);

  /* ---------------- CLOCK + YEAR ---------------- */
  const clock = $("#clock");
  const tick = () => clock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
  tick(); setInterval(tick, 30000);
  $("#year").textContent = new Date().getFullYear();
})();
