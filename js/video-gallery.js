/**
 * video-gallery.js
 * ---------------------------------------------------------
 * Galería de videos verticales (formato 9:16).
 * Soporta:
 *   - Videos locales con la etiqueta <video> (.webm / .mp4)
 *   - Enlaces de TikTok (poster + botón "Ver en TikTok")
 * ---------------------------------------------------------
 */

let activeVideoId = 0;
let currentFilter = "todos";
let isTvPlaying = false;
let tvProgressValue = 0;
let tvTimer = null;

/** Devuelve el objeto del video actualmente seleccionado */
function getActiveVideo() {
  return CONFIG.videos.find(v => v.id === activeVideoId) || CONFIG.videos[0];
}

/** Dibuja la lista de videos según el filtro activo */
function renderVideoPlaylist() {
  const listEl = document.getElementById("video-playlist");
  if (!listEl) return;

  const filtered = currentFilter === "todos"
    ? CONFIG.videos
    : CONFIG.videos.filter(v => v.topic === currentFilter);

  listEl.innerHTML = "";

  filtered.forEach(video => {
    const isSelected = video.id === activeVideoId;
    const item = document.createElement("button");
    item.type = "button";
    item.onclick = () => selectVideo(video.id, true);
    item.className = `w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
      isSelected
        ? "bg-white border-terracotta shadow-sm"
        : "bg-white/70 hover:bg-white border-line"
    }`;

    item.innerHTML = `
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider ${isSelected ? "text-terracotta" : "text-ink-muted"}">
            ${video.topicLabel}
          </span>
          <span class="text-xs text-ink-muted">• ${video.duration}</span>
        </div>
        <p class="font-sans font-semibold text-sm text-ink">${video.title}</p>
      </div>
      <span class="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold ${
        isSelected ? "bg-terracotta text-white" : "bg-surface text-ink border border-line"
      }">
        ${isSelected ? "▶" : "→"}
      </span>
    `;
    listEl.appendChild(item);
  });
}

/** Filtra la lista por tema (todos / comprar / alquilar / vender) */
function filterVideos(topic) {
  currentFilter = topic;
  const topics = ["todos", "comprar", "alquilar", "vender"];

  topics.forEach(t => {
    const btn = document.getElementById(`filter-${t}`);
    if (!btn) return;
    if (t === topic) {
      btn.className = "px-4 py-2 rounded-full text-xs font-semibold bg-ink text-white transition-colors cursor-pointer";
    } else {
      btn.className = "px-4 py-2 rounded-full text-xs font-medium bg-white hover:bg-line/50 border border-line text-ink transition-colors cursor-pointer";
    }
  });

  const matching = topic === "todos"
    ? CONFIG.videos
    : CONFIG.videos.filter(v => v.topic === topic);

  if (matching.length > 0 && !matching.some(v => v.id === activeVideoId)) {
    activeVideoId = matching[0].id;
  }

  stopVideoPlayback();
  syncVideoPlayerUI();
  renderVideoPlaylist();
}

/** Cambia el video activo */
function selectVideo(id, autoPlay = false) {
  activeVideoId = id;
  tvProgressValue = 0;
  const progressBar = document.getElementById("tv-progress");
  if (progressBar) progressBar.style.width = "0%";

  stopVideoPlayback();
  syncVideoPlayerUI();
  renderVideoPlaylist();

  if (autoPlay) {
    setTvPlayState(true);
  }
}

/** Pasa al siguiente video de la lista completa */
function cycleNextVideo() {
  const nextId = (activeVideoId + 1) % CONFIG.videos.length;
  selectVideo(nextId, isTvPlaying);
}

/**
 * Sincroniza el reproductor visual con el video activo:
 * - Si es local → muestra <video>
 * - Si es TikTok → muestra poster + enlace
 */
function syncVideoPlayerUI() {
  const video = getActiveVideo();

  const categoryPill = document.getElementById("tv-category-pill");
  const hookEl = document.getElementById("tv-hook");
  const titleEl = document.getElementById("tv-title");
  const summaryEl = document.getElementById("tv-summary");
  const durationBadge = document.getElementById("tv-duration-badge");
  const posterImg = document.getElementById("tv-poster");
  const videoEl = document.getElementById("tv-video");
  const tiktokLink = document.getElementById("tv-tiktok-link");

  if (categoryPill) categoryPill.textContent = `${video.topicLabel} • ${video.duration}`;
  if (hookEl) hookEl.textContent = video.hook;
  if (titleEl) titleEl.textContent = video.title;
  if (summaryEl) summaryEl.textContent = video.summary;
  if (durationBadge) durationBadge.textContent = `Duración: ${video.duration}`;

  if (video.type === "local" && video.src) {
    if (posterImg) posterImg.classList.add("hidden");
    if (videoEl) {
      videoEl.classList.remove("hidden");
      videoEl.poster = video.poster;
      videoEl.src = video.src;
      videoEl.load();
    }
    if (tiktokLink) tiktokLink.classList.add("hidden");
  } else {
    if (videoEl) {
      videoEl.classList.add("hidden");
      videoEl.pause();
      videoEl.removeAttribute("src");
    }
    if (posterImg) {
      posterImg.classList.remove("hidden");
      posterImg.src = video.poster;
    }
    if (tiktokLink) {
      if (video.tiktokUrl) {
        tiktokLink.href = video.tiktokUrl;
        tiktokLink.classList.remove("hidden");
      } else {
        tiktokLink.classList.add("hidden");
      }
    }
  }
}

/** Detiene la reproducción y reinicia indicadores visuales */
function stopVideoPlayback() {
  isTvPlaying = false;
  clearInterval(tvTimer);
  tvTimer = null;

  const videoEl = document.getElementById("tv-video");
  if (videoEl) videoEl.pause();

  const iconPlay = document.getElementById("tv-icon-play");
  const iconPause = document.getElementById("tv-icon-pause");
  const eq = document.getElementById("tv-equalizer");
  const label = document.getElementById("tv-status-label");

  if (iconPlay) iconPlay.classList.remove("hidden");
  if (iconPause) iconPause.classList.add("hidden");
  if (eq) eq.classList.add("is-paused");
  if (label) label.textContent = "Toca para reproducir";
}

/** Reproduce o pausa según el parámetro */
function setTvPlayState(play) {
  const video = getActiveVideo();
  const videoEl = document.getElementById("tv-video");
  const iconPlay = document.getElementById("tv-icon-play");
  const iconPause = document.getElementById("tv-icon-pause");
  const eq = document.getElementById("tv-equalizer");
  const label = document.getElementById("tv-status-label");

  clearInterval(tvTimer);

  if (play) {
    isTvPlaying = true;
    if (iconPlay) iconPlay.classList.add("hidden");
    if (iconPause) iconPause.classList.remove("hidden");
    if (eq) eq.classList.remove("is-paused");
    if (label) label.textContent = "Reproduciendo tip...";

    if (video.type === "local" && videoEl && video.src) {
      videoEl.play().catch(() => {});
      tvTimer = setInterval(() => {
        if (videoEl.duration) {
          tvProgressValue = (videoEl.currentTime / videoEl.duration) * 100;
          const bar = document.getElementById("tv-progress");
          if (bar) bar.style.width = `${tvProgressValue}%`;
          if (videoEl.ended) {
            cycleNextVideo();
          }
        }
      }, 200);
    } else {
      tvTimer = setInterval(() => {
        tvProgressValue += 2;
        if (tvProgressValue >= 100) {
          tvProgressValue = 0;
          cycleNextVideo();
        }
        const bar = document.getElementById("tv-progress");
        if (bar) bar.style.width = `${tvProgressValue}%`;
      }, 140);
    }
  } else {
    stopVideoPlayback();
  }
}

/**
 * Al tocar el centro del reproductor:
 * - Si es TikTok y está pausado → abre el enlace de TikTok
 * - Si no → play / pause normal
 */
function toggleMainVideoPlay() {
  const video = getActiveVideo();

  if (video.type === "tiktok" && video.tiktokUrl && !isTvPlaying) {
    window.open(video.tiktokUrl, "_blank", "noopener,noreferrer");
    return;
  }

  setTvPlayState(!isTvPlaying);
}

/** Abre WhatsApp con el mensaje contextual del video activo */
function sendVideoContextToWhatsApp() {
  const video = getActiveVideo();
  openWhatsAppDrawer(video.waMessage);
}

/** Igual que sendVideoContextToWhatsApp */
function previewCurrentVideoWhatsApp() {
  const video = getActiveVideo();
  openWhatsAppDrawer(video.waMessage);
}