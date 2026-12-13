/* ==========================================================
   Cliente · Buscar y contratar
   Buscador → Listado → (Mapa hiperlocal) → Perfil → Contratar
   ========================================================== */
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const serviceById = (id) => DB.services.find((s) => s.id === id);

/* Ruta a la que vuelve el cliente si tiene un trabajo en curso */
window.jobRoute = function () {
  const map = { presupuesto: "/cliente/presupuesto", camino: "/cliente/en-camino", progreso: "/cliente/en-progreso", resena: "/cliente/resena", pago: "/cliente/pago", distribucion: "/cliente/distribucion" };
  return map[State.job && State.job.stage] || "/cliente/en-camino";
};

/* ---------- Buscador (home) ---------- */
Router.add({
  path: "/cliente/buscar", flow: "cliente", label: "Buscador", indexPath: "/cliente/buscar", back: "/bienvenida",
  render: () => `
    <section class="screen">
      <header class="home__top">
        <div class="home__left">${State.job ? `<button type="button" class="badge" data-go="${jobRoute()}">Trabajo en curso</button>` : ""}</div>
        ${UI.logo()}
      </header>
      <div class="screen__body">
        <div class="stack-12">
          <div><label class="field-label" for="q">¿Qué problema tienes o a quién buscas?</label>
            ${UI.field({ id: "q", icon: "search", placeholder: "Ej: enchufe, filtración, notebook", value: State.search.query })}
            <p class="hint">Escribe el problema, el oficio o el nombre del técnico.</p></div>
          <div><label class="field-label" for="comuna">Comuna</label>${UI.field({ id: "comuna", icon: "pin", placeholder: "Ej: Curicó", value: State.search.comuna })}</div>
        </div>
        <hr class="divider" style="margin:18px 0 0" />
        <div class="section-label">O ELIGE UN SERVICIO</div>
        <div class="tiles" id="tiles">${DB.services.map((s) => `
          <button type="button" class="tile" data-id="${s.id}" aria-pressed="${State.search.service === s.id}">${Icon(s.icon, 22)}<span>${s.label}</span></button>`).join("")}
        </div>
      </div>
      <footer class="screen__footer"><button class="btn btn--primary" id="buscar" type="button">Buscar técnicos cerca de mí</button></footer>
    </section>`,
  mount(view) {
    const q = view.querySelector("#q"), comuna = view.querySelector("#comuna");
    view.querySelector("#tiles").addEventListener("click", (e) => {
      const b = e.target.closest(".tile"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      view.querySelectorAll(".tile").forEach((t) => t.setAttribute("aria-pressed", t === b && on));
      State.search.service = on ? b.dataset.id : null;
    });
    const go = () => { State.search.query = q.value.trim(); State.search.comuna = comuna.value.trim(); Router.go("/cliente/tecnicos"); };
    view.querySelector("#buscar").addEventListener("click", go);
    [q, comuna].forEach((i) => i.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); }));
  },
});

/* Palabras del problema -> rubro, para que la búsqueda entienda lo que la persona necesita */
const KEYWORDS = {
  electricidad: "enchufe luz corte cable cableado tablero lampara luminaria electricista",
  gasfiteria: "filtracion agua llave cañeria wc baño calefon gasfiter fuga",
  computacion: "computador notebook pc wifi internet red formateo virus impresora",
  mecanica: "auto freno aceite motor neumatico mecanico bateria",
  carpinteria: "mueble closet madera puerta mesa carpintero",
  pintura: "pintar pintura pared fachada barniz pintor",
  cerrajeria: "cerradura chapa llaves puerta cerrajero",
  refrigeracion: "refrigerador aire acondicionado split frio congelador",
};
/* ---------- Listado de técnicos ---------- */
function filteredTechs() {
  const { service, query, comuna } = State.search;
  let list = service ? DB.technicians.filter((t) => t.service === service) : DB.nearbyOrder.map(techById);
  if (query) {
    const n = norm(query);
    const pool = service ? list : DB.technicians;
    list = pool.filter((t) => norm([t.name, t.role, serviceById(t.service).label, t.specialties.join(" "), KEYWORDS[t.service] || ""].join(" ")).includes(n));
  }
  /* La comuna no oculta a nadie: los técnicos de esa comuna van primero y el resto, por cercanía */
  const byKm = (a, b) => a.kmNum - b.kmNum;
  if (comuna) {
    const c = norm(comuna);
    const here = (t) => norm(t.comuna).includes(c);
    list = list.slice().sort((a, b) => (here(b) - here(a)) || byKm(a, b));
  } else {
    list = list.slice().sort(byKm);
  }
  return list;
}
function listHTML(list) {
  return list.length
    ? list.map(UI.techRow).join("")
    : `<li class="t-center t-sub" style="padding:28px 8px">No encontramos técnicos con esa búsqueda.<br>Prueba con otro servicio o comuna.</li>`;
}
Router.add({
  path: "/cliente/tecnicos", flow: "cliente", label: "Técnicos cerca", indexPath: "/cliente/tecnicos", back: "/cliente/buscar",
  render: () => {
    const svc = State.search.service && serviceById(State.search.service);
    const comuna = State.search.comuna || "Curicó";
    return UI.screen({
      body: `
        <div class="stack-12">
          <div>${UI.field({ id: "q", icon: "search", placeholder: "Problema, oficio o nombre", value: State.search.query })}</div>
          <div>${UI.field({ id: "comuna", icon: "pin", placeholder: "Tu comuna", value: State.search.comuna })}</div>
        </div>
        <hr class="divider" style="margin:14px 0" />
        <div class="list-title"><h2 id="list-title">${svc ? svc.plural : "Técnicos cerca"}</h2><span id="list-sub">${esc(comuna)} · ${filteredTechs().length} cerca</span></div>
        <button type="button" class="btn btn--map" data-go="/cliente/mapa">${Icon("mapFill", 22)} MAPA HIPERLOCAL</button>
        <ul id="list" style="margin-top:6px">${listHTML(filteredTechs())}</ul>`,
    });
  },
  mount(view) {
    const q = view.querySelector("#q"), comuna = view.querySelector("#comuna");
    const refresh = () => {
      State.search.query = q.value.trim(); State.search.comuna = comuna.value.trim();
      const found = filteredTechs();
      view.querySelector("#list").innerHTML = listHTML(found);
      view.querySelector("#list-sub").textContent = (State.search.comuna || "Curicó") + " · " + found.length + " cerca";
    };
    q.addEventListener("input", refresh); comuna.addEventListener("input", refresh);
  },
});

/* ---------- Mapa hiperlocal (mapa real con Leaflet) ---------- */
const kmBetween = (a, b) => {
  const R = 6371, rad = Math.PI / 180, dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const fmtKm = (k) => (k < 10 ? k.toFixed(1) : Math.round(k)) + " km";

Router.add({
  path: "/cliente/mapa", flow: "cliente", label: "Mapa hiperlocal", indexPath: "/cliente/mapa", back: "/cliente/tecnicos",
  render: () => UI.screen({
    body: `
      <h1 class="t-h2" style="font-weight:600;margin-top:2px">Mapa Hiperlocal</h1>
      <p class="t-sub" style="color:var(--ink);font-size:12px;margin:2px 0 12px">Toca un técnico del mapa para ver su información</p>
      <div style="margin-bottom:12px">${UI.field({ id: "dir", icon: "pin", placeholder: "Ingresa una dirección" })}</div>
      <div class="chips map-filter" id="mapf">
        <button type="button" class="chip-select" data-id="" aria-pressed="${!State.search.service}">Todos</button>
        ${DB.services.map((s) => `<button type="button" class="chip-select" data-id="${s.id}" aria-pressed="${State.search.service === s.id}">${s.label}</button>`).join("")}
      </div>
      <div class="map map--live" id="map"></div>
      <div id="map-card" class="map-card"></div>`,
    footer: `<button class="btn btn--primary" id="actualizar" type="button">Actualizar</button>`,
  }),
  mount(view) {
    const $ = (q) => view.querySelector(q);
    if (!window.L) { $("#map").innerHTML = MapSVG(0); return; }

    let center = State.mapCenter || MAP_CENTER, selected = null, tilesFailed = false;
    const map = L.map($("#map"), { zoomControl: true, attributionControl: true }).setView(center, 13);
    const tiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 19,
      attribution: "© OpenStreetMap · © CARTO",
    }).addTo(map);
    tiles.on("tileerror", (e) => { e.tile.style.display = "none"; if (!tilesFailed) { tilesFailed = true; Toast.show("No se pudo cargar el mapa. Revisa tu conexión."); } });

    const me = L.marker(center, { icon: L.divIcon({ className: "", html: '<div class="me-pin"></div>', iconSize: [22, 22], iconAnchor: [11, 11] }), zIndexOffset: 1000 }).addTo(map);
    const area = L.circle(center, { radius: 3000, color: "#0196c7", weight: 2, fillColor: "#0196c7", fillOpacity: .07, interactive: false }).addTo(map);
    const layer = L.layerGroup().addTo(map);

    const icon = (t, on) => {
      const svc = serviceById(t.service);
      return L.divIcon({ className: "", iconSize: on ? [40, 40] : [32, 32], iconAnchor: on ? [20, 20] : [16, 16],
        html: `<div class="tmark ${on ? "is-on" : ""}" data-svc="${t.service}">${Icon(svc.icon, on ? 20 : 16)}</div>` });
    };
    const showCard = () => {
      const t = selected && techById(selected);
      $("#map-card").innerHTML = t
        ? `<ul>${UI.techRow(Object.assign({}, t, { km: fmtKm(kmBetween(center, [t.lat, t.lng])) + " de ti" }))}</ul>`
        : `<p class="t-sub t-center" style="padding:14px 8px">Aún no seleccionas ningún técnico.</p>`;
    };
    const draw = () => {
      layer.clearLayers();
      const svc = State.search.service;
      DB.technicians.filter((t) => !svc || t.service === svc).forEach((t) => {
        L.marker([t.lat, t.lng], { icon: icon(t, t.id === selected), title: t.name })
          .on("click", () => { selected = t.id; draw(); showCard(); map.panTo([t.lat, t.lng]); })
          .addTo(layer);
      });
    };
    draw(); showCard();

    $("#mapf").addEventListener("click", (e) => {
      const b = e.target.closest(".chip-select"); if (!b) return;
      view.querySelectorAll("#mapf .chip-select").forEach((c) => c.setAttribute("aria-pressed", c === b));
      State.search.service = b.dataset.id || null;
      if (selected && State.search.service && techById(selected).service !== State.search.service) selected = null;
      draw(); showCard();
    });

    const move = (ll) => { center = ll; State.mapCenter = ll; me.setLatLng(ll); area.setLatLng(ll); map.setView(ll, 13); showCard(); };
    $("#actualizar").addEventListener("click", async () => {
      const dir = $("#dir").value.trim();
      if (!dir) { move(center); Toast.show("Mapa actualizado"); return; }
      const btn = $("#actualizar"); btn.disabled = true;
      try {
        const q = encodeURIComponent(dir + ", Curicó, Chile");
        const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=cl&q=${q}`);
        const j = await r.json();
        if (j[0]) { move([+j[0].lat, +j[0].lon]); Toast.show("Buscando técnicos cerca de " + dir); }
        else Toast.show("No pudimos ubicar esa dirección");
      } catch (e) { Toast.show("No pudimos ubicar esa dirección. Revisa tu conexión."); }
      btn.disabled = false;
    });

    const t = setTimeout(() => map.invalidateSize({ animate: false }), 60);
    return () => { clearTimeout(t); map.off(); map.remove(); };
  },
});

/* ---------- Perfil del técnico (vista cliente) ---------- */
Router.add({
  path: "/cliente/tecnico/:id", flow: "cliente", label: "Perfil del técnico", indexPath: "/cliente/tecnico/franco", back: "/cliente/tecnicos",
  render: ({ id }) => {
    const t = techById(id), [last, ...more] = t.reviews, n = jobsOf(t.id).length;
    return UI.screen({
      body: `
        ${UI.techIntro(t)}
        <hr class="divider" style="margin:16px 0 14px" />
        <div class="box-graphite"><div class="t-h3" style="font-weight:500">Última reseña</div>
          <p class="quote" style="margin-top:6px">“${esc(last.text)}” - ${esc(last.author)}</p></div>
        ${more.length ? `<h2 class="sec-title" style="margin-top:16px">Más reseñas</h2>${UI.reviewCards(more)}` : ""}
        <hr class="divider" style="margin:16px 0 14px" />
        ${UI.banner("Seguro de accidentes incluido", "Cobertura activa durante el servicio", { compact: true })}
        <button class="btn btn--soft btn--md" style="margin-top:10px" data-go="/cliente/tecnico/${t.id}/trabajos">Ver trabajos realizados (${n})</button>`,
      footer: `<button class="btn btn--primary" data-go="/cliente/contratar/${t.id}">Contratar a ${esc(firstName(t.name))}</button>`,
    });
  },
});

/* ---------- Confirmar (contratar) ---------- */
Router.add({
  path: "/cliente/contratar/:id", flow: "cliente", label: "Confirmar", indexPath: "/cliente/contratar/franco", back: ({ id }) => `/cliente/tecnico/${id}`,
  render: ({ id }) => {
    const t = techById(id);
    return UI.screen({
      body: `
        <div class="box-black" style="margin-top:6px"><div style="font-size:12px;opacity:.85">Técnico</div>
          <div style="font-size:16px;margin-top:2px">${esc(t.name)}</div></div>
        <div class="stack-12" style="margin-top:20px">
          <div>${UI.field({ id: "problema", icon: "doc", placeholder: "Describe el problema", multi: true })}</div>
          <div><label class="field" for="cuando"><span class="field__icon">${Icon("calendar", 20)}</span>
            <select class="field__input" id="cuando" style="color:var(--placeholder)">
              <option value="" disabled selected>¿Cuando lo necesitas?</option>
              ${["Lo antes posible", "Hoy", "Mañana", "Esta semana"].map((o) => `<option style="color:var(--ink)">${o}</option>`).join("")}
            </select></label></div>
          <div>${UI.field({ id: "direccion", icon: "pin", placeholder: "Dirección", autocomplete: "street-address" })}</div>
        </div>
        <hr class="divider" style="margin:20px 0 10px" />
        <div class="kv kv--lg"><span>Tarifa estimada</span><strong style="font-weight:500">$45.000</strong></div>
        <div class="kv kv--lg"><span>Seguro incluido</span><span style="color:var(--ok)">${Icon("starBadge", 20)}</span></div>`,
      footer: `<button class="btn btn--primary" id="solicitar" type="button">Solicitar el servicio</button>`,
    });
  },
  mount(view, { id }) {
    const sel = view.querySelector("#cuando");
    sel.addEventListener("change", () => (sel.style.color = "var(--ink)"));
    view.querySelectorAll(".field__input").forEach((i) => i.addEventListener("input", () => UI.setError(view, i.id, "")));
    const btn = view.querySelector("#solicitar");
    btn.addEventListener("click", () => {
      const problem = view.querySelector("#problema").value.trim(), address = view.querySelector("#direccion").value.trim();
      let ok = true;
      if (problem.length < 5) { UI.setError(view, "problema", "Cuéntale al técnico qué ocurre"); ok = false; }
      if (address.length < 4) { UI.setError(view, "direccion", "Indica la dirección del servicio"); ok = false; }
      if (!ok) { Toast.show("Completa los campos marcados"); return; }
      btn.disabled = true; btn.innerHTML = `<span class="spinner-sm"></span> Solicitando…`;
      setTimeout(() => {
        State.job = { techId: id, problem, address, when: sel.value || "Lo antes posible", code: "3346", stage: "presupuesto" };
        Router.go("/cliente/presupuesto");
      }, 1100);
    });
  },
});
