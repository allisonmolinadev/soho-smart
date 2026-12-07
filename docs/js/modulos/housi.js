/* =========================================================================
   housi.js
   Ativa o botão "Entenda essa parceria" se houver config.URL_PAGINA_HOUSI.
   Vazio → botão fica hidden (nenhum espaço reservado em produção).
   ========================================================================= */

export function iniciarHousi(config) {
  const cta = document.querySelector("[data-housi-cta]");
  if (!cta) return;

  const url = (config?.URL_PAGINA_HOUSI || "").trim();
  if (!url) return;

  cta.href = url;
  cta.hidden = false;
}
