(() => {
  const T = window.TIENDA, P = window.PRODUCTOS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ARMAS = { e: "Espada", f: "Florete", s: "Sable" };
  const GRUPOS = window.CATEGORIAS;

  const precio = (eur) => Math.ceil(eur * T.EUR_USD * (1 + T.MARGEN));
  const usd = (n) => "US$ " + n.toLocaleString("es-AR");
  const costo = (eur) => Math.round(eur * T.EUR_USD); // en dólares
  const ganancia = (eur) => precio(eur) - costo(eur); // en dólares
  const fieTag = (p) => p.fie === undefined ? "" : ` <span class="tag${p.fie ? " tag-fie" : ""}">${p.fie ? "FIE" : "No FIE"}</span>`;
  const fieTxt = (p) => p.fie === undefined ? "" : p.fie ? " (FIE)" : " (no FIE)";
  const conMarca = (p) => p.nombre.includes(p.marca) ? p.nombre : p.nombre + " " + p.marca;
  const armasTxt = (a) => a.length === 3 ? "Espada, florete y sable" : [...a].map((k) => ARMAS[k]).join(" y ");

  /* catálogo */
  const cat = $("[data-catalog]");
  const opcHTML = (p) => {
    const out = [];
    if (p.opc.includes("corte")) out.push(`<select aria-label="Corte" data-o="corte">${/niños/.test(p.nombre) ? "<option>Nene</option><option>Nena</option>" : "<option>Hombre</option><option>Mujer</option>"}</select>`);
    if (p.opc.includes("grip")) out.push(`<select aria-label="Empuñadura" data-o="grip"><option value="empuñadura francesa">Francesa</option><option value="empuñadura anatómica">Anatómica</option></select>`);
    if (p.opc.includes("mano")) out.push(`<select aria-label="Mano" data-o="mano"><option>Diestro</option><option>Zurdo</option></select>`);
    if (p.opc.includes("talle")) out.push(`<input type="text" aria-label="Talle" data-o="talle" placeholder="Talle (ej. ${/niños/.test(p.nombre) ? "140" : /Guante/.test(p.nombre) ? "9" : /Medias|Protector/.test(p.nombre) ? "M" : "48"})">`);
    return out.join("");
  };
  for (const g of GRUPOS) {
    const ord = (a) => "efs".indexOf(a[0]) + (a.length > 1 ? 3 : 0);
    const subN = (p) => p.sub ? window.SUBGRUPOS.indexOf(p.sub) : 0;
    const items = P.filter((p) => p.cat === g).sort((a, b) => subN(a) - subN(b) || ord(a.arma) - ord(b.arma) || a.eur - b.eur);
    if (!items.length) continue;
    const sec = document.createElement("section");
    sec.className = "group";
    sec.dataset.cat = g;
    sec.innerHTML = `<h3 class="group-h">${g}</h3>
      <ul class="grid">${items.map((p, i) => `${p.sub && p.sub !== items[i - 1]?.sub ? `<li class="sub-h" data-sub="${p.sub}"><h4>${p.sub}</h4></li>` : ""}
        <li class="item" data-id="${p.id}" data-arma="${p.arma}"${p.sub ? ` data-sub="${p.sub}"` : ""}>
          <div class="item-img"><img src="img/${p.img}.jpg" alt="${conMarca(p)}" width="800" height="800" loading="lazy"></div>
          <div class="item-body">
            <p class="marca">${p.marca}</p>
            <h4>${p.nombre}${fieTag(p)}</h4>
            <p class="armas">${armasTxt(p.arma)}</p>
            ${p.txt ? `<p class="item-txt">${p.txt}</p>` : ""}
            <p class="price">${usd(precio(p.eur))}${T.MOSTRAR_GANANCIA ? `<span class="gain">Costo ${usd(costo(p.eur))} en ${p.donde} · ganancia ${usd(ganancia(p.eur))}</span>` : ""}</p>
            ${p.opc.length ? `<div class="opts">${opcHTML(p)}</div>` : ""}
            <button type="button" class="add" data-add>Agregar al pedido</button>
          </div>
        </li>`).join("")}</ul>`;
    cat.appendChild(sec);
  }

  const catBox = $("[data-cat-filter]");
  catBox.innerHTML = `<button type="button" class="chip is-on" data-cat="" aria-pressed="true">Todo</button>` +
    GRUPOS.map((g) => `<button type="button" class="chip" data-cat="${g}" aria-pressed="false">${g}</button>`).join("");
  const filtro = { arma: "", cat: "" };
  function aplicar() {
    $$(".item").forEach((it) => it.classList.toggle("is-hidden", !!filtro.arma && !it.dataset.arma.includes(filtro.arma)));
    $$(".sub-h").forEach((h) => h.classList.toggle("is-hidden", !$(`.item[data-sub="${h.dataset.sub}"]:not(.is-hidden)`)));
    $$(".group").forEach((g) => g.classList.toggle("is-hidden", (!!filtro.cat && g.dataset.cat !== filtro.cat) || !$$(".item:not(.is-hidden)", g).length));
  }
  $$(".chip").forEach((c) => c.addEventListener("click", () => {
    const key = "arma" in c.dataset ? "arma" : "cat";
    $$(`.chip[data-${key}]`).forEach((x) => { x.classList.toggle("is-on", x === c); x.setAttribute("aria-pressed", x === c); });
    filtro[key] = c.dataset[key];
    aplicar();
  }));

  /* pedido */
  const KEY = "pedido-esgrima";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter((it) => P.some((p) => p.id === it.id));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const prod = (id) => P.find((x) => x.id === id);

  cat.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const li = b.closest(".item");
    const det = $$("[data-o]", li).map((el) => {
      const v = el.value.trim();
      return el.dataset.o === "talle" ? (v ? "talle " + v : "talle a confirmar") : el.dataset.o === "grip" ? v : v.toLowerCase();
    }).join(", ");
    cart.push({ id: li.dataset.id, det });
    save(); render();
    b.textContent = "Agregado";
    b.classList.add("done");
    setTimeout(() => { b.textContent = "Agregar al pedido"; b.classList.remove("done"); }, 1400);
  });

  const list = $("[data-items]"), send = $("[data-send]"), nameIn = $("[data-name]");
  const total = () => cart.reduce((s, it) => s + precio(prod(it.id).eur), 0);
  function mensaje() {
    const lines = cart.map((it) => {
      const p = prod(it.id);
      return `• ${conMarca(p)}${fieTxt(p)}${it.det ? " (" + it.det + ")" : ""}: ${usd(precio(p.eur))}`;
    });
    const n = nameIn.value.trim();
    return `Hola! ${n ? "Soy " + n + ". " : ""}Quiero hacer este pedido:\n${lines.join("\n")}\nTotal: ${usd(total())}`;
  }
  const setHref = () => { send.href = "https://wa.me/" + T.WHATSAPP + "?text=" + encodeURIComponent(mensaje()); };

  function render() {
    list.innerHTML = cart.map((it, i) => {
      const p = prod(it.id);
      return `<li><span class="n">${p.nombre}${fieTxt(p)}${p.nombre.includes(p.marca) ? "" : ` <small>${p.marca}</small>`}</span><span class="p">${usd(precio(p.eur))}</span><span class="d">${it.det || armasTxt(p.arma)}</span><button type="button" class="rm" data-rm="${i}">Quitar</button></li>`;
    }).join("");
    const tot = total();
    $("[data-empty]").hidden = cart.length > 0;
    $("[data-total]").textContent = usd(tot);
    const gan = cart.reduce((s, it) => s + ganancia(prod(it.id).eur), 0);
    $("[data-total-ars]").textContent = T.MOSTRAR_GANANCIA && tot ? "Ganancia total " + usd(gan) : "";
    $("[data-count]").textContent = cart.length;
    send.setAttribute("aria-disabled", cart.length ? "false" : "true");
    setHref();
    $("[data-cartbar-text]").textContent = `Ver pedido (${cart.length})`;
    $("[data-cartbar-total]").textContent = usd(tot);
    $("[data-cartbar]").classList.toggle("is-on", cart.length > 0);
  }
  list.addEventListener("click", (e) => {
    const r = e.target.closest("[data-rm]");
    if (!r) return;
    cart.splice(+r.dataset.rm, 1); save(); render();
  });
  nameIn.addEventListener("input", setHref);
  send.addEventListener("click", (e) => { if (!cart.length) e.preventDefault(); });

  const panel = $("#pedido"), scrim = $("[data-scrim]");
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    panel.classList.add("is-open"); panel.setAttribute("aria-hidden", "false");
    $(".close", panel).focus();
  }
  function closeCart() {
    scrim.classList.remove("is-on"); setTimeout(() => (scrim.hidden = true), 250);
    panel.classList.remove("is-open"); panel.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("[data-close-cart]").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) closeCart(); });

  $("[data-cartbar]").hidden = false;
  render();
})();
