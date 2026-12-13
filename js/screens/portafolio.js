/* ==========================================================
   Portafolio público del técnico
   Perfil público → Trabajos realizados → Detalle del trabajo
   Se registra dos veces: vista del técnico (/tecnico/…) y vista del cliente (/cliente/tecnico/:id/…)
   ========================================================== */
const jobById = (id) => DB.jobs.find((j) => j.id === id) || DB.jobs[0];
const serviceLabel = (id) => (DB.services.find((x) => x.id === id) || {}).label || "";

function registerPortfolio({ listPath, detailPath, listBack, indexList, indexDetail, flow, techOf, listLink, detailLink }) {
  Router.add({
    path: listPath, flow, label: "Trabajos realizados", indexPath: indexList, back: listBack,
    render: (p) => {
      const t = techOf(p), jobs = jobsOf(t.id), rubro = serviceLabel(t.service).toLowerCase();
      return UI.screen({
        body: `
          <h1 class="t-h2" style="font-weight:500;margin-top:2px">Trabajos realizados</h1>
          <div style="font-size:17px;margin-top:4px">${esc(t.name)}</div>
          <p class="t-sub" style="margin:2px 0 14px">${flow.startsWith("tecnico") ? "Mis Pegas de electricista" : `Conoce algunos de sus trabajos de ${esc(rubro)}.`}</p>
          ${jobs.length ? `<ul class="stack-12">${jobs.map((j) => `
            <li class="job-card"><img src="${j.img}" alt="${esc(j.title)}" loading="lazy" />
              <div class="job-card__body"><div><div class="job-card__title">${esc(j.title)}</div><div class="job-card__cat" style="margin-top:12px">${esc(j.category)}</div></div>
              <a class="btn btn--sm" style="align-self:flex-start" href="#${detailLink(p, j.id)}">Ver detalle</a></div></li>`).join("")}</ul>`
            : `<p class="t-center t-sub" style="padding:28px 8px">Aún no hay trabajos publicados.</p>`}`,
      });
    },
  });

  Router.add({
    path: detailPath, flow, label: "Detalle del trabajo", indexPath: indexDetail, back: (p) => listLink(p),
    render: (p) => {
      const j = jobById(p.job);
      return UI.screen({
        body: `
          <h1 class="t-h2" style="font-weight:500;margin-top:2px">${esc(j.title)}</h1>
          <div class="job-meta">${esc(j.category)} · ${j.status}</div>
          <img class="job-hero" src="${j.img}" alt="${esc(j.title)}" />
          <h2 style="font-size:16px;font-weight:500;margin-bottom:6px">Sobre este trabajo</h2>
          <p style="font-size:13px;line-height:1.45;color:#3a4150;margin-bottom:12px">${j.about}</p>
          <div class="box-ice"><div style="font-size:14px;font-weight:500;color:var(--navy);margin-bottom:6px">Tareas realizadas</div>
            <ul class="job-tasks">${j.tasks.map((t) => `<li>${Icon("check", 14)}<span>${t}</span></li>`).join("")}</ul></div>`,
        footer: `<button class="btn btn--soft" data-go="${listLink(p)}">Volver a trabajos</button>`,
      });
    },
  });
}

/* Vista del técnico */
registerPortfolio({
  flow: "tecnico-portafolio",
  listPath: "/tecnico/trabajos", detailPath: "/tecnico/trabajos/:job",
  listBack: "/tecnico/perfil-publico",
  indexList: "/tecnico/trabajos", indexDetail: "/tecnico/trabajos/cableado",
  techOf: () => selfTech(),
  listLink: () => "/tecnico/trabajos",
  detailLink: (_, job) => `/tecnico/trabajos/${job}`,
});

/* Vista del cliente (desde el perfil del técnico) */
registerPortfolio({
  flow: "cliente",
  listPath: "/cliente/tecnico/:id/trabajos", detailPath: "/cliente/tecnico/:id/trabajos/:job",
  listBack: (p) => `/cliente/tecnico/${p.id}`,
  indexList: "", indexDetail: "",
  techOf: (p) => techById(p.id),
  listLink: (p) => `/cliente/tecnico/${p.id}/trabajos`,
  detailLink: (p, job) => `/cliente/tecnico/${p.id}/trabajos/${job}`,
});

/* ---------- Mi perfil público (así me ven los clientes) ---------- */
Router.add({
  path: "/tecnico/perfil-publico", flow: "tecnico-portafolio", label: "Mi perfil público", indexPath: "/tecnico/perfil-publico", back: "/tecnico/perfil",
  render: () => {
    const t = selfTech(), n = jobsOf(t.id).length;
    return UI.screen({
      body: `
        <h1 style="font-size:16px;font-weight:600;margin:8px 0 14px">Mi perfil público</h1>
        <p class="t-sub" style="margin:-6px 0 12px;font-size:12px">Así te ven los clientes cuando buscan técnicos.</p>
        ${UI.techIntro(t)}
        <hr class="divider" style="margin:16px 0 14px" />
        <h2 class="sec-title">Reseñas</h2>
        ${UI.reviewCards(t.reviews)}`,
    });
  },
});
