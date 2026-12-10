/* =========================================================================
   galeria.js
   - Converte miniaturas em pontos de abertura de um lightbox único.
   - Suporta grupos: elementos com o mesmo data-galeria-grupo navegam entre si.
   - Esconde setas e contador quando o grupo tem apenas 1 item.
   - Teclado (Esc, setas, Tab preso), swipe no mobile, devolve foco ao gatilho.
   ========================================================================= */

let lightbox = null;
let grupos = new Map();
let grupoAtual = [];
let indice = 0;
let gatilho = null;

export function iniciarGaleria() {
  iniciarFaixaHorizontal();

  const triggers = document.querySelectorAll("[data-galeria-item]");
  if (!triggers.length) return;

  triggers.forEach((t) => {
    const nomeGrupo = t.dataset.galeriaGrupo || "default";
    if (!grupos.has(nomeGrupo)) grupos.set(nomeGrupo, []);
    grupos.get(nomeGrupo).push({
      el: t,
      src: t.dataset.src || t.querySelector("img")?.src || "",
      legenda: t.dataset.legenda || "",
    });
  });

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const nomeGrupo = trigger.dataset.galeriaGrupo || "default";
      const itens = grupos.get(nomeGrupo);
      const i = itens.findIndex((x) => x.el === trigger);
      abrir(itens, i, trigger);
    });
  });
}

/* Abre o lightbox com uma lista própria de fotos ({ src, legenda }). */
export function abrirLightbox(itens, i, trigger) {
  if (!itens.length) return;
  abrir(itens, i, trigger);
}

function garantirLightbox() {
  if (lightbox) return;
  lightbox = construirLightbox();
  document.body.appendChild(lightbox);

  document.addEventListener("keydown", (e) => {
    if (lightbox.getAttribute("aria-hidden") !== "false") return;
    if (e.key === "Escape") fechar();
    if (grupoAtual.length > 1) {
      if (e.key === "ArrowRight") proxima();
      if (e.key === "ArrowLeft") anterior();
    }
    if (e.key === "Tab") prenderFoco(e);
  });
}

function construirLightbox() {
  const el = document.createElement("div");
  el.className = "lightbox";
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Galeria do SoHo Smart");
  el.innerHTML = `
    <button type="button" class="lightbox__fechar" aria-label="Fechar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18"/>
      </svg>
    </button>
    <div class="lightbox__contador" aria-live="polite"></div>
    <button type="button" class="lightbox__nav lightbox__nav--anterior" aria-label="Imagem anterior">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <path d="M15 6l-6 6 6 6"/>
      </svg>
    </button>
    <div class="lightbox__palco">
      <img class="lightbox__img" src="" alt="">
    </div>
    <div class="lightbox__legenda"></div>
    <button type="button" class="lightbox__nav lightbox__nav--proxima" aria-label="Próxima imagem">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <path d="M9 6l6 6-6 6"/>
      </svg>
    </button>
  `;

  el.querySelector(".lightbox__fechar").addEventListener("click", fechar);
  el.querySelector(".lightbox__nav--anterior").addEventListener("click", anterior);
  el.querySelector(".lightbox__nav--proxima").addEventListener("click", proxima);

  // Clicar no fundo (fora da imagem e dos controles) fecha
  el.addEventListener("click", (e) => {
    if (e.target === el) fechar();
  });

  // Swipe horizontal no mobile
  const palco = el.querySelector(".lightbox__palco");
  let xInicio = null;
  palco.addEventListener(
    "touchstart",
    (e) => { xInicio = e.touches[0].clientX; },
    { passive: true }
  );
  palco.addEventListener("touchend", (e) => {
    if (xInicio === null) return;
    const delta = e.changedTouches[0].clientX - xInicio;
    xInicio = null;
    if (Math.abs(delta) < 50) return;
    if (grupoAtual.length <= 1) return;
    if (delta > 0) anterior();
    else proxima();
  });

  return el;
}

function abrir(itens, i, trigger) {
  garantirLightbox();
  grupoAtual = itens;
  indice = i;
  gatilho = trigger;

  const navs = lightbox.querySelectorAll(".lightbox__nav");
  const contador = lightbox.querySelector(".lightbox__contador");
  const multiplos = itens.length > 1;
  navs.forEach((n) => (n.hidden = !multiplos));
  contador.hidden = !multiplos;

  renderizar();
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-aberto");
  lightbox.querySelector(".lightbox__fechar").focus();
}

function fechar() {
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-aberto");
  if (gatilho) {
    gatilho.focus();
    gatilho = null;
  }
}

function proxima() {
  indice = (indice + 1) % grupoAtual.length;
  renderizar();
}

function anterior() {
  indice = (indice - 1 + grupoAtual.length) % grupoAtual.length;
  renderizar();
}

function renderizar() {
  const atual = grupoAtual[indice];
  const img = lightbox.querySelector(".lightbox__img");
  const legenda = lightbox.querySelector(".lightbox__legenda");
  const contador = lightbox.querySelector(".lightbox__contador");
  img.src = atual.src;
  img.alt = atual.legenda || "";
  legenda.textContent = atual.legenda || "";
  contador.textContent = `${indice + 1} de ${grupoAtual.length}`;
}

function prenderFoco(e) {
  const focos = Array.from(lightbox.querySelectorAll("button")).filter(
    (b) => !b.hidden
  );
  if (!focos.length) return;
  const primeiro = focos[0];
  const ultimo = focos[focos.length - 1];
  if (e.shiftKey && document.activeElement === primeiro) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && document.activeElement === ultimo) {
    e.preventDefault();
    primeiro.focus();
  }
}

/* Faixa horizontal de perspectivas: scroll-snap no CSS, aqui só os
   botões Prev/Next e o estado disabled nos extremos da rolagem. Não
   interfere na rolagem por arraste nem no lightbox (cada item segue
   com data-galeria-item e abre em tela cheia ao clicar). */
function iniciarFaixaHorizontal() {
  document.querySelectorAll("[data-galeria-faixa]").forEach((faixa) => {
    const viewport = faixa.querySelector("[data-galeria-faixa-viewport]");
    const prev = faixa.querySelector("[data-galeria-faixa-prev]");
    const next = faixa.querySelector("[data-galeria-faixa-next]");
    if (!viewport) return;

    const rolar = (dir) => {
      const item = viewport.querySelector(":scope > *");
      const passo = item ? item.clientWidth + 16 : viewport.clientWidth * 0.85;
      viewport.scrollBy({ left: dir * passo, behavior: "smooth" });
    };
    prev?.addEventListener("click", () => rolar(-1));
    next?.addEventListener("click", () => rolar(1));

    const atualizarEstado = () => {
      const esq = viewport.scrollLeft;
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (prev) prev.disabled = esq <= 2;
      if (next) next.disabled = esq >= max - 2;
    };
    viewport.addEventListener("scroll", atualizarEstado, { passive: true });
    window.addEventListener("resize", atualizarEstado);
    atualizarEstado();
  });
}
