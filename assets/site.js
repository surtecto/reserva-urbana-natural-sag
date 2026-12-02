// Navegación, animaciones, carruseles, visor de imágenes y fichas de especies.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGINAS = [["index.html", "Inicio"], ["tiempo.html", "Línea de tiempo"], ["mapa.html", "Mapa"], ["datos.html", "Datos de la Reserva"], ["plan.html", "Plan de Manejo"], ["documentos.html", "Documentos"], ["imagenes.html", "Imágenes y videos"]];

(function nav() {
  const aqui = (location.pathname.split("/").pop() || "index.html").replace("visor.html", "documentos.html");
  const n = document.createElement("nav"); n.className = "nav";
  n.innerHTML = `<div class="wrap"><a class="marca" href="index.html"><img src="assets/icono.svg" alt="" width="30" height="30">Las Dos Cañadas</a><div class="tabs">${PAGINAS.map(([h, t]) => `<a href="${h}" class="${h === aqui ? "on" : ""}">${t}</a>`).join("")}</div></div>`;
  document.body.prepend(n);
  const f = document.createElement("footer");
  f.innerHTML = `<div class="wrap"><b>Reserva Urbana Natural «Las Dos Cañadas»</b> · San Andrés de Giles, Provincia de Buenos Aires.<br>Compilación documental del Consejo de Administración de la Reserva Urbana Natural. Realizado por Juan Patricio Addesso, diciembre de 2026. El Plan de Manejo es un documento de trabajo sin aprobación. Datos a verificar: numeración de la Ordenanza 92/21 (citada también como 2418/21) y de los decretos reglamentarios de 2024.</div>`;
  document.body.append(f);
  document.body.insertAdjacentHTML("beforeend", `<div id="luz"><button class="x" aria-label="Cerrar">×</button><div id="luzc"></div><p id="luzt"></p></div><aside id="ficha"><button aria-label="Cerrar">×</button><div class="im"></div><div class="tx"></div></aside>`);
})();

// Revelado al hacer scroll
const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); if (e.target.dataset.cuenta) contar(e.target); } }), { threshold: .12 });
function revelar(r = document) { $$(".rev:not(.in)", r).forEach((el, i) => { el.style.transitionDelay = (i % 6) * 70 + "ms"; obs.observe(el); }); }
function contar(el) { const fin = +el.dataset.cuenta, dec = +(el.dataset.dec || 0), t0 = performance.now(); (function paso(t) { const k = Math.min(1, (t - t0) / 1400), v = fin * (1 - Math.pow(1 - k, 3)); el.textContent = v.toLocaleString("es-AR", { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(paso); })(t0); }

// Carrusel
function carrusel(items, clase = "") { return `<div class="car ${clase}"><button class="fl i" aria-label="Anterior">‹</button><div class="pista">${items.join("")}</div><button class="fl d" aria-label="Siguiente">›</button></div>`; }
function foto(id, pie, carpeta = "img") { return `<figure class="foto" data-img="${carpeta}/${id}.jpg" data-pie="${(pie || "").replace(/"/g, "&quot;")}"><img loading="lazy" src="${carpeta}/${id}.jpg" alt="${(pie || "").replace(/"/g, "&quot;")}"><figcaption>${pie || ""}</figcaption></figure>`; }
document.addEventListener("click", e => {
  const fl = e.target.closest(".car .fl"); if (fl) { const p = $(".pista", fl.parentElement); p.scrollBy({ left: (fl.classList.contains("d") ? 1 : -1) * p.clientWidth * .8, behavior: "smooth" }); return; }
  const im = e.target.closest("[data-img]"); if (im) { abrirLuz(`<img src="${im.dataset.img}" alt="">`, im.dataset.pie); return; }
  const vd = e.target.closest("[data-video]"); if (vd) { abrirLuz(`<video src="${vd.dataset.video}" controls autoplay muted playsinline></video>`, vd.dataset.pie); return; }
  if (e.target.closest("#luz .x") || e.target.id === "luz") cerrarLuz();
  const sp = e.target.closest("[data-sp]"); if (sp) { ficha(sp.dataset.sp); return; }
  if (e.target.closest("#ficha button")) $("#ficha").classList.remove("on");
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { cerrarLuz(); $("#ficha").classList.remove("on"); } });
function abrirLuz(h, t) { $("#luzc").innerHTML = h; $("#luzt").textContent = t || ""; $("#luz").classList.add("on"); }
function cerrarLuz() { $("#luz").classList.remove("on"); $("#luzc").innerHTML = ""; }

// Fichas de especies: foto y descripción desde Wikipedia, dato local desde los documentos.
const cacheWiki = {};
async function wiki(sci) {
  if (cacheWiki[sci]) return cacheWiki[sci];
  let r = {};
  for (const lang of ["es", "en"]) {
    try { const j = await (await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(sci.replace(/ /g, "_"))}`)).json();
      if (j.thumbnail && !r.img) r.img = j.thumbnail.source; if (j.extract && !r.txt && lang === "es") r.txt = j.extract; if (!r.url && j.content_urls) r.url = j.content_urls.desktop.page; if (r.img && r.txt) break; } catch (e) {}
  }
  return cacheWiki[sci] = r;
}
async function ficha(sci) {
  let e = (typeof ESPECIES !== "undefined" ? ESPECIES : []).find(x => x.s === sci); const u = (typeof UNLU !== "undefined" ? UNLU : []).find(x => x.s === sci);
  const av = (typeof AVES !== "undefined" ? AVES : []).find(x => x.w === sci || x.s === sci);
  if (!e && av) e = { n: av.n, s: av.s, o: "fauna", g: "Ave · " + av.f, d: "Registrada en el listado de aves de la zona de San Andrés de Giles (salida con Aves Argentinas)." + (av.w !== av.s ? " En la nomenclatura actual: " + av.w + "." : "") + (av.i ? " Especie introducida." : "") + (av.r ? " Sin registros publicados en Giles; sí en " + av.v.map(c => (typeof PARTIDOS !== "undefined" ? PARTIDOS[c] : c)).join(", ") + " (eBird). Presencia ocasional, a confirmar." : "") };
  if (!e && u) e = { n: u.n || u.s, s: u.s, o: u.o.toLowerCase(), g: u.f, d: "" }; if (!e) e = { n: sci, s: sci, o: "", g: "", d: "" };
  if (av && !e.d.includes("listado de aves")) e = { ...e, d: (e.d ? e.d + " " : "") + "Figura en el listado de aves de la zona de San Andrés de Giles (salida con Aves Argentinas)." };
  if (u) e = { ...e, d: (e.d ? e.d + " " : "") + "Registrada por la UNLu en " + u.e.join(", ") + " de 2022 (" + u.f + ", " + u.o.toLowerCase() + ")." };
  const f = $("#ficha"); $(".im", f).style.backgroundImage = ""; $(".tx", f).innerHTML = `<span class="chip o-${e.o.replace(/ /g, "-")}">${e.o} · ${e.g}</span><h4>${e.n}</h4><i>${e.s}</i><p>${e.d}</p><small>Buscando imagen…</small>`; f.classList.add("on");
  const w = await wiki(sci); if (w.img) $(".im", f).style.backgroundImage = `url(${w.img})`;
  $(".tx small", f).innerHTML = (w.txt ? w.txt.slice(0, 260) + (w.txt.length > 260 ? "… " : " ") : "") + (w.url ? `<a href="${w.url}" target="_blank" rel="noopener">Imagen y texto: Wikipedia</a>` : "Sin imagen disponible.");
}
async function pintarEspecie(el) { const w = await wiki(el.dataset.sp); if (w.img) $(".im", el).style.backgroundImage = `url(${w.img})`; }
// Marca en un texto los nombres de especies conocidas para que abran su ficha.
function marcarEspecies(raiz) {
  if (typeof ESPECIES === "undefined") return;
  const pares = []; ESPECIES.forEach(e => { pares.push([e.s, e.s]); pares.push([e.n.toLowerCase(), e.s]); });
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), nodos = []; while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => { if (n.parentElement.closest("a,button,[data-sp],h1,h2,h3,script,style")) return; let h = n.textContent, ok = false;
    pares.forEach(([k, s]) => { const re = new RegExp("(^|[^\\wáéíóúñ])(" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\wáéíóúñ])", k === s ? "g" : "gi"); if (re.test(h) && !h.includes("data-sp=\"" + s)) { h = h.replace(re, `$1<span class="sp" data-sp="${s}">$2</span>`); ok = true; } });
    if (ok) { const sp = document.createElement("span"); sp.innerHTML = h; n.replaceWith(sp); } });
}
document.addEventListener("DOMContentLoaded", () => revelar());
