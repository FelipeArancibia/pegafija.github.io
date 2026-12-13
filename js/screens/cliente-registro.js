/* ==========================================================
   Registro (3 pasos) · Cliente
   El formulario "Datos básicos" se reutiliza en el registro técnico.
   ========================================================== */
window.DatosForm = {
  render(stateKey, { progress, notifLabel }) {
    const d = State[stateKey];
    return UI.screen({
      progress,
      logo: false,
      body: `
        <div class="t-h3" style="margin-top:6px">Paso 1 de 3 · ${stateKey === "user" ? "Registro de cliente" : "Registro de técnico"}</div>
        <div class="t-h2" style="font-weight:500;margin:10px 0 14px">Datos básicos</div>
        <form id="form-datos" class="stack-12" novalidate>
          <div>${UI.field({ id: "nombre", icon: "smile", placeholder: "Nombre completo", value: d.name, autocomplete: "name" })}</div>
          <div>${UI.field({ id: "rut", icon: "idCard", placeholder: "RUT", value: d.rut, inputmode: "text", extra: 'maxlength="12"' })}</div>
          <div>${UI.field({ id: "telefono", icon: "phone", placeholder: "Teléfono", value: d.phone, type: "tel", inputmode: "tel", autocomplete: "tel" })}</div>
          <div>${UI.field({ id: "comuna", icon: "pin", placeholder: "Comuna", value: d.comuna, autocomplete: "address-level2" })}</div>
        </form>
        <hr class="divider" style="margin:20px 0 16px" />
        <div class="stack-12">
          ${UI.check({ id: "terminos", label: "Aceptar los términos y condiciones" })}
          <div class="field__msg" data-msg-for="terminos" hidden style="margin:-6px 0 0 30px"></div>
          ${UI.check({ id: "notif", label: notifLabel, checked: true })}
        </div>`,
      footer: `<button class="btn btn--primary" id="continuar" type="button">Continuar</button>`,
    });
  },

  mount(view, stateKey, nextPath) {
    const $ = (s) => view.querySelector(s);
    const rut = $("#rut");
    rut.addEventListener("input", () => { rut.value = UI.formatRut(rut.value); });
    view.querySelectorAll(".field__input").forEach((i) => i.addEventListener("input", () => UI.setError(view, i.id, "")));
    $("#terminos").addEventListener("change", () => UI.setError(view, "terminos", ""));

    const submit = () => {
      const v = { name: $("#nombre").value.trim(), rut: rut.value.trim(), phone: $("#telefono").value.trim(), comuna: $("#comuna").value.trim() };
      let ok = true;
      const fail = (id, msg) => { UI.setError(view, id, msg); ok = false; };
      if (v.name.length < 3) fail("nombre", "Ingresa tu nombre completo");
      if (!UI.validRut(v.rut)) fail("rut", "RUT no válido (ej: 12.345.678-5)");
      if (v.phone.replace(/\D/g, "").length < 8) fail("telefono", "Ingresa un teléfono válido");
      if (!v.comuna) fail("comuna", "Indica tu comuna");
      if (!$("#terminos").checked) {
        const m = view.querySelector('[data-msg-for="terminos"]'); m.hidden = false; m.textContent = "Debes aceptar los términos para continuar"; ok = false;
      }
      if (!ok) { Toast.show("Revisa los campos marcados"); const e = view.querySelector(".is-error input, .is-error textarea"); if (e) e.focus(); return; }
      Object.assign(State[stateKey], v);
      Router.go(nextPath);
    };
    $("#continuar").addEventListener("click", submit);
    $("#form-datos").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } });
  },
};

/* Paso 1 · Datos básicos */
Router.add({
  path: "/cliente/registro/datos", flow: "cliente-registro", label: "Datos básicos", indexPath: "/cliente/registro/datos",
  back: "/bienvenida",
  render: () => DatosForm.render("user", { progress: 33, notifLabel: "Recibir notificaciones de técnicos cercanos" }),
  mount: (view) => DatosForm.mount(view, "user", "/cliente/registro/preferencias"),
});

/* Paso 2 · Preferencias */
Router.add({
  path: "/cliente/registro/preferencias", flow: "cliente-registro", label: "Preferencias", indexPath: "/cliente/registro/preferencias",
  back: "/cliente/registro/datos",
  render: () => UI.screen({
    progress: 66, logo: false,
    body: `
      <div class="t-h3" style="margin-top:6px">Paso 2 de 3</div>
      <div class="t-h2" style="font-weight:500;margin:10px 0 12px">¿Qué servicios necesitas?</div>
      <div class="tiles" id="tiles">${DB.services.map((s) => `
        <button type="button" class="tile" data-id="${s.id}" aria-pressed="${State.prefs.services.includes(s.id)}">${Icon(s.icon, 22)}<span>${s.label}</span></button>`).join("")}
      </div>
      <hr class="divider" style="margin:18px 0 14px" />
      <div class="t-h3" style="font-weight:500;margin-bottom:10px">¿Con qué frecuencia contratas servicios?</div>
      <div class="chips" id="freq">${["Primera vez", "Ocasional", "Frecuente"].map((f) =>
        `<button type="button" class="chip-select" aria-pressed="${State.prefs.freq === f}">${f}</button>`).join("")}</div>`,
    footer: `<button class="btn btn--primary" id="continuar" type="button">Continuar</button>
             <button class="btn btn--link" data-go="/cliente/registro/verificacion" type="button">Omitir este paso</button>`,
  }),
  mount(view) {
    view.querySelector("#tiles").addEventListener("click", (e) => {
      const b = e.target.closest(".tile"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
      const list = State.prefs.services.filter((x) => x !== b.dataset.id);
      State.prefs.services = on ? [...list, b.dataset.id] : list;
    });
    view.querySelector("#freq").addEventListener("click", (e) => {
      const b = e.target.closest(".chip-select"); if (!b) return;
      view.querySelectorAll(".chip-select").forEach((c) => c.setAttribute("aria-pressed", c === b));
      State.prefs.freq = b.textContent;
    });
    view.querySelector("#continuar").addEventListener("click", () => Router.go("/cliente/registro/verificacion"));
  },
});

/* Paso 3 · Verificación */
function displayPhone(raw) {
  const d = String(raw || "").replace(/\D/g, "");
  if (!d) return "+56912345678";
  return "+" + (d.startsWith("56") ? d : "56" + d);
}
Router.add({
  path: "/cliente/registro/verificacion", flow: "cliente-registro", label: "Verificación", indexPath: "/cliente/registro/verificacion",
  back: "/cliente/registro/preferencias",
  render: () => UI.screen({
    progress: 100, logo: false,
    body: `
      <div class="t-h3" style="margin-top:6px">Paso 3 de 3</div>
      <div class="t-h2" style="font-weight:500;margin:10px 0 18px">Verifica tu teléfono</div>
      <div style="display:grid;place-items:center;color:var(--navy);margin-bottom:6px">${Icon("message", 44)}</div>
      <p class="t-center" style="font-size:13px;line-height:1.4">Enviamos un código a<br>${displayPhone(State.user.phone)}</p>
      <div style="margin:22px 0 14px">${UI.otp(6, "otp")}</div>
      <button type="button" class="btn btn--link" id="resend" style="margin:0 auto;width:auto">¿No llegó? Reenviar código</button>`,
    footer: `<button class="btn btn--primary" id="verificar" type="button">Verificar</button>`,
  }),
  mount(view) {
    const otp = UI.bindOtp(view, () => {});
    otp.boxes[0].focus();
    view.querySelector("#resend").addEventListener("click", () => Toast.show("Te enviamos un nuevo código"));
    view.querySelector("#verificar").addEventListener("click", () => {
      if (otp.value().length < 6) { otp.error(); Toast.show("Ingresa los 6 dígitos del código"); return; }
      Router.go("/cliente/registro/listo");
    });
  },
});

/* Cuenta creada */
Router.add({
  path: "/cliente/registro/listo", flow: "cliente-registro", label: "Cuenta creada", indexPath: "/cliente/registro/listo",
  back: "/cliente/registro/verificacion",
  render: () => {
    const t = techById("franco");
    return UI.screen({
      progress: 100, logo: false,
      body: `
        <div class="done-check">${Icon("check", 44)}</div>
        <div class="done-title">¡Cuenta creada!</div>
        <p class="t-center" style="font-size:12px;margin:6px 0 16px">Bienvenida, ${esc(firstName(State.user.name) || "Ana")}</p>
        ${UI.banner("Seguro incluido en cada servicio", "Sin costo adicional para ti")}
        <hr class="divider" style="margin:18px 0 12px" />
        <div class="t-h3" style="font-weight:500;margin-bottom:8px">Técnicos verificados cerca de ti</div>
        <a href="#/cliente/tecnico/franco" class="box-ice box-outline" style="display:flex;gap:12px;align-items:center;padding:6px 10px;text-decoration:none;color:inherit;border:1px solid #7fb7c9">
          ${UI.avatar("avatar--sm")}
          <div><div style="font-size:16px">${esc(t.name)}</div>
          <div class="tech-item__row">${UI.stars(t.rating, 11)}<span>${t.rating} - ${t.km.replace(" ", "")}</span></div></div></a>`,
      footer: `<button class="btn btn--primary" data-go="/cliente/buscar">Buscar un técnico ahora</button>`,
    });
  },
});
