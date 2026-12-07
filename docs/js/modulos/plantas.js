/* =========================================================================
   plantas.js — seletor de plantas em abas (ARIA tabs).
   Setas ←/→ navegam entre abas; Home/End vão para a primeira/última.
   ========================================================================= */

export function iniciarPlantas() {
  const abas = Array.from(document.querySelectorAll("[data-planta-aba]"));
  const paineis = Array.from(document.querySelectorAll("[data-planta-painel]"));
  if (!abas.length || !paineis.length) return;

  const trocar = (id, { focar = false } = {}) => {
    abas.forEach((a, i) => {
      const selecionada = a.dataset.plantaAba === id;
      a.setAttribute("aria-selected", String(selecionada));
      a.tabIndex = selecionada ? 0 : -1;
      if (selecionada && focar) a.focus();
    });
    paineis.forEach((p) => {
      p.hidden = p.dataset.plantaPainel !== id;
    });
  };

  abas.forEach((a, i) => {
    a.addEventListener("click", () => trocar(a.dataset.plantaAba));
    a.addEventListener("keydown", (e) => {
      let destino = null;
      if (e.key === "ArrowRight") destino = (i + 1) % abas.length;
      if (e.key === "ArrowLeft")  destino = (i - 1 + abas.length) % abas.length;
      if (e.key === "Home")       destino = 0;
      if (e.key === "End")        destino = abas.length - 1;
      if (destino === null) return;
      e.preventDefault();
      trocar(abas[destino].dataset.plantaAba, { focar: true });
    });
  });
}
