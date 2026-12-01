/**
 * intent-form.js
 * ---------------------------------------------------------
 * Selector de intención (comprar / alquilar / vender / TikTok)
 * + construcción del mensaje con nombre y zona opcionales.
 * ---------------------------------------------------------
 */

let selectedIntentKey = "comprar";

/** Cambia la intención activa y actualiza los estilos de los botones */
function selectIntent(key) {
  selectedIntentKey = key;

  // Quita el estado activo de todos los botones
  document.querySelectorAll(".intent-btn").forEach(btn => {
    btn.className = "intent-btn p-4 rounded-2xl border border-line bg-surface hover:border-ink/40 text-left transition-all cursor-pointer";
    const codeSpan = btn.querySelector("span:first-child");
    if (codeSpan) {
      codeSpan.className = "block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1";
    }
  });

  // Activa el botón seleccionado
  const activeBtn = document.getElementById(`intent-${key}`);
  if (activeBtn) {
    activeBtn.className = "intent-btn p-4 rounded-2xl border-2 border-terracotta bg-terracotta-tint text-left transition-all cursor-pointer";
    const activeCode = activeBtn.querySelector("span:first-child");
    if (activeCode) {
      activeCode.className = "block text-xs font-bold uppercase tracking-wider text-terracotta mb-1";
    }
  }

  refreshIntentMessage();
}

/** Arma el texto final del mensaje de WhatsApp */
function buildIntentMessage() {
  const tpl = CONFIG.intentTemplates[selectedIntentKey] || CONFIG.intentTemplates.comprar;
  const nameVal = (document.getElementById("intent-name")?.value || "").trim();
  const noteVal = (document.getElementById("intent-note")?.value || "").trim();

  const greeting = nameVal
    ? `Hola ${CONFIG.advisorShort}, soy ${nameVal}. `
    : `Hola ${CONFIG.advisorShort}, `;

  const notePart = noteVal ? ` (${noteVal})` : "";

  return `${greeting}${tpl.base}${notePart}. ${tpl.closing}`;
}

/** Actualiza la vista previa del mensaje en vivo */
function refreshIntentMessage() {
  const preview = document.getElementById("live-wa-preview");
  if (preview) {
    preview.textContent = buildIntentMessage();
  }
}

/** Abre el modal de WhatsApp con el mensaje de la intención actual */
function launchIntentWhatsApp() {
  openWhatsAppDrawer(buildIntentMessage());
}

/** Copia el mensaje de intención al portapapeles */
function copyIntentMessage() {
  const text = buildIntentMessage();
  copyStringToClipboard(text, () => {
    const fb = document.getElementById("copy-feedback");
    if (fb) {
      fb.classList.remove("opacity-0");
      setTimeout(() => fb.classList.add("opacity-0"), 2000);
    }
  });
}

/** Abre WhatsApp con consulta sobre una propiedad concreta */
function askPropertyWhatsApp(propertyLabel) {
  openWhatsAppDrawer(
    `Hola ${CONFIG.advisorShort}, vi en tu landing la oportunidad: ${propertyLabel}. ¿Me compartes más detalles y coordinamos?`
  );
}