/* =========================================================================
   cabecalho.js
   - Alterna o header entre transparente (sobre o hero) e sólido (ao rolar).
   - Marca o link ativo conforme a seção visível no viewport.
   ========================================================================= */

export function iniciarCabecalho() {
  const cabecalho = document.querySelector(".cabecalho");
  if (!cabecalho) return;

  // Páginas internas (ex.: housi/): cabeçalho sempre sólido e sem
  // marcação de seção ativa (os links apontam para a página inicial).
  if (cabecalho.hasAttribute("data-cabecalho-solido")) return;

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

  const hero = document.querySelector(".hero");

  const porId = new Map();
  links.forEach((a) => {
    const alvo = a.getAttribute("href")?.replace(/^#/, "");
    if (!alvo) return;
    if (!porId.has(alvo)) porId.set(alvo, []);
    porId.get(alvo).push(a);
  });

  const limparTudo = () => {
    links.forEach((a) => a.removeAttribute("aria-current"));
  };

  // Enquanto o hero estiver parcialmente visível, nenhum link de seção
  // fica grifado. Só a partir do momento em que o hero sai da tela é
  // que a seção corrente passa a ser sinalizada.
  let heroVisivel = true;
  if (hero) {
    const obsHero = new IntersectionObserver(
      ([entry]) => {
        heroVisivel = entry.isIntersecting;
        if (heroVisivel) limparTudo();
      },
      { threshold: 0 }
    );
    obsHero.observe(hero);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (heroVisivel) return;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        limparTudo();
        (porId.get(id) || []).forEach((a) => a.setAttribute("aria-current", "true"));
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  secoes.forEach((s) => observer.observe(s));
}
