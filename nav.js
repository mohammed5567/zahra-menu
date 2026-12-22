// أفكار بديلة لزراير الأقسام. بتشتغل بس لو الرابط فيه ?nav=اسم_الفكرة
// من غير ?nav التصميم بيفضل زي ما هو بالظبط.
(function () {
  const mode = new URLSearchParams(location.search).get("nav") || window.MENU_NAV;
  if (!mode) return;
  const M = window.MENU, cats = M.categories;
  const body = document.body;
  body.classList.add("has-nav", "nav-" + mode);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduce ? "auto" : "smooth";

  // ── ألوان التصميم الحالي: بناخدها من الصفحة نفسها ──
  const cs = (el, p) => getComputedStyle(el)[p];
  const rgb = (s) => (s.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);
  let bg = cs(body, "backgroundColor");
  if (rgb(bg)[3] === 0) bg = "#fff";
  const fg = cs(body, "color");
  const priceB = document.querySelector(".price b");
  let accent = priceB ? cs(priceB, "color") : fg;
  if (priceB && rgb(cs(priceB, "backgroundColor"))[3] > 0) accent = cs(priceB, "color");
  const lum = (c) => { const [r, g, b] = rgb(c).map((v) => v / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const h2 = document.querySelector(".cat-head h2");
  const root = document.documentElement.style;
  root.setProperty("--nb", bg);
  root.setProperty("--nf", fg);
  root.setProperty("--na", accent);
  root.setProperty("--nat", lum(accent) > 0.55 ? "#2a1a12" : "#fff");
  root.setProperty("--nh", h2 ? cs(h2, "fontFamily") : "inherit");
  root.setProperty("--nbody", cs(body, "fontFamily"));

  // ── أيقونات الأقسام (مرسومة بخط، بتاخد لون التصميم) ──
  const ICONS = {
    hot: '<path d="M4 10h12v4.5A5.5 5.5 0 0 1 10.5 20h-1A5.5 5.5 0 0 1 4 14.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-1 1.2 1 1.8 0 3.2M12 3.5c-1 1.2 1 1.8 0 3.2"/>',
    iced: '<path d="M6 7h12l-1.6 14H7.6z"/><path d="M13 7l3-5h3"/><rect x="8.6" y="10" width="3" height="3" rx=".6"/><rect x="12.2" y="13.6" width="3" height="3" rx=".6"/>',
    juice: '<path d="M5 9h11l-1.5 12h-8z"/><path d="M5.6 13h9.8"/><circle cx="17.5" cy="6" r="3.2"/><path d="M17.5 2.8v6.4M14.3 6h6.4"/>',
    smoothie: '<path d="M7 10h10l-1.2 11H8.2z"/><path d="M5.5 10a6.5 5 0 0 1 13 0z"/><path d="M12 5l2.5-3"/>',
    shake: '<path d="M7 11h10l-2 10H9z"/><path d="M6 11c0-3 2-4.2 3.2-4.2.6-2.4 5-2.4 5.6 0C16 6.8 18 8 18 11"/><circle cx="12" cy="3" r="1.4"/>',
    cocktail: '<path d="M4 5h16l-8 8.5z"/><path d="M12 13.5V20M8 20.5h8"/><path d="M14 5l3.5-3.2"/><path d="M15.5 1.5l3.5 2"/>',
    mojito: '<path d="M6 6h12l-1.5 15h-9z"/><path d="M8.6 11.5c2-1.6 4.4.4 6.8-1.4M8.2 15.5c2 1.2 4.6-.8 7 .2"/><path d="M9 6c-.4-2.4 1.6-3.8 3.6-3.2-.2 2.2-1.6 3.2-3.6 3.2z"/>',
    soft: '<rect x="7" y="4" width="10" height="17" rx="2.2"/><path d="M7 7.5h10M7 17.5h10M10 2h4"/>',
    sweet: '<path d="M3 13l14.5-6L21 9v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h18M3 16.5h18"/><circle cx="17" cy="3.8" r="1.3"/>',
    shisha: '<path d="M10 2h4l-.8 3h-2.4z"/><path d="M12 5v6M8.5 8h7"/><path d="M8.5 11h7l1.3 4.5A4.8 4.8 0 0 1 12 21a4.8 4.8 0 0 1-4.8-5.5z"/><path d="M16.5 14c2.8 0 4.5 1.2 4.5 4"/>'
  };
  const SHORT = { hot: "ساخن", iced: "مثلج", juice: "عصاير", smoothie: "سموذي", shake: "ميلك شيك", cocktail: "كوكتيل", mojito: "موهيتو", soft: "سوفت", sweet: "الحلو", shisha: "شيشة" };
  const icon = (id) => `<svg class="nv-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[id] || ""}</svg>`;
  const toAr = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const count = (c) => `${toAr(c.items.length)} صنف`;
  const flowerSVG = `<svg viewBox="-100 -100 200 200" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<path transform="rotate(${i * 72})" d="M0,0 C-36,-16 -40,-62 0,-88 C40,-62 36,-16 0,0Z"/>`).join("")}<circle r="14" class="c"/></svg>`;

  const $ = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const sec = (id) => document.getElementById(id);
  const go = (id, instant) => sec(id).scrollIntoView({ behavior: instant ? "auto" : behavior, block: "start" });
  const hero = document.querySelector(".hero");
  const menu = document.querySelector(".menu");

  // متابعة القسم اللي الزبون واقف عليه
  const listeners = [];
  const onActive = (fn) => listeners.push(fn);
  let current = cats[0].id;
  const watch = (rootEl, margin, threshold) => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting && current !== e.target.id) { current = e.target.id; listeners.forEach((f) => f(current)); } }),
      { root: rootEl || null, rootMargin: margin || "-30% 0px -65% 0px", threshold: threshold || 0 }
    );
    document.querySelectorAll(".cat").forEach((s) => io.observe(s));
  };
  const markActive = (container, sel) => onActive((id) => container.querySelectorAll(sel).forEach((a) => {
    const on = a.dataset.id === id;
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  }));

  // لوحة بتفتح فوق الصفحة (للزهرة والفهرس)
  const overlay = (panel, btn) => {
    const close = () => { body.classList.remove("nv-open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); };
    const open = () => { body.classList.add("nv-open"); btn.setAttribute("aria-expanded", "true"); setTimeout(() => panel.querySelector("[data-id]")?.focus(), 50); };
    btn.addEventListener("click", () => (body.classList.contains("nv-open") ? close() : open()));
    panel.addEventListener("click", (e) => {
      const a = e.target.closest("[data-id]");
      if (a) { e.preventDefault(); body.classList.remove("nv-open"); btn.setAttribute("aria-expanded", "false"); setTimeout(() => go(a.dataset.id), reduce ? 0 : 220); }
      else if (e.target === panel || e.target.closest(".nv-x")) close();
    });
    addEventListener("keydown", (e) => e.key === "Escape" && body.classList.contains("nv-open") && close());
  };

  const modes = {
    // ١. شبكة أيقونات تحت اللوجو + زرار عائم يرجعك لها
    icons() {
      const grid = $(`<section class="nv-grid" aria-label="الأقسام">
        <div class="nv-cells">${cats.map((c) => `<a href="#${c.id}" data-id="${c.id}" class="nv-cell"><span class="nv-disc">${icon(c.id)}</span><span class="nv-lbl">${SHORT[c.id]}</span></a>`).join("")}</div></section>`);
      hero.after(grid);
      const fab = $(`<button class="nv-fab" type="button" aria-label="رجوع للأقسام"><span class="nv-fab-ic">${icon(cats[0].id)}</span><span>الأقسام</span></button>`);
      body.append(fab);
      fab.addEventListener("click", () => grid.scrollIntoView({ behavior, block: "start" }));
      new IntersectionObserver(([e]) => body.classList.toggle("nv-fab-show", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(grid);
      onActive((id) => (fab.querySelector(".nv-fab-ic").innerHTML = icon(id)));
      markActive(grid, ".nv-cell");
      watch();
    },

    // ٢. زهرة عائمة: لما تدوس عليها البتلات بتفتح والأقسام حواليها
    flower() {
      const btn = $(`<button class="nv-flower-btn" type="button" aria-expanded="false" aria-label="الأقسام">${flowerSVG}</button>`);
      const n = cats.length;
      const panel = $(`<div class="nv-ring-wrap" role="dialog" aria-label="الأقسام"><div class="nv-ring">
        ${cats.map((c, i) => `<a href="#${c.id}" data-id="${c.id}" class="nv-petal" style="--ang:${(360 / n) * i}deg;--i:${i}"><span class="nv-disc">${icon(c.id)}</span><span class="nv-lbl">${SHORT[c.id]}</span></a>`).join("")}
        <button class="nv-x" type="button" aria-label="قفل">${flowerSVG}</button></div>
        <p class="nv-hint">اختار القسم</p></div>`);
      body.append(panel, btn);
      overlay(panel, btn);
      markActive(panel, ".nv-petal");
      watch();
    },

    // ٣. شريط تحت زي تطبيقات الموبايل، قريب من الصباع
    dock() {
      const dock = $(`<nav class="nv-dock" aria-label="الأقسام"><div class="nv-dock-track">
        ${cats.map((c) => `<a href="#${c.id}" data-id="${c.id}">${icon(c.id)}<span>${SHORT[c.id]}</span></a>`).join("")}</div></nav>`);
      body.append(dock);
      const track = dock.firstElementChild;
      markActive(dock, "a");
      onActive((id) => { const a = dock.querySelector(`[data-id="${id}"]`); track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.clientWidth / 2, behavior }); });
      watch();
    },

    // ٤. زرار "الأقسام" بيفتح فهرس كبير على الشاشة كلها
    sheet() {
      const btn = $(`<button class="nv-pill" type="button" aria-expanded="false"><span class="nv-pill-ic">${icon(cats[0].id)}</span><span class="nv-pill-name">${cats[0].ar}</span><span class="nv-pill-all">كل الأقسام</span></button>`);
      const panel = $(`<div class="nv-sheet" role="dialog" aria-label="كل الأقسام"><div class="nv-sheet-in">
        <button class="nv-x nv-x-text" type="button">قفل</button>
        <ol>${cats.map((c, i) => `<li style="--i:${i}"><a href="#${c.id}" data-id="${c.id}">${icon(c.id)}<span class="nv-s-ar">${c.ar}</span><span class="nv-s-meta"><span lang="en">${c.en}</span><span>${count(c)}</span></span></a></li>`).join("")}</ol>
      </div></div>`);
      body.append(panel, btn);
      overlay(panel, btn);
      markActive(panel, "a");
      onActive((id) => { const c = cats.find((x) => x.id === id); btn.querySelector(".nv-pill-ic").innerHTML = icon(id); btn.querySelector(".nv-pill-name").textContent = c.ar; });
      watch();
    },

    // ٥. أكورديون: كل الأقسام مقفولة، تدوس على القسم يفتح أصنافه
    accordion() {
      document.querySelectorAll(".cat").forEach((s) => {
        const c = cats.find((x) => x.id === s.id);
        const head = s.querySelector(".cat-head");
        const items = s.querySelector(".items");
        items.id = "items-" + c.id;
        head.setAttribute("role", "button");
        head.setAttribute("tabindex", "0");
        head.setAttribute("aria-expanded", "false");
        head.setAttribute("aria-controls", items.id);
        head.prepend($(`<span class="nv-acc-ic">${icon(c.id)}</span>`));
        head.append($(`<span class="nv-acc-meta"><span>${count(c)}</span><svg class="nv-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span>`));
        const toggle = () => {
          const willOpen = !s.classList.contains("open");
          document.querySelectorAll(".cat.open").forEach((o) => { o.classList.remove("open"); o.querySelector(".cat-head").setAttribute("aria-expanded", "false"); });
          if (willOpen) { s.classList.add("open"); head.setAttribute("aria-expanded", "true"); requestAnimationFrame(() => s.scrollIntoView({ behavior, block: "start" })); }
        };
        head.addEventListener("click", toggle);
        head.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle()));
      });
    },

    // ٦. فهرس جانبي زي الأسماء في التليفون: اسحب صباعك عليه
    rail() {
      const rail = $(`<nav class="nv-rail" aria-label="الأقسام">${cats.map((c) => `<a href="#${c.id}" data-id="${c.id}" aria-label="${c.ar}">${icon(c.id)}</a>`).join("")}<span class="nv-bubble" aria-hidden="true"></span></nav>`);
      body.append(rail);
      const bubble = rail.querySelector(".nv-bubble");
      const pick = (y) => {
        const links = [...rail.querySelectorAll("a")];
        const a = links.find((l) => { const r = l.getBoundingClientRect(); return y >= r.top - 3 && y <= r.bottom + 3; });
        if (!a) return;
        const c = cats.find((x) => x.id === a.dataset.id);
        bubble.textContent = c.ar;
        bubble.style.top = a.offsetTop + a.offsetHeight / 2 + "px";
        if (rail.dataset.last !== c.id) { rail.dataset.last = c.id; go(c.id, true); }
      };
      rail.addEventListener("pointerdown", (e) => { e.preventDefault(); rail.setPointerCapture(e.pointerId); rail.classList.add("drag"); pick(e.clientY); });
      rail.addEventListener("pointermove", (e) => rail.classList.contains("drag") && pick(e.clientY));
      const end = () => { rail.classList.remove("drag"); delete rail.dataset.last; };
      rail.addEventListener("pointerup", end);
      rail.addEventListener("pointercancel", end);
      rail.addEventListener("click", (e) => e.preventDefault());
      rail.addEventListener("keydown", (e) => { const a = e.target.closest("a"); if (a && e.key === "Enter") { e.preventDefault(); go(a.dataset.id); } });
      markActive(rail, "a");
      watch();
    },

    // ٧. ستوريز: كل قسم صفحة لوحده، تسحب يمين وشمال
    stories() {
      const bar = $(`<nav class="nv-story" aria-label="الأقسام">
        <div class="nv-segs">${cats.map((c) => `<a href="#${c.id}" data-id="${c.id}" aria-label="${c.ar}"></a>`).join("")}</div>
        <div class="nv-story-row">
          <button type="button" class="nv-step" data-step="-1" aria-label="القسم اللي قبله"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
          <span class="nv-story-ic">${icon(cats[0].id)}</span>
          <span class="nv-story-name">${cats[0].ar}</span>
          <span class="nv-story-n">١ من ${toAr(cats.length)}</span>
          <button type="button" class="nv-step" data-step="1" aria-label="القسم اللي بعده"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
        </div></nav>`);
      hero.after(bar);
      const hint = $(`<p class="nv-swipe-hint">اسحب يمين وشمال عشان تقلّب بين الأقسام</p>`);
      bar.after(hint);
      const show = (id, smooth) => { sec(id).scrollIntoView({ behavior: smooth ? behavior : "auto", block: "nearest", inline: "start" }); };
      bar.addEventListener("click", (e) => {
        const a = e.target.closest("[data-id]");
        const s = e.target.closest("[data-step]");
        if (a) { e.preventDefault(); show(a.dataset.id, true); }
        if (s) { const i = cats.findIndex((c) => c.id === current) + Number(s.dataset.step); if (cats[i]) show(cats[i].id, true); }
      });
      onActive((id) => {
        const i = cats.findIndex((c) => c.id === id);
        bar.querySelectorAll(".nv-segs a").forEach((a, j) => { a.classList.toggle("done", j < i); a.classList.toggle("on", j === i); });
        bar.querySelector(".nv-story-ic").innerHTML = icon(id);
        bar.querySelector(".nv-story-name").textContent = cats[i].ar;
        bar.querySelector(".nv-story-n").textContent = `${toAr(i + 1)} من ${toAr(cats.length)}`;
        bar.querySelector('[data-step="-1"]').disabled = i === 0;
        bar.querySelector('[data-step="1"]').disabled = i === cats.length - 1;
        if (i > 0) hint.classList.add("gone");
      });
      watch(menu, "0px", 0.6);
    }
  };

  (modes[mode] || (() => {}))();
  listeners.forEach((f) => f(current));
})();
