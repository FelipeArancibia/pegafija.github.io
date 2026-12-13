/* ==========================================================
   Componentes de UI (plantillas HTML) + utilidades
   ========================================================== */
window.UI = (function () {
  const textBtn = () => `<button class="textsize" type="button" data-textsize aria-pressed="${Pref.big()}" aria-label="Texto grande"><span aria-hidden="true">A<small>a</small></span></button>`;

  const logo = (cls = "logo") => `<div class="logo-group">${textBtn()}<img class="${cls}" src="assets/img/logo.png" alt="PegaFija" /></div>`;

  const backBtn = () => `<button class="back" type="button" data-back aria-label="Volver">${Icon("arrowLeft", 26)}</button>`;

  const logoutBtn = () => `<button class="logout" type="button" data-logout>Cerrar sesión</button>`;

  /* Estructura estándar de una pantalla.
     opts: { back, logo, progress(0-100), status:{kind,icon,text}, body, footer, footerRow, bodyClass } */
  function screen(opts) {
    const o = Object.assign({ back: true, logo: true }, opts);
    const top = (o.back || o.logo)
      ? `<header class="screen__top">${o.back ? backBtn() : o.logout ? logoutBtn() : "<span></span>"}${o.logo ? logo() : ""}</header>`
      : "";
    const progress = o.progress != null
      ? `<div class="progress" role="progressbar" aria-label="Avance del registro" aria-valuenow="${o.progress}" aria-valuemin="0" aria-valuemax="100"><div class="progress__fill" style="width:${o.progress}%"></div></div>`
      : "";
    const status = o.status
      ? `<div class="status status--${o.status.kind}">${Icon(o.status.icon, 16)}<span>${o.status.text}</span></div>`
      : "";
    const footer = o.footer
      ? `<footer class="screen__footer ${o.footerRow ? "screen__footer--row" : ""}">${o.footer}</footer>`
      : "";
    return `<section class="screen">${top}${progress}${status}
      <div class="screen__body ${o.bodyClass || ""}">${o.body || ""}</div>${footer}</section>`;
  }

  /* Campo de texto con icono. */
  function field({ id, icon, placeholder, type = "text", value = "", name, inputmode, autocomplete, multi = false, extra = "" }) {
    const input = multi
      ? `<textarea class="field__input" id="${id}" name="pf-${name || id}" rows="2" placeholder="${placeholder}" autocomplete="off" autocorrect="off" spellcheck="false" ${extra}>${esc(value)}</textarea>`
      : `<input class="field__input" id="${id}" name="pf-${name || id}" type="${type}" placeholder="${placeholder}" value="${esc(value)}"
           ${inputmode ? `inputmode="${inputmode}"` : ""} autocomplete="off" autocorrect="off" spellcheck="false" ${extra} />`;
    return `<label class="field ${multi ? "field--multi" : ""}" for="${id}">
      <span class="field__icon">${Icon(icon, 20)}</span>${input}</label><div class="field__msg" data-msg-for="${id}" hidden></div>`;
  }

  function check({ id, label, checked = false, large = false }) {
    return `<label class="check ${large ? "check--lg" : ""}">
      <input type="checkbox" id="${id}" ${checked ? "checked" : ""} />
      <span class="check__box">${Icon("check", 14)}</span>
      <span class="check__label">${label}</span></label>`;
  }

  function stars(value, size = 14) {
    const full = Math.round(value);
    return `<span class="stars" role="img" aria-label="${value} de 5">${[1, 2, 3, 4, 5]
      .map((i) => `<span class="${i <= full ? "" : "off"}">${Icon("star", size)}</span>`).join("")}</span>`;
  }

  function avatar(size = "") {
    return `<span class="avatar ${size}">${Icon("avatar", size === "avatar--sm" ? 34 : 56)}</span>`;
  }

  function banner(title, sub, { compact = false, icon = "shield" } = {}) {
    return `<div class="banner ${compact ? "banner--compact" : ""}">
      <span class="banner__icon">${Icon(icon, compact ? 28 : 32)}</span>
      <div><div class="banner__title">${title}</div>${sub ? `<div class="banner__sub">${sub}</div>` : ""}</div></div>`;
  }

  function otp(len, id) {
    return `<div class="otp otp--${len}" id="${id}" data-len="${len}">${Array.from({ length: len })
      .map((_, i) => `<input class="otp__box" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="Dígito ${i + 1}" />`).join("")}</div>`;
  }

  function techRow(t) {
    return `<li class="tech-item">
      ${avatar("avatar--sm avatar--square")}
      <div class="tech-item__info">
        <div class="tech-item__name">${esc(t.name)}</div>
        <div class="tech-item__row">${stars(t.rating, 11)}<span>${t.rating.toFixed(1)} - ${t.jobs} Trabajos</span></div>
        <div class="tech-item__cat">${t.role} · ${t.comuna}</div>
        <div class="tech-item__meta"><span>${t.km} - ${t.rate}</span>
          <a class="btn btn--sm" href="#/cliente/tecnico/${t.id}">Ver perfil</a></div>
      </div></li>`;
  }

  /* --- Vincula los campos de código (OTP) --- */
  function bindOtp(root, onComplete) {
    const boxes = [...root.querySelectorAll(".otp__box")];
    const read = () => boxes.map((b) => b.value).join("");
    boxes.forEach((b, i) => {
      b.addEventListener("input", () => {
        b.value = b.value.replace(/\D/g, "").slice(0, 1);
        if (b.value && boxes[i + 1]) boxes[i + 1].focus();
        if (read().length === boxes.length && onComplete) onComplete(read());
      });
      b.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !b.value && boxes[i - 1]) { boxes[i - 1].focus(); boxes[i - 1].value = ""; }
        if (e.key === "ArrowLeft" && boxes[i - 1]) boxes[i - 1].focus();
        if (e.key === "ArrowRight" && boxes[i + 1]) boxes[i + 1].focus();
      });
      b.addEventListener("paste", (e) => {
        const txt = (e.clipboardData.getData("text") || "").replace(/\D/g, "");
        if (!txt) return;
        e.preventDefault();
        boxes.forEach((x, k) => (x.value = txt[k] || ""));
        (boxes[Math.min(txt.length, boxes.length) - 1] || b).focus();
        if (txt.length >= boxes.length && onComplete) onComplete(read());
      });
    });
    return { value: read, boxes, error() { root.classList.remove("is-error"); void root.offsetWidth; root.classList.add("is-error"); } };
  }

  /* --- Mensajes de error de formulario --- */
  function setError(view, id, msg) {
    const input = view.querySelector("#" + id);
    const holder = input && input.closest(".field");
    const m = view.querySelector(`[data-msg-for="${id}"]`);
    if (holder) holder.classList.toggle("is-error", !!msg);
    if (m) { m.hidden = !msg; m.textContent = msg || ""; }
  }

  /* Formatea RUT chileno: 12345678K -> 12.345.678-K */
  function formatRut(v) {
    const c = String(v).replace(/[^0-9kK]/g, "").toUpperCase().slice(0, 9);
    if (c.length < 2) return c;
    const body = c.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${body}-${c.slice(-1)}`;
  }
  function validRut(v) {
    const c = String(v).replace(/[^0-9kK]/g, "").toUpperCase();
    if (c.length < 8) return false;
    const body = c.slice(0, -1), dv = c.slice(-1);
    let sum = 0, mul = 2;
    for (let i = body.length - 1; i >= 0; i--) { sum += +body[i] * mul; mul = mul === 7 ? 2 : mul + 1; }
    const r = 11 - (sum % 11);
    const exp = r === 11 ? "0" : r === 10 ? "K" : String(r);
    return exp === dv;
  }

  /* Cabecera de perfil de un técnico: foto, nombre, credencial, calificación, datos clave, bio y especialidades.
     Se usa tanto en la vista del cliente como en el "perfil público" del técnico. */
  function techIntro(t) {
    return `
      <div class="profile-head">${avatar()}
        <div><div class="profile-head__name">${esc(t.name)}</div><span class="pill-navy" style="margin-top:6px">${esc(t.credential)}</span></div></div>
      <div class="rating-row">${stars(t.rating, 15)}<span>${t.rating.toFixed(1)} - ${t.jobs} Trabajos</span></div>
      <div class="meta-row">
        <span>${Icon("pin", 14)} ${esc(t.comuna)}</span>
        <span>${Icon("clock", 14)} ${t.years} ${t.years === 1 ? "año" : "años"} de experiencia</span>
        <span>${Icon("card", 14)} ${esc(t.rate)}</span></div>
      <hr class="divider" style="margin:0 0 14px" />
      <h2 class="sec-title">Sobre ${esc(firstName(t.name))}</h2>
      <p class="bio">${esc(t.bio)}</p>
      <div class="chips" style="margin-top:10px">${t.specialties.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>`;
  }

  function reviewCards(list) {
    return `<div class="stack-8">${list.map((r) => `
      <div class="review">“${esc(r.text)}” - ${esc(r.author)}
        <div class="review__foot">${stars(r.rating, 12)}<span>${r.rating.toFixed(1)}</span></div></div>`).join("")}</div>`;
  }

  /* Fila de dato "etiqueta ........ valor" para las pantallas de perfil */
  function infoRow(label, value) {
    return `<div class="info-row"><span>${label}</span><strong>${esc(value) || "—"}</strong></div>`;
  }

  return { textBtn, logo, backBtn, logoutBtn, screen, field, check, stars, avatar, banner, otp, techRow, techIntro, reviewCards, infoRow, bindOtp, setError, formatRut, validRut };
})();

/* ==========================================================
   Toast y hoja inferior
   ========================================================== */
window.Toast = {
  show(msg) {
    const app = document.getElementById("app");
    let t = app.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); app.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add("is-on"));
    clearTimeout(this._t);
    this._t = setTimeout(() => t.classList.remove("is-on"), 2200);
  },
};

window.Sheet = {
  open(html, mount) {
    this.close();
    const app = document.getElementById("app");
    const wrap = document.createElement("div");
    wrap.className = "sheet-wrap";
    wrap.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="sheet__grab"></div>${html}</div>`;
    wrap.addEventListener("click", (e) => { if (e.target === wrap) this.close(); });
    wrap.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => this.close()));
    app.appendChild(wrap);
    if (mount) mount(wrap);
  },
  close() { document.querySelectorAll(".sheet-wrap").forEach((n) => n.remove()); },
};

/* ==========================================================
   Mapa hiperlocal (SVG estilizado, sin dependencias externas)
   ========================================================== */
window.MapSVG = function (variant = 0, { route = false } = {}) {
  let seed = variant === 0 ? 7 : 31;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const W = 300, H = 306;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa hiperlocal">`;
  s += `<rect width="${W}" height="${H}" fill="#e9eef2"/>`;

  // Manzanas
  const step = variant === 0 ? 34 : 52;
  for (let y = 4; y < H; y += step) {
    for (let x = 4; x < W; x += step) {
      const w = step - 10 - rnd() * 6, h = step - 10 - rnd() * 6;
      const fill = rnd() > 0.82 ? "#d9e9d5" : rnd() > 0.5 ? "#dde4ea" : "#e4e9ee";
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>`;
      if (variant === 0 && rnd() > 0.4) {
        s += `<rect x="${(x + 4).toFixed(1)}" y="${(y + 4).toFixed(1)}" width="${(w - 8).toFixed(1)}" height="${(h - 8).toFixed(1)}" rx="2" fill="#f3d9c9" opacity=".75"/>`;
      }
    }
  }
  // Calles principales
  s += `<g stroke="#fff" stroke-width="${variant === 0 ? 5 : 7}" stroke-linecap="round" fill="none">
    <path d="M0 ${variant === 0 ? 118 : 150} H${W}"/><path d="M${variant === 0 ? 150 : 175} 0 V${H}"/>
    <path d="M0 ${variant === 0 ? 220 : 60} L${W} ${variant === 0 ? 190 : 85}" stroke-width="4"/></g>`;
  // Parque / agua
  if (variant === 1) {
    s += `<rect x="20" y="30" width="95" height="70" rx="10" fill="#c8e6c4"/><rect x="215" y="215" width="50" height="40" rx="8" fill="#b9dff0"/>`;
  }

  if (variant === 0) {
    // Zona de cobertura
    s += `<polygon points="40,28 236,18 266,138 232,268 66,262 28,150" fill="rgba(1,150,199,.06)" stroke="#111" stroke-width="3" stroke-linejoin="round"/>`;
    if (route) s += `<path d="M20 190 L20 280 L70 282" stroke="#2a62e8" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < 46; i++) {
      const x = 50 + rnd() * 200, y = 34 + rnd() * 220;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#f28a0f" stroke="#fff" stroke-width="1.5"/>`;
    }
    s += pin(148, 138);
  } else {
    s += `<polygon points="70,80 205,72 238,150 215,215 120,225 82,170" fill="rgba(110,130,230,.45)" stroke="#e5502b" stroke-width="3" stroke-dasharray="6 5" stroke-linejoin="round"/>`;
    const cols = ["#f28a0f", "#f28a0f", "#f28a0f", "#2a62e8", "#8b5cf6"];
    for (let i = 0; i < 22; i++) {
      const x = 84 + rnd() * 140, y = 84 + rnd() * 130;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${cols[i % cols.length]}" stroke="#fff" stroke-width="2"/>`;
    }
    s += pin(160, 140);
  }
  return s + "</svg>";

  function pin(x, y) {
    return `<g transform="translate(${x} ${y})"><path d="M0 0c-9-12-12-16-12-22a12 12 0 0 1 24 0c0 6-3 10-12 22z" fill="#d9372b" stroke="#fff" stroke-width="2"/><circle cx="0" cy="-22" r="4.5" fill="#7d1d17"/></g>`;
  }
};
