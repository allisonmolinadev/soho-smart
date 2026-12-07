/* =========================================================================
   localizacao.js
   - Imagem do mapa (PNG): se o arquivo falhar ao carregar, esconde o
     bloco em produção ou mostra um placeholder em modo-dev.
   - Mapa do Google (iframe): respeita o aviso de cookies.
       • "aceitar" → o iframe carrega quando a seção entra na viewport.
       • "recusar" / pendente → mostra um quadro cinza com texto
         "O mapa interativo é carregado pelo Google Maps." + botão
         "Carregar mapa". O clique carrega só este iframe (sem mexer
         na decisão de cookies).
   - O botão "Ver no Google Maps" funciona sempre; é só um link.
   ========================================================================= */

import { config } from "../config.js";

const CHAVE_COOKIES = "soho:cookies";

export function iniciarLocalizacao() {
  cuidarImagemDoMapa();
  cuidarMapaDoGoogle();
}

/* ---------- Imagem PNG do mapa ---------- */
function cuidarImagemDoMapa() {
  const bloco = document.querySelector("[data-mapa-imagem]");
  if (!bloco) return;
  const img = bloco.querySelector("img");
  if (!img) return;

  const tratar = () => {
    const emDev = document.documentElement.classList.contains("modo-dev");
    if (emDev) {
      bloco.classList.add("localizacao__mapa--faltando");
    } else {
      bloco.hidden = true;
    }
  };

  // Se a imagem já falhou antes do JS rodar
  if (img.complete && img.naturalWidth === 0) {
    tratar();
    return;
  }
  img.addEventListener("error", tratar, { once: true });
}

/* ---------- Mapa do Google (iframe) com cookie gate ---------- */
function cuidarMapaDoGoogle() {
  const slot = document.querySelector("[data-mapa-google]");
  if (!slot) return;

  const url = config.MAPA_EMBED_URL;
  if (!url) {
    slot.hidden = true;
    return;
  }

  const decisao = lerDecisaoCookies();
  if (decisao === "aceitar") {
    carregarAoAparecer(slot, url);
    return;
  }

  renderizarPlaceholder(slot, url);

  // Se o usuário aceitar depois pelo banner de cookies, carrega automaticamente.
  document.addEventListener(
    "soho:analytics-pronto",
    () => {
      if (slot.querySelector("iframe")) return;
      carregarIframe(slot, url);
    },
    { once: true }
  );
}

function lerDecisaoCookies() {
  try { return localStorage.getItem(CHAVE_COOKIES); } catch { return null; }
}

function carregarAoAparecer(slot, url) {
  if (!("IntersectionObserver" in window)) {
    carregarIframe(slot, url);
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          carregarIframe(slot, url);
          obs.disconnect();
          return;
        }
      }
    },
    { rootMargin: "200px 0px" }
  );
  obs.observe(slot);
}

function renderizarPlaceholder(slot, url) {
  slot.classList.add("localizacao__google--placeholder");
  slot.innerHTML = `
    <p class="localizacao__google-aviso">O mapa interativo é carregado pelo Google Maps.</p>
    <button type="button" class="btn localizacao__google-carregar" data-mapa-carregar>
      <svg class="btn__seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M7 7l10 10M17 7v10H7"/></svg>
      Carregar mapa
    </button>
  `;
  slot.querySelector("[data-mapa-carregar]").addEventListener("click", () => {
    carregarIframe(slot, url);
  });
}

function carregarIframe(slot, url) {
  slot.classList.remove("localizacao__google--placeholder");
  slot.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.className = "localizacao__google-iframe";
  iframe.src = url;
  iframe.title = "Mapa da localização do SoHo Smart";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "no-referrer-when-downgrade";
  iframe.allowFullscreen = true;
  slot.appendChild(iframe);
}
