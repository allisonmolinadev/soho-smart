/* =========================================================================
   animacoes.js — micro-interações de scroll do redesign.
   - Revelação por clip-path em elementos [data-revelar] (uma vez só).
   - Contagem de números em elementos [data-contar] com o valor final
     já no HTML (então sem JS o número correto aparece de qualquer jeito).
   - Parallax leve (10–15%) em elementos [data-parallax], só no desktop.
   Todas respeitam prefers-reduced-motion: reduce.
   ========================================================================= */

export function iniciarAnimacoes() {
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Revelação por clip-path ---
  const alvosRevelar = document.querySelectorAll("[data-revelar]");
  if (alvosRevelar.length) {
    if (reduz || !("IntersectionObserver" in window)) {
      alvosRevelar.forEach((el) => el.classList.add("revelado"));
    } else {
      const obsReveal = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("revelado");
          obsReveal.unobserve(e.target);
        });
      }, { threshold: 0.2 });
      alvosRevelar.forEach((el) => obsReveal.observe(el));
    }
  }

  // --- Contagem de números ---
  const alvosContar = document.querySelectorAll("[data-contar]");
  if (alvosContar.length && !reduz && "IntersectionObserver" in window) {
    const nf = new Intl.NumberFormat("pt-BR");
    const obsContar = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        animarContagem(e.target, nf);
        obsContar.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    alvosContar.forEach((el) => obsContar.observe(el));
  }

  // --- Parallax leve (só no desktop ≥1024px, respeita reduced-motion) ---
  const alvosParallax = document.querySelectorAll("[data-parallax]");
  if (alvosParallax.length && !reduz && window.matchMedia("(min-width: 1024px)").matches) {
    iniciarParallax(alvosParallax);
  }
}

function animarContagem(el, nf) {
  const alvo = parseInt(el.dataset.contar, 10);
  if (!Number.isFinite(alvo)) return;
  const dur = 1400;
  const inicio = performance.now();
  (function frame(t) {
    const p = Math.min((t - inicio) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = nf.format(Math.round(eased * alvo));
    if (p < 1) requestAnimationFrame(frame);
  })(inicio);
}

function iniciarParallax(alvos) {
  // Intensidade: 12% do movimento do scroll — "leve" como pede o brief.
  const INTENSIDADE = 0.12;
  let pendente = false;

  const visiveis = new Set();
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) visiveis.add(e.target);
      else                  visiveis.delete(e.target);
    });
  }, { rootMargin: "20% 0px 20% 0px" });
  alvos.forEach((el) => obs.observe(el));

  function atualizar() {
    pendente = false;
    visiveis.forEach((el) => {
      const pai = el.parentElement;
      if (!pai) return;
      const rect = pai.getBoundingClientRect();
      // Deslocamento relativo ao meio do viewport para suavizar.
      const centro = rect.top + rect.height / 2 - window.innerHeight / 2;
      const y = centro * INTENSIDADE * -1;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }

  window.addEventListener("scroll", () => {
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(atualizar);
  }, { passive: true });
  atualizar();
}
