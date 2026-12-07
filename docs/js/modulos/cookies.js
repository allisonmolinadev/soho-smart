/* =========================================================================
   cookies.js — aviso de cookies.
   - Mostra o banner só na 1ª visita (sem decisão guardada).
   - "Aceitar" grava a decisão e carrega as ferramentas de analytics
     (GTM e Meta Pixel) se estiverem configuradas em js/config.js.
   - "Recusar" grava a decisão e não carrega nada.
   - Dispara "soho:analytics-pronto" quando as ferramentas carregam.
   ========================================================================= */

import { config } from "../config.js";

const CHAVE = "soho:cookies";

export function iniciarCookies() {
  const aviso = document.querySelector("[data-cookies]");
  if (!aviso) return;

  const decisao = lerDecisao();

  if (decisao === "aceitar") {
    ativarAnalytics();
    return;
  }
  if (decisao === "recusar") return;

  // Primeira visita — mostra o aviso
  aviso.hidden = false;
  document.body.classList.add("com-cookies-aviso");

  aviso.querySelector("[data-cookies-aceitar]")?.addEventListener("click", () => {
    salvarDecisao("aceitar");
    fechar(aviso);
    ativarAnalytics();
  });

  aviso.querySelector("[data-cookies-recusar]")?.addEventListener("click", () => {
    salvarDecisao("recusar");
    fechar(aviso);
  });
}

function fechar(aviso) {
  document.body.classList.remove("com-cookies-aviso");
  aviso.remove();
}

function lerDecisao() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

function salvarDecisao(valor) {
  try { localStorage.setItem(CHAVE, valor); } catch {}
}

function ativarAnalytics() {
  if (config.GTM_ID)       carregarGTM(config.GTM_ID);
  if (config.META_PIXEL_ID) carregarMetaPixel(config.META_PIXEL_ID);

  document.dispatchEvent(new CustomEvent("soho:analytics-pronto"));

  // Propaga evento de cadastro-sucesso para GTM e Meta Pixel
  document.addEventListener("soho:cadastro-sucesso", () => {
    window.dataLayer?.push({ event: "cadastro_sucesso" });
    window.fbq?.("track", "Lead");
  });
}

function carregarGTM(id) {
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const f = d.getElementsByTagName(s)[0];
    const j = d.createElement(s);
    const dl = l !== "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", id);
}

function carregarMetaPixel(id) {
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", id);
  window.fbq("track", "PageView");
}
