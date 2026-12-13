/* ==========================================================
   Perfiles · Usuario (cliente) y Técnico
   Cada uno puede ver su perfil y editarlo desde la app.
   - Cliente:  Buscador → Mi perfil → Editar perfil
   - Técnico:  Mi perfil (inicio) → Mi información → Editar perfil
               (y "Mi perfil público" = cómo lo ven los clientes, en portafolio.js)
   ========================================================== */
const svcLabel = (id) => (DB.services.find((s) => s.id === id) || {}).label || id;

/* Datos de la cuenta: lo que se registró, o los datos de ejemplo si el prototipo se abrió directo */
const meUser = () => {
  const u = State.user, d = DB.demoUser;
  return { name: u.name || d.name, rut: u.rut || d.rut, phone: u.phone || d.phone, comuna: u.comuna || d.comuna };
};
const meTech = () => {
  const t = State.tech, d = DB.demoTech, s = selfTech();
  return { name: s.name, rut: t.rut || d.rut, phone: t.phone || d.phone, comuna: s.comuna, rate: s.rate, bio: s.bio };
};

const JOB_STAGE = {
  presupuesto: "Revisando el presupuesto", camino: "Técnico en camino", progreso: "Servicio en progreso",
  resena: "Falta tu reseña", pago: "Pago pendiente", distribucion: "Pago realizado",
};
/* Historial de ejemplo (solo para mostrar el flujo) */
const PAST_SERVICES = [
  { tech: "juan",   title: "Reparación de llave de cocina", date: "Oct 2026", amount: 28000 },
  { tech: "felipe", title: "Cambio de enchufes en living",  date: "Ago 2026", amount: 36000 },
];

/* Valida nombre / teléfono / comuna (compartido por las dos pantallas de edición) */
function validateBasics(view, v) {
  let ok = true;
  const fail = (id, msg) => { UI.setError(view, id, msg); ok = false; };
  if (v.name.length < 3) fail("nombre", "Ingresa tu nombre completo");
  if (v.phone.replace(/\D/g, "").length < 8) fail("telefono", "Ingresa un teléfono válido");
  if (!v.comuna) fail("comuna", "Indica tu comuna");
  return ok;
}
const clearOnInput = (view) =>
  view.querySelectorAll(".field__input").forEach((i) => i.addEventListener("input", () => UI.setError(view, i.id, "")));

/* ---------- Cliente · Mi perfil ---------- */
Router.add({
  path: "/cliente/perfil", flow: "cliente-perfil", label: "Mi perfil", indexPath: "/cliente/perfil", back: "/cliente/buscar",
  render: () => {
    const me = meUser(), p = State.prefs;
    const sample = !State.user.rut && !p.touched; /* sin registro ni cambios: mostrar preferencias de ejemplo */
    const services = p.services.length || !sample ? p.services : ["electricidad", "gasfiteria"];
    const freq = p.freq || (sample ? "Ocasional" : "");
        return UI.screen({
      body: `
        <h1 style="font-size:16px;font-weight:600;margin:8px 0 14px">Mi perfil</h1>
        <div class="profile-head">${UI.avatar()}
          <div><div class="profile-head__name" style="font-weight:500">${esc(me.name)}</div>
          <span class="chip chip--ok" style="margin-top:6px;font-size:11.5px">${Icon("check", 12)} Cliente verificado</span></div></div>
        <button class="btn btn--primary" style="margin-top:10px" data-go="/cliente/perfil/editar">${Icon("edit", 18)} Editar mi perfil</button>
        <div class="rating-row">${UI.stars(4, 15)}<span>4.2 - Buen cliente</span></div>
        <hr class="divider" style="margin:0 0 14px" />

        <h2 class="sec-title">Mis datos</h2>
        <div class="info-card">
          ${UI.infoRow("RUT", me.rut)}${UI.infoRow("Teléfono", me.phone)}${UI.infoRow("Comuna", me.comuna)}
        </div>

        <h2 class="sec-title">Servicios que me interesan</h2>
        ${services.length
          ? `<div class="chips">${services.map((id) => `<span class="chip">${esc(svcLabel(id))}</span>`).join("")}</div>`
          : `<p class="t-sub">Aún no elegiste servicios.</p>`}
        ${freq ? `<p class="t-sub" style="margin-top:8px">Contrato servicios: <strong style="font-weight:500;color:var(--ink)">${esc(freq.toLowerCase())}</strong></p>` : ""}

        ${helpBlock()}`,
      footer: `<button class="btn btn--link" type="button" data-logout>Cerrar sesión</button>`,
    });
  },
});

/* ---------- Cliente · Editar perfil ---------- */
Router.add({
  path: "/cliente/perfil/editar", flow: "cliente-perfil", label: "Editar mi perfil", indexPath: "/cliente/perfil/editar", back: "/cliente/perfil",
  render: () => {
    const me = meUser(), p = State.prefs;
    const sample = !State.user.rut && !p.touched;
    const services = p.services.length || !sample ? p.services : ["electricidad", "gasfiteria"];
    const freq = p.freq || (sample ? "Ocasional" : "");
    return UI.screen({
      body: `
        <h1 style="font-size:16px;font-weight:600;margin:8px 0 14px">Editar mi perfil</h1>
        <form id="form-perfil" class="stack-12" novalidate>
          <div><label class="field-label" for="nombre">Nombre completo</label>${UI.field({ id: "nombre", icon: "smile", placeholder: "Nombre completo", value: me.name, autocomplete: "name" })}</div>
          <div><label class="field-label" for="telefono">Teléfono</label>${UI.field({ id: "telefono", icon: "phone", placeholder: "Teléfono", value: me.phone, type: "tel", inputmode: "tel" })}</div>
          <div><label class="field-label" for="comuna">Comuna</label>${UI.field({ id: "comuna", icon: "pin", placeholder: "Comuna", value: me.comuna })}</div>
        </form>
        <p class="edit-note" style="margin-top:8px">RUT ${esc(me.rut)} · no se puede cambiar</p>
        <hr class="divider" style="margin:16px 0 14px" />
        <h2 class="sec-title">Servicios que me interesan</h2>
        <div class="chips" id="svcs">${DB.services.map((s) =>
          `<button type="button" class="chip-select" data-id="${s.id}" aria-pressed="${services.includes(s.id)}">${s.label}</button>`).join("")}</div>
        <h2 class="sec-title" style="margin-top:16px">¿Con qué frecuencia contrato?</h2>
        <div class="chips" id="freq">${["Primera vez", "Ocasional", "Frecuente"].map((f) =>
          `<button type="button" class="chip-select" aria-pressed="${freq === f}">${f}</button>`).join("")}</div>`,
      footer: `<button class="btn btn--primary" id="guardar" type="button">Guardar cambios</button>
               <button class="btn btn--soft" data-go="/cliente/perfil" type="button">Cancelar</button>`,
    });
  },
  mount(view) {
    clearOnInput(view);
    const $ = (s) => view.querySelector(s);
    $("#svcs").addEventListener("click", (e) => {
      const b = e.target.closest(".chip-select"); if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    });
    $("#freq").addEventListener("click", (e) => {
      const b = e.target.closest(".chip-select"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      view.querySelectorAll("#freq .chip-select").forEach((c) => c.setAttribute("aria-pressed", c === b && on));
    });
    const save = () => {
      const v = { name: $("#nombre").value.trim(), phone: $("#telefono").value.trim(), comuna: $("#comuna").value.trim() };
      if (!validateBasics(view, v)) { Toast.show("Revisa los campos marcados"); return; }
      Object.assign(State.user, v);
      State.prefs.services = [...view.querySelectorAll("#svcs .chip-select[aria-pressed='true']")].map((b) => b.dataset.id);
      const f = view.querySelector("#freq .chip-select[aria-pressed='true']");
      State.prefs.freq = f ? f.textContent : "";
      State.prefs.touched = true;
      Router.go("/cliente/perfil");
      Toast.show("Perfil actualizado");
    };
    $("#guardar").addEventListener("click", save);
    $("#form-perfil").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); save(); } });
  },
});

/* ---------- Técnico · Mi información ---------- */
Router.add({
  path: "/tecnico/mi-perfil", flow: "tecnico-perfil", label: "Mi perfil (datos)", indexPath: "/tecnico/mi-perfil", back: "/tecnico/perfil",
  render: () => {
    const me = meTech(), t = selfTech();
    return UI.screen({
      body: `
        <h1 style="font-size:16px;font-weight:600;margin:8px 0 14px">Mi perfil</h1>
        <div class="profile-head">${UI.avatar()}
          <div><div class="profile-head__name" style="font-weight:500">${esc(me.name)}</div>
          <div class="profile-head__role">Técnico electricista - INACAP</div></div></div>
        <div style="margin-top:10px"><span class="chip chip--ok" style="font-size:11.5px">${Icon("check", 12)} Credencial verificada</span></div>
        <button class="btn btn--primary" style="margin-top:10px" data-go="/tecnico/mi-perfil/editar">${Icon("edit", 18)} Editar mi perfil</button>
        <div class="stats">
          <div class="stat"><strong>${t.rating.toFixed(1)}</strong><span>Calificación</span></div>
          <div class="stat"><strong>${t.jobs}</strong><span>Trabajos</span></div>
          <div class="stat"><strong>${t.years}</strong><span>Años de exp.</span></div></div>

        <h2 class="sec-title">Datos personales</h2>
        <div class="info-card">${UI.infoRow("RUT", me.rut)}${UI.infoRow("Teléfono", me.phone)}${UI.infoRow("Comuna", me.comuna)}</div>

        <h2 class="sec-title">Mi trabajo</h2>
        <div class="info-card">${UI.infoRow("Rubro", svcLabel(t.service))}${UI.infoRow("Tarifa", me.rate)}${UI.infoRow("Credencial", t.credential)}</div>

        <h2 class="sec-title">Especialidades</h2>
        <div class="chips" style="margin-bottom:16px">${t.specialties.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>

        <h2 class="sec-title">Sobre mí</h2>
        <p class="bio">${esc(me.bio)}</p>
        ${helpBlock()}`,
      footer: `<button class="btn btn--soft" data-go="/tecnico/perfil-publico">Ver cómo me ven los clientes</button>`,
    });
  },
});

/* ---------- Técnico · Editar perfil ---------- */
Router.add({
  path: "/tecnico/mi-perfil/editar", flow: "tecnico-perfil", label: "Editar mi perfil", indexPath: "/tecnico/mi-perfil/editar", back: "/tecnico/mi-perfil",
  render: () => {
    const me = meTech();
    return UI.screen({
      body: `
        <h1 style="font-size:16px;font-weight:600;margin:8px 0 14px">Editar mi perfil</h1>
        <form id="form-perfil" class="stack-12" novalidate>
          <div><label class="field-label" for="nombre">Nombre completo</label>${UI.field({ id: "nombre", icon: "smile", placeholder: "Nombre completo", value: me.name, autocomplete: "name" })}</div>
          <div><label class="field-label" for="telefono">Teléfono</label>${UI.field({ id: "telefono", icon: "phone", placeholder: "Teléfono", value: me.phone, type: "tel", inputmode: "tel" })}</div>
          <div><label class="field-label" for="comuna">Comuna</label>${UI.field({ id: "comuna", icon: "pin", placeholder: "Comuna", value: me.comuna })}</div>
          <div><label class="field-label" for="tarifa">Tarifa</label>${UI.field({ id: "tarifa", icon: "card", placeholder: "Tarifa (ej: $16.000/hr)", value: me.rate, extra: 'maxlength="24"' })}</div>
          <div><label class="field-label" for="bio">Sobre mí</label>${UI.field({ id: "bio", icon: "doc", placeholder: "Cuéntales a los clientes sobre ti", value: me.bio, multi: true, extra: 'maxlength="220" rows="4"' })}</div>
        </form>
        <p class="edit-note" style="margin-top:8px">RUT ${esc(me.rut)} · no se puede cambiar</p>`,
      footer: `<button class="btn btn--primary" id="guardar" type="button">Guardar cambios</button>
               <button class="btn btn--soft" data-go="/tecnico/mi-perfil" type="button">Cancelar</button>`,
    });
  },
  mount(view) {
    clearOnInput(view);
    const $ = (s) => view.querySelector(s);
    const save = () => {
      const v = { name: $("#nombre").value.trim(), phone: $("#telefono").value.trim(), comuna: $("#comuna").value.trim() };
      const rate = $("#tarifa").value.trim(), bio = $("#bio").value.trim();
      let ok = validateBasics(view, v);
      if (!rate) { UI.setError(view, "tarifa", "Indica tu tarifa"); ok = false; }
      if (bio.length < 10) { UI.setError(view, "bio", "Escribe al menos una frase sobre ti"); ok = false; }
      if (!ok) { Toast.show("Revisa los campos marcados"); return; }
      Object.assign(State.tech, v, { rate, bio });
      Router.go("/tecnico/mi-perfil");
      Toast.show("Perfil actualizado");
    };
    $("#guardar").addEventListener("click", save);
  },
});
