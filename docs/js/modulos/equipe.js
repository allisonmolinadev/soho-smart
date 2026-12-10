/* =========================================================================
   equipe.js
   Aplica config.URL_FAJ_INVEST no botão "Conheça mais sobre a FAJ Invest".
   Vazio → mantém o href escrito no HTML.
   ========================================================================= */

export function iniciarEquipe(config) {
  const link = document.querySelector("[data-faj-invest-link]");
  if (!link) return;

  const url = (config?.URL_FAJ_INVEST || "").trim();
  if (url) link.href = url;
}
