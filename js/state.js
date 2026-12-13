/* ==========================================================
   Estado global del prototipo (en memoria)
   ========================================================== */
(function () {
  const initial = () => ({
    user: { name: "", rut: "", phone: "", comuna: "" },
    prefs: { services: [], freq: "", touched: false },
    tech: { name: "", rut: "", phone: "", comuna: "", credentialFile: "", viaHistory: false, rate: "", bio: "" },

    search: { service: null, query: "", comuna: "" },
    mapView: 0,

    /* Trabajo en curso (lado cliente) */
    job: null, // { techId, problem, when, address, stage }
    review: { stars: 0, text: "" },
    payMethod: "card",
  });

  window.State = Object.assign(initial(), {
    reset() {
      Object.assign(this, initial());
    },
  });
})();
