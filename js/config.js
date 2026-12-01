/**
 * config.js
 * ---------------------------------------------------------
 * Datos centralizados de la landing.
 * Aquí cambias: número de WhatsApp, videos, plantillas de mensaje.
 *
 * Nombre de marca visible en la página: Hegel Arles Quispe Limachi
 * Autor en metadatos (SEO): Moises Alejandro Choque Choque
 * ---------------------------------------------------------
 */

const CONFIG = {
  // Número de WhatsApp (sin + ni espacios). Ejemplo Bolivia: 5917XXXXXXX
  whatsappPhone: "59173741805",

  // Nombre que se muestra en la página y en los mensajes de WhatsApp
  advisorName: "Hegel Arles Quispe Limachi",
  advisorShort: "Hegel",

  // Galería de videos
  // type: "local"  → usa la etiqueta <video> con archivo .webm / .mp4
  // type: "tiktok" → muestra poster + enlace a TikTok
  videos: [
    {
      id: 0,
      topic: "comprar",
      topicLabel: "Comprar",
      duration: "0:48",
      title: "3 papeles obligatorios antes de dar arras",
      hook: "\"No des un peso de adelanto sin pedir estos 3 papeles primero.\"",
      summary: "Revisa Folio Real reciente, ausencia de gravámenes e impuestos anuales al día antes de firmar cualquier documento de reserva.",
      poster: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=85",
      type: "tiktok",
      tiktokUrl: "https://www.tiktok.com/@tuusuario/video/1234567890", // ← cambia por tu enlace real de TikTok
      src: null,
      waMessage: "Hola Hegel, vi tu video de TikTok sobre los 3 papeles antes de dar arras y me gustaría consultarte algo sobre compra de inmueble."
    },
    {
      id: 1,
      topic: "alquilar",
      topicLabel: "Alquilar",
      duration: "0:39",
      title: "Qué revisar en el contrato de alquiler antes de mudarte",
      hook: "\"Un buen acuerdo de alquiler ahorra discusiones y gastos sorpresa después.\"",
      summary: "Claridad en expensas, estado inicial del inmueble con fotos, plazos de aviso y condiciones de devolución de garantía.",
      poster: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=85",
      type: "local",
      src: "assets/videos/contrato-alquiler.webm", // ← coloca tu archivo .webm o .mp4 aquí
      tiktokUrl: null,
      waMessage: "Hola Hegel, vi tu video sobre qué revisar en contratos de alquiler y quiero hacerte una consulta."
    },
    {
      id: 2,
      topic: "vender",
      topicLabel: "Vender / Anticrético",
      duration: "0:55",
      title: "Por qué un inmueble tarda en cerrarse y cómo ordenarlo",
      hook: "\"Publicar sin preparar la información suele frenar a los compradores serios.\"",
      summary: "Ordenar datos clave, fotos claras, precio coherente con la zona y documentos listos acelera conversaciones reales.",
      poster: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85",
      type: "tiktok",
      tiktokUrl: "https://www.tiktok.com/@tuusuario/video/9876543210",
      src: null,
      waMessage: "Hola Hegel, vi tu video de TikTok sobre ordenar un inmueble para venta o anticrético y quisiera conversar contigo."
    },
    {
      id: 3,
      topic: "comprar",
      topicLabel: "Comprar",
      duration: "0:44",
      title: "No calcules solo la cuota: suma los gastos de cierre",
      hook: "\"Tu presupuesto real empieza sumando trámites, notaría y avalúo.\"",
      summary: "Planificar un colchón para gastos asociados evita frenar el proceso a última hora cuando ya elegiste el espacio.",
      poster: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=85",
      type: "local",
      src: "assets/videos/gastos-cierre.webm",
      tiktokUrl: null,
      waMessage: "Hola Hegel, vi tu tip sobre gastos de cierre al comprar y me gustaría pedirte orientación."
    }
  ],

  // Plantillas del selector de intención (sección WhatsApp)
  intentTemplates: {
    comprar: {
      base: "vi tu perfil y busco comprar una propiedad",
      closing: "¿Podemos conversar?"
    },
    alquilar: {
      base: "vi tu perfil y busco alquilar un espacio",
      closing: "¿Tienes opciones o me puedes orientar?"
    },
    vender: {
      base: "quiero conversar sobre vender o dar en anticrético/administración una propiedad",
      closing: "¿Cómo trabajas ese proceso?"
    },
    tiktok: {
      base: "vengo de tus videos en TikTok a preguntarte algo",
      closing: "¿Tienes un momento para conversar?"
    }
  }
};