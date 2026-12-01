/**
 * main.js
 * ---------------------------------------------------------
 * Inicialización general de la página.
 * Se ejecuta cuando el DOM ya está listo.
 * ---------------------------------------------------------
 */

document.addEventListener("DOMContentLoaded", () => {
  // Inicializa el reproductor y la lista de videos
  if (typeof syncVideoPlayerUI === "function") {
    syncVideoPlayerUI();
    renderVideoPlaylist();
  }

  // Inicializa la vista previa del mensaje de intención
  if (typeof refreshIntentMessage === "function") {
    refreshIntentMessage();
  }

  // Observador de scroll: hace aparecer los elementos .reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-shown");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
});