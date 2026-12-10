/* =========================================================================
   galeria-fotos.js
   - Monta a galeria da seção #galeria a partir de config.GALERIA_FOTOS:
     imagem principal (16:9, 4:3 no mobile) + faixa de miniaturas.
   - Setas, miniaturas, teclado (←/→ com foco dentro da galeria) e
     arraste no mobile trocam a foto. Navegação circular, sem autoplay.
   - Troca com crossfade entre duas camadas; clicar na principal abre
     o lightbox de galeria.js na mesma foto.
   ========================================================================= */

import { config } from "../config.js";
import { abrirLightbox } from "./galeria.js";

const SIZES_PRINCIPAL = "(min-width: 1504px) 1344px, (min-width: 768px) calc(100vw - 48px), 100vw";

export function iniciarGaleriaFotos() {
  const raiz = document.querySelector("[data-galeria-fotos]");
  if (!raiz) return;

  const fotos = (Array.isArray(config.GALERIA_FOTOS) ? config.GALERIA_FOTOS : [])
    .filter((f) => f && f.arquivo)
    .map((f) => {
      const base = f.arquivo.replace(/\.(jpe?g|png|webp)$/i, "");
      return {
        src: `assets/img/${f.arquivo}`,
        srcset: `assets/img/webp/640/${base}.webp 640w, assets/img/webp/1280/${base}.webp 1280w, assets/img/webp/1920/${base}.webp 1920w`,
        mini: `assets/img/webp/640/${base}.webp`,
        legenda: f.legenda || "",
        posicao: f.posicao || "center",
      };
    });

  const secao = raiz.closest("section");
  if (!fotos.length) {
    if (secao) secao.hidden = true;
    return;
  }

  const total = fotos.length;
  const quadro = raiz.querySelector("[data-galeria-quadro]");
  const abrir = raiz.querySelector("[data-galeria-abrir]");
  const camadas = Array.from(raiz.querySelectorAll("[data-galeria-camada]"));
  const faixa = raiz.querySelector("[data-galeria-miniaturas]");
  const anuncio = raiz.querySelector("[data-galeria-anuncio]");
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

  let atual = 0;
  let camadaAtiva = 0;
  let pedido = 0;

  // Miniaturas
  const botoes = fotos.map((foto, i) => {
    const li = document.createElement("li");
    li.className = "galeria-fotos__mini-item";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "galeria-fotos__mini";
    btn.setAttribute("aria-label", `Ver foto ${i + 1} de ${total}: ${foto.legenda}`);
    const img = document.createElement("img");
    img.src = foto.mini;
    img.alt = "";
    img.width = 160;
    img.height = 120;
    img.loading = "lazy";
    img.decoding = "async";
    img.style.objectPosition = foto.posicao;
    btn.appendChild(img);
    btn.addEventListener("click", () => mostrar(i));
    li.appendChild(btn);
    faixa.appendChild(li);
    return btn;
  });

  function preencher(camada, foto) {
    camada.querySelector("source").srcset = foto.srcset;
    camada.querySelector("source").sizes = SIZES_PRINCIPAL;
    const img = camada.querySelector("img");
    img.src = foto.src;
    img.alt = foto.legenda;
    img.style.objectPosition = foto.posicao;
    return img;
  }

  function preCarregar(i) {
    const foto = fotos[i];
    const img = new Image();
    img.sizes = SIZES_PRINCIPAL;
    img.srcset = foto.srcset;
    img.src = foto.src;
  }

  function atualizarMiniaturas() {
    botoes.forEach((b, i) => {
      if (i === atual) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    const ativa = botoes[atual];
    const alvo = ativa.offsetLeft - (faixa.clientWidth - ativa.offsetWidth) / 2;
    faixa.scrollTo({ left: alvo, behavior: reduzirMovimento.matches ? "auto" : "smooth" });
  }

  function mostrar(i) {
    const novo = ((i % total) + total) % total;
    if (novo === atual) return;
    atual = novo;
    const meu = ++pedido;

    const proxima = camadas[1 - camadaAtiva];
    const img = preencher(proxima, fotos[atual]);
    const trocar = () => {
      if (meu !== pedido) return;
      proxima.classList.add("is-ativa");
      camadas[camadaAtiva].classList.remove("is-ativa");
      camadaAtiva = 1 - camadaAtiva;
    };
    img.decode().then(trocar, trocar);

    anuncio.textContent = `Foto ${atual + 1} de ${total}: ${fotos[atual].legenda}`;
    atualizarMiniaturas();
    preCarregar((atual + 1) % total);
  }

  // Estado inicial
  preencher(camadas[0], fotos[0]);
  camadas[0].classList.add("is-ativa");
  botoes[0].setAttribute("aria-current", "true");

  raiz.querySelector("[data-galeria-anterior]").addEventListener("click", () => mostrar(atual - 1));
  raiz.querySelector("[data-galeria-proxima]").addEventListener("click", () => mostrar(atual + 1));

  raiz.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(atual - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); mostrar(atual + 1); }
  });

  const itensLightbox = fotos.map((f) => ({ src: f.src, legenda: f.legenda }));
  let arrastou = false;
  abrir.addEventListener("click", () => {
    if (arrastou) { arrastou = false; return; }
    abrirLightbox(itensLightbox, atual, abrir);
  });

  // Arraste horizontal no mobile
  let xInicio = null;
  let yInicio = null;
  quadro.addEventListener("touchstart", (e) => {
    xInicio = e.touches[0].clientX;
    yInicio = e.touches[0].clientY;
  }, { passive: true });
  quadro.addEventListener("touchend", (e) => {
    if (xInicio === null) return;
    const dx = e.changedTouches[0].clientX - xInicio;
    const dy = e.changedTouches[0].clientY - yInicio;
    xInicio = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    arrastou = true;
    setTimeout(() => { arrastou = false; }, 400);
    mostrar(dx > 0 ? atual - 1 : atual + 1);
  });
}
