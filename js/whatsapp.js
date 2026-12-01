/**
 * whatsapp.js
 * ---------------------------------------------------------
 * Modal de WhatsApp, apertura de wa.me y utilidades de copia.
 * No necesita backend: todo se hace en el navegador del usuario.
 * ---------------------------------------------------------
 */

/** Abre el modal con un mensaje prellenado (o el de la intención actual) */
function openWhatsAppDrawer(customText) {
  const textarea = document.getElementById("modal-wa-textarea");
  const defaultMsg = typeof buildIntentMessage === "function"
    ? buildIntentMessage()
    : `Hola ${CONFIG.advisorShort}, vi tu perfil y quiero conversar.`;

  textarea.value = customText || defaultMsg;
  document.getElementById("modal-wa-status").classList.add("hidden");

  const modal = document.getElementById("wa-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

/** Cierra el modal de WhatsApp */
function closeWhatsAppDrawer() {
  const modal = document.getElementById("wa-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

/** Abre WhatsApp Web / App con el mensaje del textarea del modal */
function openExternalWhatsAppFromModal() {
  const msg = document.getElementById("modal-wa-textarea").value.trim() ||
    (typeof buildIntentMessage === "function" ? buildIntentMessage() : "");

  document.getElementById("modal-wa-status").classList.remove("hidden");

  // Construye el enlace oficial de WhatsApp
  const url = `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Copia el mensaje del modal al portapapeles */
function copyModalWhatsApp() {
  const msg = document.getElementById("modal-wa-textarea").value.trim();
  copyStringToClipboard(msg, () => {
    const statusEl = document.getElementById("modal-wa-status");
    statusEl.textContent = "✓ Mensaje copiado al portapapeles. Listo para pegar en WhatsApp.";
    statusEl.classList.remove("hidden");
  });
}

/** Copia cualquier texto al portapapeles (API moderna + fallback) */
function copyStringToClipboard(text, onSuccess) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (onSuccess) onSuccess();
    }).catch(() => fallbackCopy(text, onSuccess));
  } else {
    fallbackCopy(text, onSuccess);
  }
}

/** Fallback para navegadores antiguos */
function fallbackCopy(text, onSuccess) {
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    if (onSuccess) onSuccess();
  } catch (err) {
    if (onSuccess) onSuccess();
  }
}

// Cerrar el modal si el usuario hace clic fuera del contenido
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("wa-modal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === this) closeWhatsAppDrawer();
    });
  }
});