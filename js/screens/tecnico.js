/* ==========================================================
   Técnico · Registro, perfil, solicitudes y cobro
   ========================================================== */
const TECH_DEFAULT = "Franco Muñoz Leyton";
const techName = () => State.tech.name || TECH_DEFAULT;
const SOLICITANTE = "Ana Robles Diaz";

/* ---------- Registro · Paso 1 ---------- */
Router.add({
  path: "/tecnico/registro/datos", flow: "tecnico-registro", label: "Datos básicos", indexPath: "/tecnico/registro/datos",
  back: "/bienvenida",
  render: () => DatosForm.render("tech", { progress: 33, notifLabel: "Recibir notificaciones de técnicos cercanos" }),
  mount: (view) => DatosForm.mount(view, "tech", "/tecnico/registro/credencial"),
});

/* ---------- Registro · Paso 2: título y credencial ---------- */
Router.add({
  path: "/tecnico/registro/credencial", flow: "tecnico-registro", label: "Título y credencial", indexPath: "/tecnico/registro/credencial",
  back: "/tecnico/registro/datos",
  render: () => UI.screen({
    progress: 66, logo: false,
    body: `
      <div class="t-h3" style="margin-top:6px">Paso 2 de 3</div>
      <div class="t-h2" style="font-weight:500;margin:10px 0 12px">Tu credencial técnica</div>
      <button type="button" class="upload ${State.tech.credentialFile ? "is-filled" : ""}" id="upload">
        ${Icon(State.tech.credentialFile ? "checkCircle" : "upload", 38)}
        <strong>${State.tech.credentialFile ? esc(State.tech.credentialFile) : "Subir foto de tu título y cédula"}</strong>
        <small>${State.tech.credentialFile ? "Toca para cambiar el archivo" : "Inacap - Duoc - CFT - SEC - etc..."}</small></button>
      <input type="file" id="file" accept="image/*,application/pdf" hidden />
      <hr class="divider" style="margin:16px 0 12px" />
      <p style="font-size:15.5px;line-height:1.3;color:#2a2e38">¿Sin título? Puedes acreditar con historial de trabajos</p>
      <div style="margin-top:8px"><span class="chip chip--ok">${Icon("check", 14)} Verificado por INACAP</span></div>`,
    footer: `<button class="btn btn--primary" id="subir" type="button">Subir título</button>
             <button class="btn btn--soft" id="historial" type="button">Usar historial de trabajos</button>`,
  }),
  mount(view) {
    const file = view.querySelector("#file");
    const pick = () => file.click();
    view.querySelector("#upload").addEventListener("click", pick);
    file.addEventListener("change", () => {
      if (!file.files[0]) return;
      State.tech.credentialFile = file.files[0].name; State.tech.viaHistory = false;
      Toast.show("Documento cargado, verificando…");
      setTimeout(() => Router.go("/tecnico/registro/activa"), 900);
    });
    view.querySelector("#subir").addEventListener("click", () => {
      if (!State.tech.credentialFile) { Toast.show("Primero selecciona la foto de tu título"); pick(); return; }
      Router.go("/tecnico/registro/activa");
    });
    view.querySelector("#historial").addEventListener("click", () => { State.tech.viaHistory = true; Router.go("/tecnico/registro/activa"); });
  },
});

/* ---------- Registro · Credencial activa ---------- */
Router.add({
  path: "/tecnico/registro/activa", flow: "tecnico-registro", label: "Credencial activa", indexPath: "/tecnico/registro/activa",
  back: "/tecnico/registro/credencial",
  render: () => UI.screen({
    progress: 100, logo: false,
    body: `
      <div class="cred-card" style="margin-top:8px">
        ${Icon("calendarCheck", 46)}
        <div class="cred-card__name">${esc(techName())}</div>
        <div class="cred-card__role">Técnico electricista - INACAP</div>
        <span class="chip chip--ok">${Icon("check", 14)} Credencial verificada</span></div>
      <hr class="divider" style="margin:18px 0 12px" />
      <div class="t-h3" style="font-weight:500;margin-bottom:8px">Especialidades</div>
      <div class="chips"><span class="chip">Electricidad</span><span class="chip">Instalaciones</span><span class="chip">Luminaria</span></div>
      <hr class="divider" style="margin:18px 0 10px" />
      <div class="kv" style="font-size:13px"><span>Trabajos realizados</span><span>0</span></div>`,
    footer: `<button class="btn btn--primary" data-go="/tecnico/perfil">Finalizar</button>`,
  }),
});

/* ---------- Perfil del técnico (Mi perfil) ---------- */
Router.add({
  path: "/tecnico/perfil", flow: "tecnico", label: "Perfil del técnico", indexPath: "/tecnico/perfil", back: "/bienvenida",
  render: () => UI.screen({
    back: false, logout: true,
    body: `
      <h1 class="page-title">Mis pegas</h1>
      <button type="button" class="profile-card" data-go="/tecnico/mi-perfil">${UI.avatar()}
        <span><span class="profile-head__name" style="display:block">${esc(techName())}</span>
          <span class="profile-head__role">Electricista - INACAP</span></span>
        <span class="profile-card__go">Mi perfil</span></button>
      <h2 style="font-size:16px;font-weight:500;margin-bottom:10px">Solicitudes de servicio</h2>
      <div class="stack-12">${DB.requests.map((r) => `
        <div class="request"><div>${r.text}</div>
          <div class="request__foot"><span style="display:flex;align-items:center;gap:6px">${UI.stars(r.rating, 11)}<span>${r.label}</span></span>
          <button class="btn btn--sm" data-go="/tecnico/espera" type="button">Aceptar pega</button></div></div>`).join("")}
      </div>`,
  }),
});

/* ---------- Cabecera del cliente (espera / detalles) ---------- */
const clientRow = () => `
  <div class="profile-head" style="margin:6px 0 14px">${UI.avatar()}
    <div><div style="font-size:16px;font-weight:500">${SOLICITANTE}</div>
    <div class="rating-row" style="margin:3px 0 0;font-size:11px;gap:6px;color:#9aa4b2">${UI.stars(4, 12)}<span>4.2 - Buen cliente</span></div></div></div>`;

/* ---------- Esperando detalles ---------- */
Router.add({
  path: "/tecnico/espera", flow: "tecnico-servicio", label: "Esperando detalles", indexPath: "/tecnico/espera", back: "/tecnico/perfil",
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:600;margin:2px 0 14px">Esperando detalles</h1>
      ${clientRow()}
      <hr class="divider" style="margin:0 0 12px" />
      <h2 style="font-size:16px;font-weight:500;margin-bottom:10px">Detalles de la pega</h2>
      <div class="box-outline" style="display:flex;gap:12px;align-items:center;font-size:12.5px;color:#333">${Icon("keyboard", 24)}<span>${SOLICITANTE.split(" ")[0]} está escribiendo los detalles de su problema…</span></div>
      <div class="spinner" aria-label="Cargando">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>`,
  }),
  mount() {
    const t = setTimeout(() => Router.go("/tecnico/detalles"), 3200);
    return () => clearTimeout(t);
  },
});

/* ---------- Detalles de la pega ---------- */
Router.add({
  path: "/tecnico/detalles", flow: "tecnico-servicio", label: "Detalles de la pega", indexPath: "/tecnico/detalles", back: "/tecnico/espera",
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:600;margin:2px 0 14px">Detalles de la pega</h1>
      ${clientRow()}
      <hr class="divider" style="margin:0 0 12px" />
      <h2 style="font-size:16px;font-weight:500;margin-bottom:10px">Problema descrito por el cliente</h2>
      <div class="box-ice" style="font-size:12.5px;line-height:1.4;padding:12px 14px">${esc((State.job && State.job.problem) ? State.job.problem : DB.clientProblem)}</div>
      <div style="margin-top:14px">${UI.field({ id: "pregunta", icon: "message", placeholder: "Escribe una pregunta (opcional)", multi: true })}</div>`,
    footer: `<button class="btn btn--primary" id="conf" type="button">Confirmar</button>`,
  }),
  mount(view) {
    view.querySelector("#conf").addEventListener("click", () => {
      if (view.querySelector("#pregunta").value.trim()) Toast.show("Pregunta enviada a " + SOLICITANTE.split(" ")[0]);
      Router.go("/tecnico/en-camino");
    });
  },
});

/* ---------- En camino (técnico) ---------- */
Router.add({
  path: "/tecnico/en-camino", flow: "tecnico-servicio", label: "En camino", indexPath: "/tecnico/en-camino", back: "/tecnico/detalles",
  render: () => UI.screen({
    status: { kind: "info", icon: "clock", text: "En camino - 8 min." },
    body: `
      <button type="button" class="box-black" id="loc" style="display:flex;align-items:center;gap:12px;width:100%;height:56px;font-size:15px;letter-spacing:.02em;text-align:left">${Icon("map", 24)} UBICACIÓN DE LA PEGA</button>
      <hr class="divider" style="margin:22px 0 14px" />
      <h2 style="font-size:17px;font-weight:500">Código de confirmación de llegada</h2>
      <p style="font-size:11.5px;color:var(--muted);margin:4px 0 22px">Pídele el código de cuatro dígitos al cliente para confirmar tu llegada</p>
      ${UI.otp(4, "otp")}`,
    footer: `<button class="btn btn--primary" id="ingresar" type="button">Ingresar código</button>`,
  }),
  mount(view) {
    const otp = UI.bindOtp(view, () => {});
    view.querySelector("#loc").addEventListener("click", () => Sheet.open(`
      <h2 class="t-h2" style="margin-bottom:4px">Ubicación de la pega</h2>
      <p class="t-sub" style="margin-bottom:10px">${esc((State.job && State.job.address) || "Dirección del cliente")}</p>
      <div class="map">${MapSVG(1)}</div>
      <button class="btn btn--primary" data-close style="margin-top:14px">Cerrar</button>`));
    view.querySelector("#ingresar").addEventListener("click", () => {
      if (otp.value().length < 4) { otp.error(); Toast.show("Ingresa los 4 dígitos del código"); return; }
      Router.go("/tecnico/comenzando");
    });
  },
});

/* ---------- Comenzando el servicio ---------- */
Router.add({
  path: "/tecnico/comenzando", flow: "tecnico-servicio", label: "Comenzando el servicio", indexPath: "/tecnico/comenzando", back: "/tecnico/en-camino",
  render: () => UI.screen({
    status: { kind: "active", icon: "checkCircle", text: "Servicio en curso" },
    body: `
      <h1 style="font-size:17px;font-weight:500">Comenzando el servicio</h1>
      <p style="font-size:10.5px;color:var(--muted);margin:3px 0 12px">Instalación eléctrica - hora estimada de termino 10:15</p>
      <hr class="divider" style="margin:0 0 10px" />
      <p style="font-size:11px;color:var(--muted);margin-bottom:12px">Marca las tareas ya completadas</p>
      <div class="stack-16">${["Diagnóstico completado", "Materiales instalados", "Prueba final de instalación"].map((t, i) => UI.check({ id: "t" + i, label: t, large: true })).join("")}</div>
      <hr class="divider" style="margin:20px 0 16px" />
      ${UI.banner("Seguro activo hasta finalizar el servicio", "", { compact: true })}`,
    footer: `<button class="btn btn--primary" data-go="/tecnico/confirmar">Finalizar servicio</button>`,
  }),
});

/* ---------- Confirmar término ---------- */
Router.add({
  path: "/tecnico/confirmar", flow: "tecnico-servicio", label: "Confirmar término", indexPath: "/tecnico/confirmar", back: "/tecnico/comenzando",
  render: () => UI.screen({
    status: { kind: "active", icon: "checkCircle", text: "Servicio en curso" },
    body: `
      <h1 style="font-size:17px;font-weight:500">Confirmar término del servicio</h1>
      <p style="font-size:10.5px;color:var(--muted);margin:3px 0 12px">Marca las tres casillas para cerrar el servicio</p>
      <hr class="divider" style="margin:0 0 18px" />
      <h2 class="t-center" style="font-size:18px;font-weight:500;line-height:1.25;margin-bottom:16px">¿Seguro que quieres finalizar el servicio?</h2>
      <div class="stack-16">${[
        "¿Confirmas que el trabajo realizado está finalizado y en orden?",
        "¿Confirmas el pago del cliente?",
        "¿Confirmas la conformidad de ambas partes?",
      ].map((t, i) => UI.check({ id: "c" + i, label: t, large: true })).join("")}</div>`,
    footer: `<button class="btn btn--primary" id="fin" type="button" disabled>Confirmar y finalizar</button>`,
  }),
  mount(view) {
    const boxes = [...view.querySelectorAll('input[type="checkbox"]')], btn = view.querySelector("#fin");
    boxes.forEach((b) => b.addEventListener("change", () => (btn.disabled = !boxes.every((x) => x.checked))));
    btn.addEventListener("click", () => Router.go("/tecnico/pago-recibido"));
  },
});

/* ---------- Pago recibido ---------- */
Router.add({
  path: "/tecnico/pago-recibido", flow: "tecnico-servicio", label: "Pago recibido", indexPath: "/tecnico/pago-recibido", back: "/tecnico/perfil",
  render: () => {
    const s = DB.split, gross = s.net + s.afp + s.fonasa + s.fee;
    const row = (l, v) => `<div class="kv"><span>${l}</span><span>− ${money(v)}</span></div>`;
    return UI.screen({
      logo: false,
      body: `
        <div class="done-check" style="margin-top:0">${Icon("check", 44)}</div>
        <div class="done-title">¡Pago recibido!</div>
        <div class="net-card"><span>Recibes en tu cuenta (líquido)</span><strong>${money(s.net)}</strong></div>
        <div class="breakdown">
          <div class="kv"><span>El cliente pagó</span><strong>${money(gross)}</strong></div>
          ${row("Cotización AFP", s.afp)}${row("Cotización Fonasa", s.fonasa)}${row("Seguro de accidentes y plataforma", s.fee)}
          <div class="kv kv--total"><span>Te queda</span><span>${money(s.net)}</span></div>
        </div>
        <div style="margin-top:14px">${UI.banner("Protección activada automáticamente", "No tienes que hacer ningún trámite", { compact: true })}</div>`,
      footer: `<button class="btn btn--primary" data-go="/tecnico/resumen">Ver mis ganancias</button>`,
    });
  },
});

/* ---------- Resumen mensual ---------- */
Router.add({
  path: "/tecnico/resumen", flow: "tecnico-servicio", label: "Resumen mensual", indexPath: "/tecnico/resumen", back: "/tecnico/perfil",
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:500;margin:2px 0 16px">Mis ganancias del mes</h1>
      <div class="net-card" style="margin:0 0 12px"><span>Líquido recibido</span><strong>$268.320</strong></div>
      <div class="stat-grid"><div class="stat"><span>Cobrado a clientes</span><strong>$312.000</strong></div><div class="stat"><span>Servicios</span><strong>8</strong></div></div>
      <hr class="divider" style="margin:18px 0 12px" />
      <h2 style="font-size:16px;font-weight:500;margin-bottom:6px">Descuentos del mes</h2>
      <div class="kv"><span>Cotización AFP</span><strong class="c-navy">$18.720</strong></div>
      <div class="kv"><span>Cotización Fonasa</span><strong class="c-navy">$12.480</strong></div>
      <div class="kv"><span>Seguro de accidentes y plataforma</span><strong class="c-navy">$12.480</strong></div>
      <button class="btn btn--sm" style="margin:10px 0 4px" data-go="/tecnico/pago-recibido">Ver último pago</button>
      <hr class="divider" style="margin:14px 0 12px" />
      <h2 style="font-size:16px;font-weight:500;margin-bottom:8px">Reputación</h2>
      <div class="rating-row" style="margin:0;font-size:12.5px;color:#4a5568">${UI.stars(4.2, 20)}<span>4.2 - 28 Reseñas</span></div>`,
  }),
});
