// يبني المنيو من MENU في الصفحة. كل تصميم بيلبّسه بالـCSS بتاعه.
(function () {
  const M = window.MENU;
  const opts = Object.assign({ arabicDigits: false, logo: "assets/logo-brown.png", bloom: true }, window.MENU_OPTS || {});

  const toAr = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const num = (n) => (opts.arabicDigits ? toAr(n) : String(n));

  const petal = "M0,0 C-36,-16 -40,-62 0,-88 C40,-62 36,-16 0,0Z";
  const bloomSVG = `
    <svg class="bloom" viewBox="-100 -100 200 200" aria-hidden="true">
      ${[0, 1, 2, 3, 4].map((i) => `<path class="petal" style="--a:${i * 72}deg;--d:${i * 90}ms" d="${petal}"/>`).join("")}
      <g class="core">
        <circle r="15"/>
        <circle r="10" class="core-ring"/>
        ${Array.from({ length: 12 }, (_, i) => `<line class="ray" x1="0" y1="-17" x2="0" y2="-30" transform="rotate(${i * 30})"/>`).join("")}
      </g>
    </svg>`;

  const price = (ps) =>
    ps.map((p) => `<b>${num(p)}</b>`).join('<i class="sep">/</i>');

  const html = `
    <header class="hero">
      ${opts.bloom ? bloomSVG : ""}
      <h1 class="logo"><img src="${opts.logo}" alt="${M.nameEn} ${M.nameAr}"></h1>
      <p class="tagline">${opts.tagline || "منيو المشروبات والحلو"}</p>
    </header>
    <nav class="tabs" aria-label="أقسام المنيو">
      <div class="tabs-track">
        ${M.categories.map((c) => `<a href="#${c.id}" data-id="${c.id}"><span class="t-ar">${c.ar}</span><span class="t-en">${c.en}</span></a>`).join("")}
      </div>
    </nav>
    <main class="menu">
      ${M.categories
        .map(
          (c, ci) => `
        <section class="cat cat-${c.id}" id="${c.id}" style="--ci:${ci}">
          <header class="cat-head">
            <h2>${c.ar}</h2>
            <p class="cat-en" lang="en">${c.en}</p>
          </header>
          <ul class="items">
            ${c.items
              .map(
                (it) => `
              <li class="item${it.prices.length > 1 ? " multi" : ""}">
                <span class="nm"><span class="name">${it.name}</span>${it.desc ? `<span class="desc">${it.desc}</span>` : ""}</span>
                <span class="lead" aria-hidden="true"></span>
                <span class="price">${price(it.prices)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>`
        )
        .join("")}
    </main>
    <footer class="foot">
      <img src="${opts.flower || "assets/flower-brown.png"}" alt="" class="foot-flower">
      <p>الأسعار بالجنيه المصري</p>
      ${M.phone ? `<a class="foot-phone" href="tel:+2${M.phone}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-1.9 1.4a11 11 0 0 0 6.4 6.4l1.4-1.9 4 1.4v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"/></svg><span dir="ltr">${M.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1 $2 $3")}</span></a>` : ""}
    </footer>`;

  document.getElementById("app").innerHTML = html;

  // تمييز القسم الحالي في الشريط
  const links = [...document.querySelectorAll(".tabs a")];
  const track = document.querySelector(".tabs-track");
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.id === id;
      a.classList.toggle("on", on);
      if (on) {
        const r = a.getBoundingClientRect(), tr = track.getBoundingClientRect();
        if (r.left < tr.left || r.right > tr.right)
          track.scrollTo({ left: a.offsetLeft - tr.width / 2 + r.width / 2, behavior: "smooth" });
      }
    });
  };
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: "-30% 0px -65% 0px" }
  );
  document.querySelectorAll(".cat").forEach((s) => io.observe(s));
  setActive(M.categories[0].id);

  // أفكار الزراير البديلة: بتتحمّل بس لو الرابط فيه ?nav=
  if (new URLSearchParams(location.search).get("nav") || window.MENU_NAV) {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "nav.css";
    document.head.append(css);
    const js = document.createElement("script");
    js.src = "nav.js";
    document.body.append(js);
  }

  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
})();
