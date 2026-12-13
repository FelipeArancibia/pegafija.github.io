/* ==========================================================
   Arranque de la app
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  Router.buildIndex(document.getElementById("index-panel"));
  Pref.applyText();
  Router.start();
});
