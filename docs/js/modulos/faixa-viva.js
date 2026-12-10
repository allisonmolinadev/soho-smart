/* =========================================================================
   faixa-viva.js — na faixa "Viva leve, viva smart", "Viva" fica fixo e a
   palavra ao lado alterna entre "leve" e "smart" a cada 2,6s. Só roda com
   a faixa na tela e a aba visível. Com "reduzir movimento" (ou sem JS)
   fica a frase inteira, parada.
   ========================================================================= */

const INTERVALO = 2600;

export function iniciarFaixaViva() {
  const faixa = document.querySelector("[data-faixa-viva]");
  if (!faixa) return;
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const palavras = Array.from(faixa.querySelectorAll(".faixa-viva__palavra"));
  if (reduzir || palavras.length < 2 || !("IntersectionObserver" in window)) return;

  faixa.classList.add("is-animavel");
  let atual = 0;
  let timer = null;
  let visivel = false;

  const trocar = () => {
    const sai = palavras[atual];
    atual = (atual + 1) % palavras.length;
    const entra = palavras[atual];
    sai.classList.remove("is-ativa");
    sai.classList.add("is-saindo");
    // a palavra que sai volta para baixo, sem transição, depois de sumir
    setTimeout(() => {
      sai.style.transition = "none";
      sai.classList.remove("is-saindo");
      void sai.offsetWidth;
      sai.style.transition = "";
    }, 700);
    entra.classList.add("is-ativa");
  };
  const ligar = () => {
    if (!timer && visivel && !document.hidden) timer = setInterval(trocar, INTERVALO);
  };
  const desligar = () => { clearInterval(timer); timer = null; };

  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    visivel ? ligar() : desligar();
  }).observe(faixa);
  document.addEventListener("visibilitychange", () => (document.hidden ? desligar() : ligar()));
}