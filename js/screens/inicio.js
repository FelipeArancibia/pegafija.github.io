/* ==========================================================
   Inicio: Splash + Bienvenida
   ========================================================== */
Router.add({
  path: "/splash", flow: "inicio", label: "Splash", indexPath: "/splash", back: "/splash",
  viewClass: "splash",
  render: () => `<img class="splash__logo" src="assets/img/logo.png" alt="PegaFija" />`,
  mount(view) {
    const next = () => Router.go(Pref.get("tutorial") ? "/bienvenida" : "/tutorial/1");
    const t = setTimeout(next, 1900);
    view.addEventListener("click", next);
    return () => clearTimeout(t);
  },
});

Router.add({
  path: "/bienvenida", flow: "inicio", label: "Bienvenida", indexPath: "/bienvenida", back: "/splash",
  viewClass: "welcome",
  render: () => `
    <div class="welcome__textsize">${UI.textBtn()}</div>
    <img class="welcome__logo" src="assets/img/logo.png" alt="PegaFija" />
    <ul class="welcome__list">
      ${["Demuestra tu competencia", "Acumula reputación", "Protégete automáticamente"]
        .map((t) => `<li><span class="check"><span class="check__box" style="background:#fff;color:var(--navy)">${Icon("check", 14)}</span></span>${t}</li>`).join("")}
    </ul>
    <div class="welcome__actions">
      <button class="role-btn" data-go="/cliente/registro/datos">${Icon("search", 30)}
        <span><strong>Soy cliente</strong><small>Necesito un técnico · Registrarme</small></span></button>
      <button class="role-btn role-btn--alt" data-go="/tecnico/registro/datos">${Icon("hammer", 30)}
        <span><strong>Soy técnico</strong><small>Ofrezco mis servicios · Registrarme</small></span></button>
      <p class="welcome__login">¿Ya tienes cuenta? Entra como <a href="#/cliente/buscar" data-go="/cliente/buscar">cliente</a> o como <a href="#/tecnico/perfil" data-go="/tecnico/perfil">técnico</a></p>
    </div>`,
});
