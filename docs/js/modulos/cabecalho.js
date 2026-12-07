/* =========================================================================
   cabecalho.js
   - Alterna o header entre transparente (sobre o hero) e sólido (ao rolar).
   - Marca o link ativo conforme a seção visível no viewport.
   ========================================================================= */

export function iniciarCabecalho() {
  const cabecalho = document.querySelector(".cabecalho");
  if (!cabecalho) return;

  alternarCabecalho(cabecalho);
  observarSecoesAtivas();
}

function alternarCabecalho(cabecalho) {
  const hero = document.querySelector(".hero");
  let limite = calcularLimite(hero);

  const atualizar = () => {
    cabecalho.classList.toggle("cabecalho--solido", window.scrollY > limite);
  };

  const recalcular = () => {
    limite = calcularLimite(hero);
    atualizar();
  };

  atualizar();
  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", recalcular);
}

function calcularLimite(hero) {
  if (!hero) return 200;
  return Math.max(200, hero.clientHeight - 120);
}

function observarSecoesAtivas() {
  const secoes = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".cabecalho__link, .menu-mobile__link");
  if (!secoes.length || !links.length) return;

  const porId = new Map();
  links.forEach((a) => {
    const alvo = a.getAttribute("href")?.replace(/^#/, "");
    if (!alvo) return;
    if (!porId.has(alvo)) porId.set(alvo, []);
    porId.get(alvo).push(a);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((a) => a.removeAttribute("aria-current"));
        (porId.get(id) || []).forEach((a) => a.setAttribute("aria-current", "true"));
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  secoes.forEach((s) => observer.observe(s));
}
