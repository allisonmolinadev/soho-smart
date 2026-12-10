/* =========================================================================
   voltar-topo.js — botão fixo "Voltar ao topo".
   • Aparece depois de rolar uma tela inteira.
   • Rolagem suave (instantânea com prefers-reduced-motion).
   • Sobe acima do WhatsApp flutuante e do aviso de cookies quando eles
     estão na tela, para não cobri-los (variável --voltar-topo-bottom).
   ========================================================================= */

export function iniciarVoltarTopo() {
  const btn = document.querySelector("[data-voltar-topo]");
  if (!btn) return;

  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");

  function posicionar() {
    let base = window.innerWidth < 768 ? 16 : 32;
    const cookies = document.querySelector("[data-cookies]");
    if (cookies && !cookies.hidden) base = Math.max(base, cookies.offsetHeight + 16);
    const zap = document.querySelector(".whatsapp");
    if (zap) {
      const r = zap.getBoundingClientRect();
      base = Math.max(base, window.innerHeight - r.top + 12);
    }
    btn.style.setProperty("--voltar-topo-bottom", `${Math.round(base)}px`);
  }

  function atualizar() {
    btn.classList.toggle("is-visivel", window.scrollY > window.innerHeight);
    posicionar();
  }

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduzir.matches ? "auto" : "smooth" });
    document.querySelector(".cabecalho__logo")?.focus({ preventScroll: true });
  });

  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", atualizar);
  // Cookies e WhatsApp mudam sem rolagem (aceitar/recusar, inserção tardia).
  const obs = new MutationObserver(posicionar);
  obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  atualizar();
}
