/* ==========================================================
   Cliente · Servicio y pago
   Presupuesto → En camino → En progreso → Reseña → Pago → Distribución
   ========================================================== */
const curTech = () => techById((State.job && State.job.techId) || "franco");
const stage = (s) => { if (State.job) State.job.stage = s; };
const shortName = (full) => { const p = full.split(" "); return p.length > 2 ? `${p[0]} ${p[1]} ${p[2][0]}.` : full; };
const total = () => DB.quote.reduce((a, l) => a + l.amount, 0);

/* ---------- Presupuesto digital ---------- */
Router.add({
  path: "/cliente/presupuesto", flow: "cliente-servicio", label: "Presupuesto", indexPath: "/cliente/presupuesto",
  back: () => `/cliente/contratar/${curTech().id}`,
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:500;margin-top:2px">Presupuesto Digital</h1>
      <p style="font-size:11.5px;margin:2px 0 14px">${esc(firstName(curTech().name))} generó este presupuesto en el lugar</p>
      <hr class="divider" style="margin:0 0 10px" />
      <div class="quote-lines">${DB.quote.map((l) => `<div class="kv"><span>${l.label}</span><span>${money(l.amount)}</span></div>`).join("")}</div>
      <hr class="divider" style="margin:12px 0 4px" />
      <div class="quote-total"><span style="font-size:12.5px">Total</span><strong style="font-weight:500">${money(total())}</strong></div>
      <div style="margin-top:22px">${UI.banner("Seguro de accidentes incluido", "", { compact: true })}</div>`,
    footerRow: true,
    footer: `<button class="btn btn--outline btn--md" id="rechazar" type="button">Rechazar</button>
             <button class="btn btn--primary btn--md" id="aceptar" type="button">Aceptar</button>`,
  }),
  mount(view) {
    stage("presupuesto");
    view.querySelector("#rechazar").addEventListener("click", () => { State.job = null; Toast.show("Presupuesto rechazado"); Router.go("/cliente/buscar"); });
    view.querySelector("#aceptar").addEventListener("click", () => {
      if (!State.job) State.job = { techId: "franco", code: "3346" };
      stage("camino"); Router.go("/cliente/en-camino");
    });
  },
});

/* ---------- En camino ---------- */
Router.add({
  path: "/cliente/en-camino", flow: "cliente-servicio", label: "En camino", indexPath: "/cliente/en-camino", back: "/cliente/presupuesto",
  render: () => {
    const t = curTech();
    return UI.screen({
      status: { kind: "info", icon: "clock", text: `<span id="eta">En camino - 8 min.</span>` },
      body: `
        <button type="button" class="box-black btn--map-live" id="live" style="display:flex;align-items:center;gap:12px;width:100%;height:56px;font-size:15px;letter-spacing:.02em;text-align:left">
          ${Icon("map", 24)} UBICACIÓN EN TIEMPO REAL</button>
        <div class="profile-head" style="margin:16px 0 10px">${UI.avatar()}
          <div><div style="font-size:15px;font-weight:600">${esc(t.name)}</div>
          <div class="tech-item__row" style="margin-top:2px">${UI.stars(t.rating, 10)}<span>${t.rating}</span></div></div></div>
        ${UI.banner("Seguro de accidentes activo", "Seguro contra accidentes activo durante la visita", { compact: true })}
        <div style="margin-top:10px;font-size:15.5px">Código de llegada: <strong style="font-size:17px">${(State.job && State.job.code) || "3346"}</strong></div>
        <p style="font-size:11px;color:var(--muted);margin:2px 0 14px">Entrégale este código al técnico para marcar su llegada</p>
        <button class="btn btn--outline btn--md" id="msg" type="button" style="color:#333">${Icon("message", 16)} Enviar un mensaje</button>`,
      footer: `<button class="proto-hint" id="simular" type="button">Prototipo · simular llegada de ${esc(firstName(t.name))} →</button>`,
    });
  },
  mount(view) {
    stage("camino");
    let min = 8;
    const iv = setInterval(() => { if (min > 1) { min--; const e = view.querySelector("#eta"); if (e) e.textContent = `En camino - ${min} min.`; } }, 5000);
    view.querySelector("#live").addEventListener("click", () => Sheet.open(`
      <h2 class="t-h2" style="margin-bottom:4px">Ubicación en tiempo real</h2>
      <p class="t-sub" style="margin-bottom:10px">${esc(firstName(curTech().name))} llega en ${min} min.</p>
      <div class="map">${MapSVG(0, { route: true })}</div>
      <button class="btn btn--primary" data-close style="margin-top:14px">Cerrar</button>`));
    view.querySelector("#msg").addEventListener("click", () => Sheet.open(`
      <h2 class="t-h2" style="margin-bottom:6px">Mensaje a ${esc(firstName(curTech().name))}</h2>
      <div class="chat-log" id="log"><div class="chat-msg chat-msg--in">¡Hola! Voy en camino 👷</div></div>
      <div class="field"><input class="field__input" id="chat-in" placeholder="Escribe un mensaje" /></div>
      <button class="btn btn--primary" id="chat-send" style="margin-top:12px">Enviar</button>`, (w) => {
      const log = w.querySelector("#log"), inp = w.querySelector("#chat-in");
      const send = () => {
        const v = inp.value.trim(); if (!v) return;
        log.insertAdjacentHTML("beforeend", `<div class="chat-msg">${esc(v)}</div>`); inp.value = ""; log.scrollTop = log.scrollHeight;
        setTimeout(() => { log.insertAdjacentHTML("beforeend", `<div class="chat-msg chat-msg--in">Recibido, llego en unos minutos.</div>`); log.scrollTop = log.scrollHeight; }, 1200);
      };
      w.querySelector("#chat-send").addEventListener("click", send);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });
      inp.focus();
    }));
    view.querySelector("#simular").addEventListener("click", () => { stage("progreso"); Router.go("/cliente/en-progreso"); });
    return () => clearInterval(iv);
  },
});

/* ---------- En progreso ---------- */
const TASKS = ["Diagnóstico completado", "Materiales instalados", "Prueba final de instalación"];
Router.add({
  path: "/cliente/en-progreso", flow: "cliente-servicio", label: "En progreso", indexPath: "/cliente/en-progreso", back: "/cliente/en-camino",
  render: () => UI.screen({
    status: { kind: "active", icon: "checkCircle", text: "Servicio en curso" },
    body: `
      <h1 class="t-h2" style="font-weight:500;margin-top:2px">${esc(firstName(curTech().name))} está trabajando</h1>
      <p style="font-size:10.5px;color:var(--muted);margin:3px 0 12px">Instalación eléctrica - Iniciando 10:15</p>
      <hr class="divider" style="margin:0 0 14px" />
      <ul class="stack-12" id="tasks" style="font-size:14.5px">
        ${TASKS.map((t, i) => `<li data-i="${i}" style="display:flex;align-items:center;gap:10px;${i === 2 ? "color:var(--muted);padding-left:30px" : "color:#5b6573"}">
          ${i < 2 ? `<span style="color:#fff;background:var(--ok);border-radius:50%;width:20px;height:20px;display:grid;place-items:center">${Icon("check", 13)}</span>` : ""}<span>${t}</span></li>`).join("")}
      </ul>
      <hr class="divider" style="margin:16px 0" />
      ${UI.banner("Seguro activo hasta finalizar el servicio", "", { compact: true })}`,
    footer: `<button class="proto-hint" id="simular" type="button">Prototipo · simular que el servicio termina →</button>`,
  }),
  mount(view) {
    stage("progreso");
    let t;
    view.querySelector("#simular").addEventListener("click", () => {
      const li = view.querySelector('#tasks li[data-i="2"]');
      li.style.paddingLeft = "0"; li.style.color = "#5b6573";
      li.insertAdjacentHTML("afterbegin", `<span style="color:#fff;background:var(--ok);border-radius:50%;width:20px;height:20px;display:grid;place-items:center">${Icon("check", 13)}</span>`);
      t = setTimeout(() => { stage("resena"); Router.go("/cliente/resena"); }, 800);
    });
    return () => clearTimeout(t);
  },
});

/* ---------- Reseña ---------- */
Router.add({
  path: "/cliente/resena", flow: "cliente-servicio", label: "Reseña", indexPath: "/cliente/resena", back: "/cliente/en-progreso",
  render: () => UI.screen({
    status: { kind: "done", icon: "checkCircle", text: "Pega completada" },
    body: `
      <h1 class="t-h3 t-center" style="font-weight:500;margin-top:6px">¿Cómo estuvo el servicio?</h1>
      <div class="t-center" style="margin:14px 0"><div class="stars stars--btn" id="rate" role="radiogroup" aria-label="Calificación">
        ${[1, 2, 3, 4, 5].map((i) => `<button type="button" role="radio" aria-checked="false" aria-label="${i} estrellas" data-v="${i}"><span class="star-ico">${Icon("star", 34)}</span></button>`).join("")}</div></div>
      <div>${UI.field({ id: "texto", icon: "message", placeholder: "Escribe una reseña (opcional)", multi: true, value: State.review.text })}</div>
      <hr class="divider" style="margin:16px 0" />
      <p class="t-center" style="font-size:13px;color:#5b6573;line-height:1.4">Tu reseña queda verificada en el perfil de ${esc(firstName(curTech().name))}</p>
      <div style="margin-top:22px">${UI.banner("Seguro activo hasta finalizar el servicio", "", { compact: true })}</div>`,
    footer: `<button class="btn btn--primary btn--md" id="fin" type="button" disabled>Finalizar</button>`,
  }),
  mount(view) {
    const paint = (n) => view.querySelectorAll("#rate button").forEach((b) => {
      const on = +b.dataset.v <= n;
      b.setAttribute("aria-checked", +b.dataset.v === n);
      const svg = b.querySelector("svg");
      svg.setAttribute("fill", on ? "currentColor" : "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.6");
    });
    paint(State.review.stars);
    view.querySelector("#fin").disabled = !State.review.stars;
    view.querySelector("#rate").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      State.review.stars = +b.dataset.v; paint(State.review.stars); view.querySelector("#fin").disabled = false;
    });
    view.querySelector("#fin").addEventListener("click", () => {
      State.review.text = view.querySelector("#texto").value.trim();
      stage("pago"); Router.go("/cliente/pago");
    });
  },
});

/* ---------- Pago ---------- */
Router.add({
  path: "/cliente/pago", flow: "cliente-servicio", label: "Método de pago", indexPath: "/cliente/pago", back: "/cliente/resena",
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:500;margin:2px 0 16px">Pagar Servicio</h1>
      <div class="amount-card"><strong>${money(total())}</strong><span>Instalación eléctrica - ${esc(shortName(curTech().name))}</span></div>
      <hr class="divider" style="margin:16px 0 24px" />
      <div class="stack-16" role="radiogroup" aria-label="Método de pago" id="methods">
        <button type="button" class="pay-option" role="radio" data-m="card" aria-checked="${State.payMethod === "card"}">${Icon("card", 20)}<span>Tarjeta ...4417<small>Débito</small></span></button>
        <button type="button" class="pay-option" role="radio" data-m="qr" aria-checked="${State.payMethod === "qr"}">${Icon("qrPhone", 20)}<span>Transferencia/QR</span></button>
      </div>`,
    footer: `<button class="btn btn--primary" id="pagar" type="button">Pagar ${money(total())}</button>`,
  }),
  mount(view) {
    view.querySelector("#methods").addEventListener("click", (e) => {
      const b = e.target.closest(".pay-option"); if (!b) return;
      State.payMethod = b.dataset.m;
      view.querySelectorAll(".pay-option").forEach((x) => x.setAttribute("aria-checked", x === b));
    });
    const btn = view.querySelector("#pagar");
    btn.addEventListener("click", () => {
      btn.disabled = true; btn.innerHTML = `<span class="spinner-sm"></span> Procesando pago…`;
      setTimeout(() => { stage("distribucion"); Router.go("/cliente/distribucion"); }, 1200);
    });
  },
});

/* ---------- Distribución automática ---------- */
Router.add({
  path: "/cliente/distribucion", flow: "cliente-servicio", label: "Distribución", indexPath: "/cliente/distribucion", back: "/cliente/pago",
  render: () => {
    const s = DB.split;
    return UI.screen({
      body: `
        <h1 class="t-h2" style="font-weight:500;margin-top:2px">Distribución automática</h1>
        <p style="font-size:11.5px;margin:2px 0 14px">El sistema distribuye tu pago al instante</p>
        <div class="kv kv--lg"><span style="font-size:13px">Total pagado</span><strong style="font-size:17px">${money(total())}</strong></div>
        <hr class="divider" style="margin:8px 0" />
        <div class="pay-split">
          <div class="kv"><span>Líquido para ${esc(firstName(curTech().name))}</span><strong class="c-navy">${money(s.net)}</strong></div>
          <div class="kv"><span>Cotización AFP</span><strong class="c-orange">${money(s.afp)}</strong></div>
          <div class="kv"><span>Cotización Fonasa</span><strong class="c-orange">${money(s.fonasa)}</strong></div>
          <div class="kv"><span>Seguro de accidentes y plataforma</span><strong class="c-gray">${money(s.fee)}</strong></div>
        </div>
        <hr class="divider" style="margin:8px 0 24px" />
        ${UI.banner("Seguro de accidentes activado", "")}`,
      footer: `<button class="btn btn--primary" id="cont" type="button">Continuar</button>`,
    });
  },
  mount(view) {
    view.querySelector("#cont").addEventListener("click", () => {
      State.job = null; State.review = { stars: 0, text: "" }; State.search = { service: null, query: "", comuna: "" };
      Toast.show("¡Listo! Gracias por usar PegaFija");
      Router.go("/cliente/buscar");
    });
  },
});
