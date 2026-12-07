/* =========================================================================
   mapa.js
   - Lê posições de config.MAPA e renderiza os marcadores sobre a imagem.
   - Destaca o marcador quando se interage com o item da lista (e vice-versa).
   ========================================================================= */

import { config } from "../config.js";

export function iniciarMapa() {
  const palco = document.querySelector("[data-mapa-palco]");
  if (!palco) return;

  renderizarMapa(palco);
  ligarInteracao();
}

function renderizarMapa(palco) {
  const { MAPA } = config;

  // Imagem real do mapa, se foi configurada
  const fundo = palco.querySelector(".mapa__fundo");
  const nota = palco
    .closest(".localizacao")
    ?.querySelector(".mapa__legenda-nota");
  if (MAPA.IMG && fundo) {
    fundo.src = MAPA.IMG;
    fundo.alt = "Mapa da região Sudeste de Catanduva com os pontos próximos ao SoHo Smart";
    if (nota) nota.hidden = true;
  }

  // Marcador do próprio empreendimento
  const principal = palco.querySelector(".mapa__marcador--principal");
  if (principal && MAPA.EMPREENDIMENTO) {
    principal.style.left = MAPA.EMPREENDIMENTO.x + "%";
    principal.style.top = MAPA.EMPREENDIMENTO.y + "%";
    principal.hidden = false;
  }

  // Marcadores numerados — ordem igual à da lista
  MAPA.PONTOS.forEach((ponto, i) => {
    const numero = i + 1;
    const marcador = document.createElement("button");
    marcador.type = "button";
    marcador.className = "mapa__marcador";
    marcador.style.left = ponto.x + "%";
    marcador.style.top = ponto.y + "%";
    marcador.dataset.ponto = String(numero);
    const nome = ponto.nome || `ponto ${numero}`;
    marcador.setAttribute("aria-label", `Destacar ${nome} no mapa`);
    marcador.innerHTML = `<span class="mapa__numero">${numero}</span>`;
    palco.appendChild(marcador);
  });
}

function ligarInteracao() {
  const grupos = new Map();
  document.querySelectorAll("[data-ponto]").forEach((el) => {
    const id = el.dataset.ponto;
    if (!grupos.has(id)) grupos.set(id, []);
    grupos.get(id).push(el);
  });

  grupos.forEach((elementos) => {
    const acender = () => elementos.forEach((e) => e.classList.add("destacado"));
    const apagar = () => elementos.forEach((e) => e.classList.remove("destacado"));
    elementos.forEach((el) => {
      el.addEventListener("pointerenter", acender);
      el.addEventListener("pointerleave", apagar);
      if (el.tagName === "BUTTON") {
        el.addEventListener("focus", acender);
        el.addEventListener("blur", apagar);
      }
    });
  });
}
