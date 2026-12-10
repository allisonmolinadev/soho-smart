/* =========================================================================
   ficha-tecnica.js
   - Lê conteudo.FICHA_TECNICA e injeta a grade em [data-ficha].
   - Filtra itens com valor vazio (pendentes) — eles não aparecem até
     terem valor; a numeração dos visíveis se ajusta sozinha.
   - Numeração "01 · ", "02 · " etc. é gerada pela ordem de exibição
     e marcada aria-hidden="true" (puramente decorativa).
   - Se o nº de itens visíveis for ímpar, o último automaticamente
     ocupa as 2 colunas (via .ficha__cel--full).
   - Grupos usam <div> dentro de <dl> (padrão HTML5 válido para dl).
   ========================================================================= */

import { conteudo } from "../conteudo.js";

export function iniciarFichaTecnica() {
  const alvo = document.querySelector("[data-ficha]");
  if (!alvo) return;

  const todos = Array.isArray(conteudo.FICHA_TECNICA) ? conteudo.FICHA_TECNICA : [];
  const itens = todos.filter((i) => temValor(i));
  if (!itens.length) return;

  const total = itens.length;
  const frag = document.createDocumentFragment();
  itens.forEach((item, i) => {
    frag.appendChild(montarCelula(item, i + 1, total));
  });
  alvo.appendChild(frag);
}

function temValor(item) {
  return item && String(item.valor || "").trim() !== "";
}

function montarCelula(item, numero, total) {
  const cel = document.createElement("div");
  cel.className = "ficha__cel";

  // Última célula de um total ímpar OU item que pediu largoFull → full width
  const ehUltimo = numero === total;
  const spanFull = item.largoFull === true || (ehUltimo && total % 2 === 1);
  if (spanFull) cel.classList.add("ficha__cel--full");

  // dt — rótulo com numeração decorativa
  const dt = document.createElement("dt");
  dt.className = "ficha__rotulo";
  if (!item.semNumero) {
    const num = document.createElement("span");
    num.className = "ficha__numero";
    num.setAttribute("aria-hidden", "true");
    num.textContent = String(numero).padStart(2, "0") + " · ";
    dt.appendChild(num);
  }
  dt.appendChild(document.createTextNode(item.rotulo || ""));

  // dd — valor + complemento (mesma linha, baseline)
  const ddValor = document.createElement("dd");
  ddValor.className = "ficha__valor";
  const strong = document.createElement("strong");
  strong.className = "ficha__num";
  strong.textContent = String(item.valor);
  ddValor.appendChild(strong);
  if (item.complemento) {
    const compl = document.createElement("span");
    compl.className = "ficha__complemento";
    compl.textContent = item.complemento;
    ddValor.appendChild(compl);
  }

  cel.appendChild(dt);
  cel.appendChild(ddValor);

  // dd adicional — nota pequena abaixo
  if (item.nota) {
    const nota = document.createElement("dd");
    nota.className = "ficha__nota";
    nota.textContent = item.nota;
    cel.appendChild(nota);
  }

  return cel;
}
