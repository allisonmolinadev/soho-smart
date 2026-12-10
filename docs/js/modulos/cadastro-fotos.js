/* =========================================================================
   cadastro-fotos.js — troca as fotos da seção de cadastro ([data-troca-fotos])
   com transição suave (opacidade) a cada 5s. Só roda com a seção na tela e
   a aba visível; com "reduzir movimento" fica parada na primeira foto.
   ========================================================================= */

const INTERVALO = 5000;

export function iniciarCadastroFotos() {
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-troca-fotos]").forEach((caixa) => {
    const fotos = Array.from(caixa.querySelectorAll(".cadastro__foto"));
    if (fotos.length < 2 || reduzir) return;

    let atual = 0;
    let timer = null;
    let visivel = false;

    const trocar = () => {
      fotos[atual].classList.remove("is-ativa");
      atual = (atual + 1) % fotos.length;
      fotos[atual].classList.add("is-ativa");
    };
    const ligar = () => {
      if (!timer && visivel && !document.hidden) timer = setInterval(trocar, INTERVALO);
    };
    const desligar = () => { clearInterval(timer); timer = null; };

    new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      visivel ? ligar() : desligar();
    }).observe(caixa);
    document.addEventListener("visibilitychange", () => (document.hidden ? desligar() : ligar()));
  });
}