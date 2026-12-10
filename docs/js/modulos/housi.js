/* =========================================================================
   housi.js
   Botão "Conheça a Housi" da seção FAJ Invest & Housi (home).
   - Destino em config.URL_PAGINA_HOUSI.
   - Vazio: o botão continua com data-dev-apenas (oculto no site
     publicado, visível em ?dev=1).
   - URL externa (outro domínio): abre em nova aba, com rótulo acessível.
   ========================================================================= */

export function iniciarHousi(config) {
  const cta = document.querySelector("[data-housi-cta]");
  if (!cta) return;

  const url = (config?.URL_PAGINA_HOUSI || "").trim();
  if (!url) return;

  cta.href = url;
  cta.removeAttribute("data-dev-apenas");

  let externo = false;
  try {
    externo = new URL(url, location.href).origin !== location.origin;
  } catch {}

  if (externo) {
    cta.target = "_blank";
    cta.rel = "noopener";
    cta.setAttribute("aria-label", "Conheça a Housi (abre em nova aba)");
  }
}
