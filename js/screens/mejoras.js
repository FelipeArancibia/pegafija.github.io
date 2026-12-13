/* ==========================================================
   Mejoras posteriores al testeo (U01–U05)
   - Barra de navegación inferior (cliente y técnico)
   - Tutorial de 3 pasos y pantalla de Ayuda
   - Texto grande (accesibilidad)
   - Cliente · Mis servicios
   ========================================================== */

/* ---------- Texto grande ---------- */
window.Pref = {
  get(k) { try { return localStorage.getItem("pf-" + k); } catch (e) { return this["_" + k] || null; } },
  set(k, v) { this["_" + k] = v; try { localStorage.setItem("pf-" + k, v); } catch (e) {} },
  big() { return this.get("texto") === "grande"; },
  applyText() { document.getElementById("app").classList.toggle("is-big", this.big()); },
};

/* ---------- Barra inferior ---------- */
window.Nav = (function () {
  const TABS = {
    cliente: [
      ["/cliente/buscar", "search", "Inicio"],
      ["/cliente/mapa", "map", "Mapa"],
      ["/cliente/servicios", "doc", "Servicios"],
      ["/cliente/perfil", "user", "Mi perfil"],
    ],
    tecnico: [
      ["/tecnico/perfil", "hammer", "Pegas"],
      ["/tecnico/resumen", "peso", "Ganancias"],
      ["/tecnico/trabajos", "check", "Trabajos"],
      ["/tecnico/mi-perfil", "user", "Mi perfil"],
    ],
  };
  /* Pantalla -> [rol, pestaña activa]. Las que no aparecen (registro y servicio en curso) no llevan barra. */
  const MAP = {
    "/cliente/buscar": ["cliente", 0], "/cliente/tecnicos": ["cliente", 0], "/cliente/mapa": ["cliente", 1],
    "/cliente/tecnico/:id": ["cliente", 0], "/cliente/tecnico/:id/trabajos": ["cliente", 0], "/cliente/tecnico/:id/trabajos/:job": ["cliente", 0],
    "/cliente/servicios": ["cliente", 2], "/cliente/perfil": ["cliente", 3],
    "/tecnico/perfil": ["tecnico", 0], "/tecnico/resumen": ["tecnico", 1],
    "/tecnico/trabajos": ["tecnico", 2], "/tecnico/trabajos/:job": ["tecnico", 2],
    "/tecnico/mi-perfil": ["tecnico", 3], "/tecnico/perfil-publico": ["tecnico", 3],
  };
  function mount(view, route) {
    const hit = MAP[route], screen = view.querySelector(".screen");
    if (!hit || !screen) return;
    const [role, active] = hit;
    screen.classList.add("has-nav");
    screen.insertAdjacentHTML("beforeend", `<nav class="tabbar" aria-label="Menú principal">${TABS[role].map(([path, icon, label], i) =>
      `<button type="button" class="tab" data-go="${path}" ${i === active ? 'aria-current="page"' : ""}>${Icon(icon, 24)}<span>${label}</span></button>`).join("")}</nav>`);
  }
  return { mount };
})();

/* ---------- Tutorial de 3 pasos ---------- */
const TOUR = [
  ["search", "1. Busca o recibe una pega", "Si necesitas un arreglo, escribe tu problema o toca un servicio. Si eres técnico, verás las solicitudes de tus vecinos."],
  ["shieldCheck", "2. Trabaja con respaldo", "Perfiles verificados, presupuesto antes de empezar, código de llegada y seguro de accidentes durante el servicio."],
  ["user", "3. Todo está en el menú de abajo", "En <strong>Mi perfil</strong> puedes ver y cambiar tus datos. Con el botón <strong>Aa</strong>, junto al logo, agrandas el texto."],
];
Router.add({
  path: "/tutorial/:paso", flow: "inicio", label: "Tutorial", indexPath: "/tutorial/1",
  back: ({ paso }) => (+paso > 1 ? `/tutorial/${paso - 1}` : "/bienvenida"),
  render: ({ paso }) => {
    const i = Math.min(Math.max(+paso || 1, 1), 3) - 1, [icon, title, text] = TOUR[i];
    return UI.screen({
      logo: false,
      body: `<div class="tour">
          <div class="tour__icon">${Icon(icon, 56)}</div>
          <h1>${title}</h1><p>${text}</p>
          <div class="tour__dots" aria-label="Paso ${i + 1} de 3">${TOUR.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div>
        </div>`,
      footer: `<button class="btn btn--primary" data-go="${i < 2 ? `/tutorial/${i + 2}` : "/bienvenida"}">${i < 2 ? "Siguiente" : "Empezar"}</button>
               ${i < 2 ? `<button class="btn btn--link" data-go="/bienvenida">Saltar tutorial</button>` : ""}`,
    });
  },
  mount() { Pref.set("tutorial", "visto"); },
});

/* ---------- Ayuda (dentro de Mi perfil) ---------- */
window.helpBlock = () => `
  <h2 class="sec-title" style="margin-top:16px">Ayuda</h2>
  <button type="button" class="help-row" data-go="/tutorial/1"><span>Ver tutorial otra vez</span>${Icon("chevronRight", 20)}</button>`;

/* ---------- Botón "Aa": tamaño del texto (junto al logo) ---------- */
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-textsize]")) return;
  Pref.set("texto", Pref.big() ? "normal" : "grande");
  Pref.applyText();
  document.querySelectorAll("[data-textsize]").forEach((b) => b.setAttribute("aria-pressed", Pref.big()));
});

/* ---------- Cliente · Mis servicios ---------- */
Router.add({
  path: "/cliente/servicios", flow: "cliente-perfil", label: "Mis servicios", indexPath: "/cliente/servicios", back: "/cliente/buscar",
  render: () => {
    const job = State.job && techById(State.job.techId);
    return UI.screen({
      back: false,
      body: `
        <h1 class="page-title">Mis servicios</h1>
        <h2 class="sec-title">En curso</h2>
        ${job ? `<button type="button" class="svc-card svc-card--live" data-go="${jobRoute()}">
            ${UI.avatar("avatar--sm avatar--square")}
            <div class="svc-card__main"><div class="svc-card__title">${esc(job.name)}</div>
              <div class="svc-card__sub">${esc(JOB_STAGE[State.job.stage] || "En curso")}</div></div>
            <span class="badge">Abrir</span></button>`
          : `<p class="t-sub" style="margin-bottom:12px">No tienes servicios en curso.</p>`}
        <h2 class="sec-title" style="margin-top:12px">Anteriores</h2>
        ${PAST_SERVICES.map((h) => {
          const t = techById(h.tech);
          return `<button type="button" class="svc-card" data-go="/cliente/tecnico/${t.id}">
            ${UI.avatar("avatar--sm avatar--square")}
            <div class="svc-card__main"><div class="svc-card__title">${esc(h.title)}</div>
              <div class="svc-card__sub">${esc(t.name)} · ${h.date} · ${money(h.amount)}</div></div>
            <span style="color:var(--navy)">${Icon("chevronRight", 18)}</span></button>`;
        }).join("")}`,
    });
  },
});
