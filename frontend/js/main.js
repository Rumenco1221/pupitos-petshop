/* =========================================================
   PUPITOS — JavaScript principal (sirve para las 2 páginas)
   Conceptos que practicás acá:
   - DOM (querySelector, createElement, innerHTML)
   - Eventos (click, input, submit, keydown)
   - Funciones flecha, template strings, destructuring
   - Asincronía: async/await + fetch a una API
   - localStorage con manejo de errores (try/catch)
   - IntersectionObserver para animar al hacer scroll
   ========================================================= */

// ---------- 0. Utilidades ----------
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const pesos = (n) => "$" + Number(n).toLocaleString("es-AR");

// Guardado seguro: si el navegador bloquea localStorage, la web sigue andando.
const memoria = {
  leer(clave, porDefecto) {
    try { return JSON.parse(localStorage.getItem(clave)) ?? porDefecto; } catch { return porDefecto; }
  },
  guardar(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* sin almacenamiento: seguimos en memoria */ }
  }
};

// Pide datos al backend Flask; si no responde, usa DATOS_LOCALES (js/data.js).
async function obtener(recurso) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    const r = await fetch(`/api/${recurso}`, { signal: ctrl.signal });
    clearTimeout(t);
    if (!r.ok || !r.headers.get("content-type")?.includes("json")) throw new Error("sin API");
    return await r.json();
  } catch {
    return DATOS_LOCALES[recurso];
  }
}

// Envía datos al backend; si no hay backend, guarda localmente.
async function enviar(recurso, datos) {
  try {
    const r = await fetch(`/api/${recurso}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos)
    });
    if (!r.ok) throw new Error();
    return await r.json();
  } catch {
    const lista = memoria.leer(`pupitos_${recurso}`, []);
    const nuevo = { id: Date.now(), ...datos };
    lista.push(nuevo);
    memoria.guardar(`pupitos_${recurso}`, lista);
    return nuevo;
  }
}

function toast(texto) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
  t.textContent = texto;
  t.classList.add("visible");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("visible"), 2600);
}

function confeti(cantidad = 60) {
  const colores = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#9b5de5", "#f15bb5"];
  for (let i = 0; i < cantidad; i++) {
    const c = document.createElement("div");
    c.className = "confeti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colores[i % colores.length];
    c.style.animationDuration = 1.8 + Math.random() * 2 + "s";
    c.style.borderRadius = Math.random() > .5 ? "50%" : "3px";
    document.body.append(c);
    setTimeout(() => c.remove(), 4200);
  }
}

// ---------- 1. Dibujo de salchicha en SVG (ilustración original) ----------
// Se usa como imagen de respaldo si todavía no pusiste fotos reales.
function perritoSVG({ cuerpo, oreja, fuego, manchas }, id = Math.random().toString(36).slice(2)) {
  const clip = `cuerpo-${id}`;
  const motas = manchas ? [
    [70, 72, 14], [110, 95, 10], [150, 70, 16], [185, 100, 9], [95, 66, 7], [232, 48, 9], [130, 110, 7], [60, 100, 8]
  ].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .75}" fill="${manchas}" opacity=".85"/>`).join("") : "";
  const tostado = fuego ? `
      <ellipse cx="262" cy="80" rx="24" ry="13" fill="${fuego}"/>
      <circle cx="236" cy="42" r="4" fill="${fuego}"/>
      <rect x="57" y="128" width="16" height="10" rx="4" fill="${fuego}"/>
      <rect x="87" y="128" width="16" height="10" rx="4" fill="${fuego}"/>
      <rect x="172" y="128" width="16" height="10" rx="4" fill="${fuego}"/>
      <rect x="197" y="128" width="16" height="10" rx="4" fill="${fuego}"/>` : "";
  return `
  <svg viewBox="0 0 310 160" role="img" aria-label="Ilustración de un perrito salchicha">
    <defs><clipPath id="${clip}">
      <rect x="40" y="58" width="175" height="62" rx="31"/><circle cx="226" cy="62" r="36"/>
    </clipPath></defs>
    <ellipse cx="150" cy="150" rx="120" ry="7" fill="rgba(0,0,0,.12)"/>
    <path class="cola" d="M45 82 Q15 70 18 40" stroke="${cuerpo}" stroke-width="11" fill="none" stroke-linecap="round"/>
    <rect x="55" y="100" width="20" height="40" rx="9" fill="${cuerpo}"/>
    <rect x="85" y="100" width="20" height="40" rx="9" fill="${cuerpo}"/>
    <rect x="170" y="100" width="20" height="40" rx="9" fill="${cuerpo}"/>
    <rect x="195" y="100" width="20" height="40" rx="9" fill="${cuerpo}"/>
    <g clip-path="url(#${clip})">
      <rect x="40" y="58" width="175" height="62" rx="31" fill="${cuerpo}"/>
      <circle cx="226" cy="62" r="36" fill="${cuerpo}"/>
      ${motas}
    </g>
    <ellipse cx="262" cy="74" rx="27" ry="17" fill="${cuerpo}"/>
    ${tostado}
    <rect x="196" y="78" width="30" height="9" rx="4" fill="#ff6b6b" transform="rotate(-62 211 82)"/>
    <circle cx="203" cy="99" r="6" fill="#ffd93d" stroke="#2b2240" stroke-width="2"/>
    <ellipse cx="207" cy="78" rx="15" ry="33" fill="${oreja}" transform="rotate(14 207 78)"/>
    <circle cx="240" cy="52" r="6" fill="#2b2240"/><circle cx="242" cy="50" r="2" fill="#fff"/>
    <circle cx="287" cy="68" r="8" fill="#2b2240"/>
    <path d="M268 86 Q276 93 284 86" stroke="#2b2240" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="276" cy="93" rx="5" ry="6" fill="#ff8fab"/>
  </svg>`;
}

const textoEdad = (dias) => dias < 90 ? `${dias} días` : dias >= 365 ? `${Math.round(dias / 365)} año` : `${Math.round(dias / 30)} meses`;

// ---------- 2. Navegación, menú móvil y año ----------
function iniciarNav() {
  $(".nav__burger")?.addEventListener("click", () => $(".nav__links").classList.toggle("abierto"));
  $$(".anio").forEach(e => (e.textContent = new Date().getFullYear()));
}

// ---------- 3. Animación al hacer scroll ----------
function iniciarRevelar() {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: .15 });
  $$(".revelar").forEach(el => obs.observe(el));
}

// ---------- 4. CARRUSEL de cachorros ----------
async function iniciarCarrusel() {
  const pista = $("#pista");
  if (!pista) return;
  const cachorros = await obtener("cachorros");
  let actual = 0;
  let auto;

  pista.innerHTML = cachorros.map((c) => `
    <article class="slide" aria-roledescription="diapositiva">
      <div class="slide__foto" style="background:${c.fondo}">
        <img src="${c.foto}" alt="Foto de ${c.nombre}, salchicha ${c.color.toLowerCase()} de ${textoEdad(c.edad_dias)}"
             data-perro='${JSON.stringify(c.perro)}' data-id="${c.id}">
      </div>
      <div class="slide__info">
        <span class="etiqueta">Cachorro #${c.id}</span>
        <h3>${c.nombre} ${c.sexo === "Hembra" ? "♀" : "♂"}</h3>
        <div class="chips">
          <span class="chip chip--edad">🎂 ${textoEdad(c.edad_dias)}</span>
          <span class="chip chip--color">🎨 ${c.color}</span>
          <span class="chip chip--estado">💚 ${c.estado}</span>
        </div>
        <p>${c.descripcion}</p>
        <div><a class="btn btn--coral btn--chico" href="#contacto" data-nombre="${c.nombre}">Quiero conocer a ${c.nombre} 💌</a></div>
      </div>
    </article>`).join("");

  // Si la foto no existe todavía, la reemplazamos por la ilustración SVG.
  $$("img[data-perro]", pista).forEach(img => {
    const aIlustracion = () => { img.outerHTML = perritoSVG(JSON.parse(img.dataset.perro), img.dataset.id); };
    if (img.complete && img.naturalWidth === 0) aIlustracion();
    else img.addEventListener("error", aIlustracion, { once: true });
  });

  const puntos = $("#puntos");
  puntos.innerHTML = cachorros.map((c, i) => `<button class="punto" aria-label="Ver a ${c.nombre}" data-i="${i}"></button>`).join("");

  const ir = (i) => {
    actual = (i + cachorros.length) % cachorros.length;
    pista.style.transform = `translateX(-${actual * 100}%)`;
    $$(".punto", puntos).forEach((p, k) => p.classList.toggle("activo", k === actual));
  };
  const reiniciarAuto = () => { clearInterval(auto); auto = setInterval(() => ir(actual + 1), 5000); };

  $("#ant").addEventListener("click", () => { ir(actual - 1); reiniciarAuto(); });
  $("#sig").addEventListener("click", () => { ir(actual + 1); reiniciarAuto(); });
  puntos.addEventListener("click", (e) => { if (e.target.dataset.i) { ir(+e.target.dataset.i); reiniciarAuto(); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") ir(actual + 1);
    if (e.key === "ArrowLeft") ir(actual - 1);
  });
  // Deslizar con el dedo en el celular
  let x0 = null;
  pista.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  pista.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
    x0 = null; reiniciarAuto();
  });
  $(".carrusel").addEventListener("mouseenter", () => clearInterval(auto));
  $(".carrusel").addEventListener("mouseleave", reiniciarAuto);

  $$("[data-nombre]", pista).forEach(a => a.addEventListener("click", () => {
    const m = $("#mensaje"); if (m) m.value = `¡Hola! Quiero conocer a ${a.dataset.nombre} 🐶`;
  }));

  ir(0); reiniciarAuto();
}

// ---------- 5. Ilustración del hero ----------
function iniciarHero() {
  // Presentación de fotos de Frodo: cambia cada 3,5 segundos
  const fotos = $$("#frodo img");
  let k = 0;
  if (fotos.length > 1) setInterval(() => {
    fotos[k].classList.remove("activa");
    k = (k + 1) % fotos.length;
    fotos[k].classList.add("activa");
  }, 3500);
  const caja = $("#perroHero");
  if (caja) caja.innerHTML = perritoSVG({ cuerpo: "#3a3a3a", fuego: "#d98e3f", oreja: "#262626", manchas: "#c9c9c9" }, "hero");
}

// ---------- 5b. Galería con visor + créditos ----------
function iniciarGaleria() {
  const g = $("#galeria");
  if (g) {
    const textos = ["Mirada que derrite", "Pelo largo, corazón grande", "Hermanitos jugando", "Modo manta activado", "Arlequín plateado", "Un añito de travesuras", "Ojitos de cachorro", "Siesta en la vereda"];
    g.innerHTML = textos.map((t, i) => `
      <figure class="foto"><img src="images/galeria/g${i + 1}.jpg" alt="${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join("");
    const visor = $("#visor");
    g.addEventListener("click", (e) => {
      const img = e.target.closest(".foto")?.querySelector("img");
      if (!img) return;
      $("img", visor).src = img.src; $("img", visor).alt = img.alt; visor.classList.add("abierto");
    });
    visor.addEventListener("click", () => visor.classList.remove("abierto"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") visor.classList.remove("abierto"); });
  }
  const lista = $("#listaCreditos");
  if (lista) lista.innerHTML = DATOS_LOCALES.creditos.map(c =>
    `<li>${c.foto}: <a href="${c.url}" target="_blank" rel="noopener">${c.autor}</a> · ${c.licencia}</li>`).join("");
}

// ---------- 6. Campaña: cuenta regresiva, cupones, newsletter ----------
function iniciarCampana() {
  const cuenta = $("#cuenta");
  if (cuenta) {
    const hoy = new Date();
    const fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 1); // fin de mes = fin de campaña
    const tick = () => {
      const ms = Math.max(0, fin - new Date());
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      cuenta.innerHTML = [["Días", d], ["Horas", h], ["Min", m], ["Seg", s]]
        .map(([t, v]) => `<div><b>${String(v).padStart(2, "0")}</b>${t}</div>`).join("");
    };
    tick(); setInterval(tick, 1000);
  }

  $$(".promo__codigo").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.codigo); toast(`Código ${b.dataset.codigo} copiado 📋`); }
    catch { toast(`Tu código es: ${b.dataset.codigo}`); }
  }));

  $("#formNews")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#emailNews").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Revisá tu email 🙏");
    await enviar("newsletter", { email });
    e.target.reset(); confeti(); toast("¡Bienvenida/o a la Salchi-Familia! 🎉 Revisá tu correo.");
  });
}

// ---------- 7. Contadores animados ----------
function iniciarContadores() {
  const obs = new IntersectionObserver((ents) => ents.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, meta = +el.dataset.meta; let n = 0;
    const paso = () => { n += Math.ceil(meta / 30); el.textContent = Math.min(n, meta); if (n < meta) requestAnimationFrame(paso); };
    paso(); obs.unobserve(el);
  }), { threshold: .6 });
  $$("[data-meta]").forEach(el => obs.observe(el));
}

// ---------- 8. Tarjetas de cuidados (abrir/cerrar) ----------
function iniciarCuidados() {
  $$(".cuidado").forEach(c => c.addEventListener("click", () => {
    c.classList.toggle("abierto");
    $(".cuidado__toggle", c).textContent = c.classList.contains("abierto") ? "Cerrar ▲" : "Leer más ▼";
  }));
}

// ---------- 9. Formulario de contacto (home) ----------
function iniciarContacto() {
  $("#formContacto")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    await enviar("consultas", datos);
    e.target.reset(); confeti(40);
    toast(`¡Gracias ${datos.nombre}! Te escribimos en menos de 24 h 💌`);
  });
}

// ---------- 10. Peluquería: filtros + turnos ----------
async function iniciarPeluqueria() {
  const grilla = $("#grillaServicios");
  if (!grilla) return;
  const servicios = await obtener("servicios");

  const pintar = (cat) => {
    const lista = cat === "todos" ? servicios : servicios.filter(s => s.categoria === cat);
    grilla.innerHTML = lista.map(s => `
      <article class="servicio">
        <div class="servicio__cabeza" style="background:${s.color}">${s.icono}</div>
        <div class="servicio__cuerpo">
          <h3>${s.nombre}</h3>
          <p>${s.descripcion}</p>
          <div class="servicio__meta">
            <div><div class="servicio__precio">${pesos(s.precio)}</div><small>⏱ ${s.minutos} min</small></div>
            <button class="btn btn--chico" data-servicio="${s.id}">Reservar</button>
          </div>
        </div>
      </article>`).join("");
  };
  pintar("todos");

  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => x.classList.remove("activo"));
    t.classList.add("activo"); pintar(t.dataset.cat);
  }));

  const select = $("#servicio");
  select.innerHTML = servicios.map(s => `<option value="${s.id}">${s.icono} ${s.nombre} — ${pesos(s.precio)}</option>`).join("");
  grilla.addEventListener("click", (e) => {
    const id = e.target.dataset.servicio;
    if (!id) return;
    select.value = id;
    $("#turnos").scrollIntoView({ behavior: "smooth" });
  });

  // Fecha mínima = mañana; no abrimos domingos
  const fecha = $("#fecha");
  const manana = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  fecha.min = manana;

  const lista = $("#misTurnos");
  const pintarTurnos = () => {
    const turnos = memoria.leer("pupitos_turnos", []);
    lista.innerHTML = turnos.length
      ? turnos.slice(-5).reverse().map(t => `<li>🐶 <b>${t.mascota}</b> · ${t.servicio_nombre} · ${t.fecha} ${t.hora} h</li>`).join("")
      : "<li>Todavía no reservaste turnos. ¡El primero tiene 20% OFF con el código SALCHIAMOR!</li>";
  };
  pintarTurnos();

  $("#formTurno").addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (new Date(d.fecha + "T12:00").getDay() === 0) return toast("Los domingos descansamos 😴 Elegí otro día");
    d.servicio_nombre = servicios.find(s => s.id == d.servicio_id)?.nombre ?? "Servicio";
    const r = await enviar("turnos", d);
    // Guardamos también localmente para mostrarlo en "Mis turnos"
    if (!r.local) { const ts = memoria.leer("pupitos_turnos", []); if (!ts.some(t => t.id === r.id)) { ts.push({ ...d, id: r.id }); memoria.guardar("pupitos_turnos", ts); } }
    pintarTurnos();
    const ok = $("#turnoOk");
    ok.textContent = `✅ ¡Listo! Turno para ${d.mascota} el ${d.fecha} a las ${d.hora} h. Te confirmamos por WhatsApp.`;
    ok.classList.add("visible");
    e.target.reset(); confeti(50);
  });
}

// ---------- 11. Alimentos: selector por edad + productos ----------
async function iniciarAlimentos() {
  const contenedor = $("#productos");
  if (!contenedor) return;
  const productos = await obtener("productos");

  contenedor.innerHTML = productos.map(p => `
    <article class="producto" data-etapa="${p.etapa}">
      <div class="bolsa" style="background:linear-gradient(160deg, ${p.color1}, ${p.color2})">
        <div><small>${p.tipo} · ${p.edad}</small><span>${p.nombre.replace("Royal Canin ", "")}</span><small>exclusivo raza salchicha</small></div>
      </div>
      <h3>${p.nombre}</h3>
      <ul>${p.beneficios.map(b => `<li>${b}</li>`).join("")}</ul>
      <div class="producto__pie">
        <span class="precio">${pesos(p.precio)}</span>
        <button class="btn btn--coral btn--chico" data-agregar="${p.id}">Agregar 🛒</button>
      </div>
    </article>`).join("");

  const comp = $("#complementos");
  if (comp) comp.innerHTML = DATOS_LOCALES.complementos.map(c => `
    <article class="producto">
      <div style="font-size:3rem">${c.icono}</div><h3>${c.nombre}</h3>
      <div class="producto__pie"><span class="precio">${pesos(c.precio)}</span>
      <button class="btn btn--chico" data-agregar="${c.id}">Agregar 🛒</button></div>
    </article>`).join("");

  // Selector de edad → recomendación
  const rango = $("#edadMeses"), salida = $("#recomendacion"), etiqueta = $("#edadTexto");
  const recomendar = () => {
    const m = +rango.value;
    etiqueta.textContent = m < 12 ? `${m} ${m === 1 ? "mes" : "meses"}` : `${(m / 12).toFixed(m % 12 ? 1 : 0)} años`;
    let html, etapa;
    if (m < 2) { etapa = null; html = `<b>Todavía es bebé 🍼</b><p>Hasta los 2 meses se alimenta con su mamá. El cambio a alimento sólido lo indica el veterinario.</p>`; }
    else if (m < 10) { etapa = "Cachorro"; html = `<b>Royal Canin Dachshund Puppy</b><p>Pensado para salchichas en crecimiento, hasta los 10 meses. Seguí la tabla de raciones del envase según su edad y peso adulto esperado.</p>`; }
    else { etapa = "Adulto"; html = `<b>Royal Canin Dachshund Adult</b><p>Desde los 10 meses. Ayuda a mantener el peso ideal: ¡clave para proteger su columna!</p>`; }
    salida.innerHTML = html;
    $$(".producto[data-etapa]").forEach(p => (p.style.outline = p.dataset.etapa === etapa ? "5px solid #ffd93d" : "none"));
  };
  rango.addEventListener("input", recomendar); recomendar();

  window.__catalogo = [...productos, ...DATOS_LOCALES.complementos];
}

// ---------- 12. Carrito ----------
function iniciarCarrito() {
  const panel = $(".carrito");
  if (!panel) return;
  let carrito = memoria.leer("pupitos_carrito", []);
  const velo = $(".velo");

  const pintar = () => {
    $$(".burbuja").forEach(b => (b.textContent = carrito.reduce((a, i) => a + i.cant, 0)));
    $(".carrito__items").innerHTML = carrito.length
      ? carrito.map(i => `<div class="item"><span>${i.nombre}<br><small>${i.cant} × ${pesos(i.precio)}</small></span>
          <button data-quitar="${i.id}" aria-label="Quitar">−</button></div>`).join("")
      : "<p>Tu carrito está vacío 🐾</p>";
    $("#total").textContent = pesos(carrito.reduce((a, i) => a + i.precio * i.cant, 0));
    memoria.guardar("pupitos_carrito", carrito);
  };
  const abrir = (si) => { panel.classList.toggle("abierto", si); velo.classList.toggle("visible", si); };

  $$(".nav__carrito").forEach(b => b.addEventListener("click", () => abrir(true)));
  $(".cerrar", panel).addEventListener("click", () => abrir(false));
  velo.addEventListener("click", () => abrir(false));

  document.addEventListener("click", (e) => {
    const id = e.target.dataset?.agregar;
    if (id) {
      const prod = (window.__catalogo || []).find(p => p.id == id);
      if (!prod) return;
      const ya = carrito.find(i => i.id == id);
      ya ? ya.cant++ : carrito.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, cant: 1 });
      pintar(); toast(`${prod.nombre} agregado 🛒`); confeti(20);
    }
    const q = e.target.dataset?.quitar;
    if (q) {
      const it = carrito.find(i => i.id == q);
      if (it && --it.cant <= 0) carrito = carrito.filter(i => i.id != q);
      pintar();
    }
  });

  $("#finalizar").addEventListener("click", () => {
    if (!carrito.length) return toast("Agregá algo primero 🐶");
    const texto = encodeURIComponent("¡Hola Pupitos! Quiero pedir:\n" + carrito.map(i => `• ${i.cant} × ${i.nombre}`).join("\n"));
    window.open(`https://wa.me/?text=${texto}`, "_blank", "noopener");
  });
  pintar();
}

// ---------- 13. Botones fluorescentes ----------
// Cada clic pinta el botón con el siguiente color neón y lanza chispitas.
function iniciarNeon() {
  const neones = ["#39ff14", "#ff2bd6", "#00f0ff", "#fffb00", "#ff5e3a", "#b026ff", "#ff9f00"];
  let n = 0;
  const botones = ".btn, .promo__codigo, .tab, .nav__carrito, .carrusel__flecha, .nav__links a, .autora__links a, .cerrar";
  document.addEventListener("click", (e) => {
    const b = e.target.closest(botones);
    if (!b) return;
    const color = neones[n++ % neones.length];
    // En las pestañas solo brilla la elegida, así se sigue viendo cuál está activa
    if (b.classList.contains("tab")) $$(".tab.neon").forEach(t => t.classList.remove("neon"));
    b.style.setProperty("--neon", color);
    b.classList.add("neon");
    b.classList.remove("neon-flash"); void b.offsetWidth; b.classList.add("neon-flash");
    for (let i = 0; i < 10; i++) {
      const c = document.createElement("span");
      const ang = (Math.PI * 2 * i) / 10, dist = 30 + Math.random() * 30;
      c.className = "chispa";
      c.style.cssText = `left:${e.clientX - 5}px;top:${e.clientY - 5}px;background:${color};box-shadow:0 0 8px ${color};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px`;
      document.body.append(c);
      setTimeout(() => c.remove(), 750);
    }
  });
}

// ---------- Arranque ----------
document.addEventListener("DOMContentLoaded", () => {
  iniciarNav();
  iniciarNeon();
  iniciarHero();
  iniciarCarrusel();
  iniciarGaleria();
  iniciarCampana();
  iniciarContadores();
  iniciarCuidados();
  iniciarContacto();
  iniciarPeluqueria();
  iniciarAlimentos().then(iniciarCarrito);
  iniciarRevelar();
});
