/* ==========================================================
   Router por hash (#/ruta). Cada pantalla declara:
   { path, flow, label, back, render(params), mount(view, params) -> cleanup? }
   `back` define la jerarquía: a qué pantalla vuelve la flecha.
   ========================================================== */
window.Router = {
  routes: [],
  current: null,
  _cleanup: null,

  add(def) {
    const keys = [];
    const source = def.path.replace(/:([a-zA-Z]+)/g, (_, k) => { keys.push(k); return "([^/]+)"; });
    this.routes.push(Object.assign({}, def, { re: new RegExp("^" + source + "$"), keys }));
  },

  resolve(path) {
    for (const r of this.routes) {
      const m = r.re.exec(path);
      if (m) {
        const params = {};
        r.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
        return { def: r, params };
      }
    }
    return null;
  },

  /* La ruta actual vive en memoria (_path); el hash solo se actualiza como extra,
     así la app también funciona donde el navegador no permite rutas en el hash (visores incrustados). */
  _path: null,
  hashPath() { return location.hash.replace(/^#/, "").split("?")[0]; },

  go(path) {
    this._path = path;
    try { if (location.hash !== "#" + path) location.hash = "#" + path; } catch (e) {}
    this.render();
  },

  backPath() {
    if (!this.current) return "/bienvenida";
    const { def, params } = this.current;
    return typeof def.back === "function" ? def.back(params) : def.back || "/bienvenida";
  },

  render() {
    const path = this._path || this.hashPath() || "/splash";
    this._path = path;
    const hit = this.resolve(path) || this.resolve("/bienvenida");
    const app = document.getElementById("app");

    if (this._cleanup) { try { this._cleanup(); } catch (e) {} this._cleanup = null; }
    Sheet.close();

    this.current = hit;
    const view = document.createElement("div");
    view.className = "view" + (hit.def.viewClass ? " " + hit.def.viewClass : "");
    view.dataset.route = hit.def.path;
    view.innerHTML = hit.def.render(hit.params);

    app.querySelectorAll(".view").forEach((v) => v.remove());
    app.prepend(view);

    window.Nav && Nav.mount(view, hit.def.path);
    if (hit.def.mount) this._cleanup = hit.def.mount(view, hit.params) || null;
    document.title = (hit.def.label ? hit.def.label + " · " : "") + "PegaFija";
    this.updateIndex();
  },

  /* Cerrar sesión: vacía el estado y todos los campos escritos, y vuelve a Bienvenida */
  logout() {
    window.State && State.reset();
    document.querySelectorAll("input, textarea").forEach((el) => {
      if (el.type === "checkbox" || el.type === "radio") el.checked = false; else el.value = "";
    });
    document.querySelectorAll("form").forEach((f) => f.reset());
    this.go("/bienvenida");
    window.Toast && Toast.show("Sesión cerrada");
  },

  start() {
    document.addEventListener("click", (e) => {
      const go = e.target.closest("[data-go]");
      if (go) { e.preventDefault(); this.go(go.dataset.go); return; }
      if (e.target.closest("[data-logout]")) { e.preventDefault(); this.logout(); return; }
      const back = e.target.closest("[data-back]");
      if (back) { e.preventDefault(); this.go(this.backPath()); }
    });
    window.addEventListener("hashchange", () => {
      const p = this.hashPath();
      if (p && p !== this._path) { this._path = p; this.render(); }
    });
    this.render();
  },

  /* ---------- Panel "Mapa de pantallas" ---------- */
  FLOWS: [
    ["inicio", "Inicio"],
    ["cliente-registro", "Cliente · Registro"],
    ["cliente", "Cliente · Buscar y contratar"],
    ["cliente-servicio", "Cliente · Servicio y pago"],
    ["cliente-perfil", "Cliente · Mi perfil"],
    ["tecnico-registro", "Técnico · Registro"],
    ["tecnico", "Técnico · Perfil y solicitudes"],
    ["tecnico-perfil", "Técnico · Mi información"],
    ["tecnico-servicio", "Técnico · Servicio y cobro"],
    ["tecnico-portafolio", "Técnico · Portafolio público"],
  ],

  buildIndex(el) {
    let html = `<h2>Mapa de pantallas</h2><p>Salta a cualquier pantalla del prototipo.</p>`;
    this.FLOWS.forEach(([key, title]) => {
      const items = this.routes.filter((r) => r.flow === key && r.indexPath);
      if (!items.length) return;
      html += `<h3>${title}</h3>` + items.map((r) => `<a href="#${r.indexPath}" data-path="${r.path}">${r.label}</a>`).join("");
    });
    html += `<button class="reset" type="button" id="reset-proto">Reiniciar prototipo</button>`;
    el.innerHTML = html;
    el.querySelector("#reset-proto").addEventListener("click", () => { State.reset(); this.go("/splash"); });
  },

  updateIndex() {
    const el = document.getElementById("index-panel");
    if (!el || !this.current) return;
    el.querySelectorAll("a").forEach((a) => {
      if (a.dataset.path === this.current.def.path) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  },
};
