(() => {
  const T = window.TIENDA, P = window.PRODUCTOS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ARMAS = { e: "Espada", f: "Florete", s: "Sable" };
  const GRUPOS = {
    "Uniformes": "Chaquetas y pantalones, FIE 800N y 350N.",
    "Protección": "Lo que va debajo de la chaqueta.",
    "Eléctricos": "Lamés y cables.",
    "Guantes y medias": "",
    "Repuestos": "Lo chico que siempre falta.",
  };

  const precio = (eur) => {
    const usd = eur * T.EUR_USD * (1 + T.MARGEN);
    return usd >= 20 ? Math.ceil(usd / 5) * 5 : Math.ceil(usd);
  };
  const usd = (n) => "US$ " + n.toLocaleString("es-AR");
  const armasTxt = (a) => a.length === 3 ? "Las tres armas" : [...a].map((k) => ARMAS[k]).join(" y ");

  /* ---------- catálogo ---------- */
  const cat = $("[data-catalog]");
  const opcHTML = (p) => {
    const kids = /niños/.test(p.nombre);
    const out = [];
    if (p.opc.includes("corte")) out.push(`<select aria-label="Corte" data-o="corte">${kids ? "<option>Nene</option><option>Nena</option>" : "<option>Hombre</option><option>Mujer</option>"}</select>`);
    if (p.opc.includes("mano")) out.push(`<select aria-label="Mano" data-o="mano"><option>Diestro</option><option>Zurdo</option></select>`);
    if (p.opc.includes("talle")) out.push(`<input type="text" aria-label="Talle" data-o="talle" placeholder="Talle (ej. ${kids ? "140" : /Guante/.test(p.nombre) ? "9" : /Medias|Protector/.test(p.nombre) ? "M" : "48"})">`);
    return out.map((h, i, a) => (a.length % 2 && i === a.length - 1) ? h.replace(/^<(\w+)/, '<$1 class="full"') : h).join("");
  };
  for (const g of Object.keys(GRUPOS)) {
    const items = P.filter((p) => p.cat === g);
    const sec = document.createElement("div");
    sec.className = "group";
    sec.dataset.group = g;
    sec.innerHTML = `<div class="group-head rise"><h3>${g}</h3>${GRUPOS[g] ? `<p>${GRUPOS[g]}</p>` : ""}</div>
      <ul class="tags">${items.map((p) => `
        <li class="item rise" data-id="${p.id}" data-arma="${p.arma}">
          <div class="item-plate"><img src="img/${p.img}.jpg" alt="${p.nombre} Allstar" width="800" height="800" loading="lazy"></div>
          <div class="item-body">
            <div class="item-top"><h4>${p.nombre}</h4><span class="price">${usd(precio(p.eur))}</span></div>
            <p class="armas">${armasTxt(p.arma)}</p>
            <p class="item-txt">${p.txt}</p>
            ${p.opc.length ? `<div class="opts">${opcHTML(p)}</div>` : ""}
            <button type="button" class="add" data-add>Sumar a la valija</button>
          </div>
        </li>`).join("")}</ul>`;
    cat.appendChild(sec);
  }

  $$(".chip").forEach((c) => c.addEventListener("click", () => {
    $$(".chip").forEach((x) => x.classList.toggle("is-on", x === c));
    const a = c.dataset.arma;
    $$(".item").forEach((it) => it.classList.toggle("is-hidden", !!a && !it.dataset.arma.includes(a)));
    $$(".group").forEach((g) => g.classList.toggle("is-hidden", !$$(".item:not(.is-hidden)", g).length));
    $$(".item:not(.is-hidden), .group-head").forEach((el) => el.classList.add("in"));
  }));

  /* ---------- la valija ---------- */
  const KEY = "valija-toribio";
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };

  cat.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const li = b.closest(".item");
    const p = P.find((x) => x.id === li.dataset.id);
    const det = $$("[data-o]", li).map((el) => {
      const v = el.value.trim();
      return el.dataset.o === "talle" ? (v ? "talle " + v : "talle a confirmar") : v.toLowerCase();
    }).join(", ");
    bag.push({ id: p.id, det });
    save(); render();
    b.textContent = "Sumado a la valija";
    b.classList.add("done");
    setTimeout(() => { b.textContent = "Sumar otro"; b.classList.remove("done"); }, 1400);
    const c = $("[data-count]");
    c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  });

  const list = $("[data-items]"), send = $("[data-send]"), nameIn = $("[data-name]");
  function mensaje() {
    const lines = bag.map((it) => {
      const p = P.find((x) => x.id === it.id);
      return `• ${p.nombre}${it.det ? " (" + it.det + ")" : ""}: ${usd(precio(p.eur))}`;
    });
    const tot = total();
    const n = nameIn.value.trim();
    return `Hola Toribio! ${n ? "Soy " + n + ". " : ""}Quiero esto de la valija:\n${lines.join("\n")}\nTotal: ${usd(tot)}`;
  }
  const total = () => bag.reduce((s, it) => s + precio(P.find((x) => x.id === it.id).eur), 0);

  function render() {
    list.innerHTML = bag.map((it, i) => {
      const p = P.find((x) => x.id === it.id);
      return `<li><span class="n">${p.nombre}</span><span class="p">${usd(precio(p.eur))}</span><span class="d">${it.det || armasTxt(p.arma)}</span><button type="button" class="rm" data-rm="${i}">Sacar</button></li>`;
    }).join("");
    const tot = total();
    $("[data-empty]").hidden = bag.length > 0;
    $("[data-total]").textContent = usd(tot);
    $("[data-total-ars]").textContent = tot ? "≈ $ " + (Math.round(tot * T.ARS_USD / 1000) * 1000).toLocaleString("es-AR") + " a $" + T.ARS_USD.toLocaleString("es-AR") : "";
    $("[data-count]").textContent = bag.length;
    send.setAttribute("aria-disabled", bag.length ? "false" : "true");
    send.href = "https://wa.me/" + T.WHATSAPP + "?text=" + encodeURIComponent(mensaje());
    $("[data-bagbar-text]").textContent = `Mi valija (${bag.length})`;
    $("[data-bagbar-total]").textContent = usd(tot);
    updateBagbar();
  }
  list.addEventListener("click", (e) => {
    const r = e.target.closest("[data-rm]");
    if (!r) return;
    bag.splice(+r.dataset.rm, 1); save(); render();
  });
  nameIn.addEventListener("input", () => { send.href = "https://wa.me/" + T.WHATSAPP + "?text=" + encodeURIComponent(mensaje()); });

  const panel = $("#valija"), scrim = $("[data-scrim]");
  let lastFocus = null;
  function openBag() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    panel.classList.add("is-open"); panel.setAttribute("aria-hidden", "false");
    $(".close", panel).focus();
  }
  function closeBag() {
    scrim.classList.remove("is-on"); setTimeout(() => (scrim.hidden = true), 300);
    panel.classList.remove("is-open"); panel.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-bag]").forEach((b) => b.addEventListener("click", openBag));
  $("[data-close-bag]").addEventListener("click", closeBag);
  scrim.addEventListener("click", closeBag);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) closeBag(); });

  /* barra de abajo en el celu, cuando hay algo en la valija */
  const bagbar = $("[data-bagbar]");
  bagbar.hidden = false;
  function updateBagbar() {
    const show = bag.length > 0 && window.innerWidth < 861 && window.scrollY > window.innerHeight * 0.6;
    bagbar.classList.toggle("is-on", show);
  }

  /* barra superior sólida al bajar */
  const bar = $(".bar");
  const onScroll = () => { bar.classList.toggle("is-solid", window.scrollY > window.innerHeight - 80); updateBagbar(); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateBagbar);
  onScroll();

  /* cuenta regresiva al vuelo */
  const cd = $("[data-countdown]");
  const dias = Math.ceil((new Date(T.VUELO + "T12:00:00-03:00") - new Date()) / 864e5);
  cd.textContent = dias > 1 ? `faltan ${dias} días` : dias === 1 ? "es mañana" : "ya llegó";

  /* entradas escalonadas */
  const moments = $$(".moments li, .catalog-head > *, .other > *, .faq h2, .faq details, .how h2");
  moments.forEach((el) => el.classList.add("rise"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const sib = [...en.target.parentElement.children].filter((x) => x.classList.contains("rise"));
      const i = Math.max(0, sib.indexOf(en.target));
      en.target.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".rise").forEach((el) => io.observe(el));

  render();
})();
