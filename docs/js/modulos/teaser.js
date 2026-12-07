/* =========================================================================
   teaser.js
   Monta o player do teaser com base em config.TEASER_VIDEO.
   - Vazio em produção → seção fica hidden (nenhum espaço reservado).
   - Vazio em modo dev → mostra placeholder "teaser" (CSS).
   - Preenchido → remove hidden, monta capa + botão de play. O play
     substitui a capa por <video> ou <iframe> conforme a URL.
   O vídeo NUNCA toca sozinho com som.
   ========================================================================= */

export function iniciarTeaser(config) {
  const secao = document.querySelector("[data-teaser]");
  const palco = document.querySelector("[data-teaser-palco]");
  if (!secao || !palco) return;

  const url = (config?.TEASER_VIDEO || "").trim();
  const dev = document.documentElement.classList.contains("modo-dev");

  if (!url) {
    // Em dev, deixa visível com o placeholder; em produção, esconde.
    if (dev) secao.hidden = false;
    return;
  }

  // URL configurada → monta player com capa + botão de play
  secao.hidden = false;
  palco.innerHTML = "";

  if (config.TEASER_CAPA) {
    const img = document.createElement("img");
    img.className = "teaser__capa";
    img.src = config.TEASER_CAPA;
    img.alt = "Capa do vídeo teaser do SoHo Smart";
    img.loading = "lazy";
    palco.appendChild(img);
  }

  const play = document.createElement("button");
  play.type = "button";
  play.className = "teaser__play";
  play.setAttribute("aria-label", "Reproduzir vídeo teaser");
  play.innerHTML = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z"/>
    </svg>
  `;
  play.addEventListener("click", () => reproduzir(url, palco));
  palco.appendChild(play);
}

function reproduzir(url, palco) {
  palco.innerHTML = "";
  const ehEmbed = /youtube|vimeo/i.test(url);
  if (ehEmbed) {
    const iframe = document.createElement("iframe");
    iframe.src = url + (url.includes("?") ? "&" : "?") + "autoplay=1";
    iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    iframe.setAttribute("allowfullscreen", "");
    iframe.title = "Vídeo teaser do SoHo Smart";
    iframe.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;";
    palco.appendChild(iframe);
  } else {
    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;";
    palco.appendChild(video);
  }
}
