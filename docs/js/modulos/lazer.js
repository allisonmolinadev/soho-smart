/* =========================================================================
   lazer.js
   - Lê config.LAZER_FOTOS e monta a grade de fotos da seção Lazer.
   - Até 8 fotos aparecem na grade; as 9+ ficam num "cache" oculto
     dentro do mesmo grupo do lightbox (acessíveis pela navegação).
   - Ajusta o número de colunas da grade conforme a quantidade:
       3 → 3 cols, 4 → 4 cols, 6 → 3 cols; qualquer outra: 4 cols.
   - Vincula cada item da faixa (ícone+nome) a uma foto quando o nome
     do item corresponde ao campo `item` de alguma foto — item vira
     botão clicável; itens sem foto seguem como texto.
   ========================================================================= */

import { config } from "../config.js";

const MAX_NA_GRADE = 8;

export function iniciarLazer() {
  const grade = document.querySelector("[data-lazer-grade]");
  if (!grade) return;

  const fotos = Array.isArray(config.LAZER_FOTOS) ? config.LAZER_FOTOS : [];
  if (!fotos.length) {
    grade.hidden = true;
    return;
  }

  const visiveis = fotos.slice(0, MAX_NA_GRADE);
  const extras = fotos.slice(MAX_NA_GRADE);

  // Grid: ajusta número de colunas pela quantidade
  const cols = colunasPara(visiveis.length);
  grade.style.setProperty("--lazer-cols", cols);

  visiveis.forEach((foto) => {
    grade.appendChild(montarFoto(foto, { visivel: true }));
  });

  // Fotos extras ficam num container oculto, mas no mesmo grupo do
  // lightbox — a navegação ←/→ chega até elas.
  if (extras.length) {
    const cache = document.createElement("div");
    cache.className = "lazer__cache";
    cache.hidden = true;
    extras.forEach((foto) => {
      cache.appendChild(montarFoto(foto, { visivel: false }));
    });
    grade.after(cache);
  }

  vincularItensAFotos(fotos);
}

function colunasPara(n) {
  if (n <= 0) return 4;
  if (n === 3) return 3;
  if (n === 6) return 3;
  if (n === 2) return 2;
  return Math.min(n, 4);
}

function nomeBase(arquivo) {
  return arquivo.replace(/\.(jpg|jpeg|png|webp)$/i, "");
}

function montarFoto(foto, { visivel }) {
  const src = `assets/img/${foto.arquivo}`;
  const base = nomeBase(foto.arquivo);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = visivel ? "lazer__foto" : "lazer__foto lazer__foto--cache";
  btn.setAttribute("data-galeria-item", "");
  btn.setAttribute("data-galeria-grupo", "lazer");
  btn.setAttribute("data-src", src);
  btn.setAttribute("data-legenda", foto.legenda || "");
  if (visivel) btn.setAttribute("role", "listitem");

  btn.innerHTML = `
    <picture>
      <source type="image/webp"
              srcset="assets/img/webp/640/${base}.webp 640w,
                      assets/img/webp/1280/${base}.webp 1280w,
                      assets/img/webp/1920/${base}.webp 1920w"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw">
      <img src="${src}" alt="${escapar(foto.legenda || "")}" loading="lazy">
    </picture>
    <span class="lazer__foto-legenda">${escapar(foto.legenda || "")}</span>
  `;
  return btn;
}

function vincularItensAFotos(fotos) {
  const porItem = new Map();
  fotos.forEach((f) => {
    if (f.item && !porItem.has(f.item)) {
      porItem.set(f.item, {
        src: `assets/img/${f.arquivo}`,
        legenda: f.legenda || "",
      });
    }
  });

  document.querySelectorAll("[data-lazer-item]").forEach((li) => {
    const nome = li.dataset.lazerItem;
    const foto = porItem.get(nome);
    if (!foto) return;

    li.classList.add("lazer__item--clicavel");
    const conteudo = li.innerHTML;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lazer__item-botao";
    btn.setAttribute("data-galeria-item", "");
    // Grupo isolado por item para que o lightbox abra só a foto do item
    // (sem navegar entre fotos da grade). As fotos da grade seguem
    // em grupo próprio ("lazer") para navegação com ←/→.
    btn.setAttribute("data-galeria-grupo", `lazer-item-${nome}`);
    btn.setAttribute("data-src", foto.src);
    btn.setAttribute("data-legenda", foto.legenda);
    btn.setAttribute("aria-label", `Ver ${nome}`);
    btn.innerHTML = conteudo;
    li.innerHTML = "";
    li.appendChild(btn);
  });
}

function escapar(t) {
  return String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
