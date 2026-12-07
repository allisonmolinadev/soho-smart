/* =========================================================================
   menu.js — menu mobile em tela cheia.
   Abre/fecha com foco inicial no botão fechar, atalho Esc, trava rolagem.
   ========================================================================= */

export function iniciarMenu() {
  const botaoAbrir = document.querySelector("[data-menu-abrir]");
  const menu = document.getElementById("menu-mobile");
  if (!botaoAbrir || !menu) return;

  const botaoFechar = menu.querySelector("[data-menu-fechar]");
  const foco = menu.querySelectorAll("a, button");

  const abrir = () => {
    menu.setAttribute("aria-hidden", "false");
    botaoAbrir.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    botaoFechar?.focus();
  };

  const fechar = ({ devolverFoco = true } = {}) => {
    menu.setAttribute("aria-hidden", "true");
    botaoAbrir.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (devolverFoco) botaoAbrir.focus();
  };

  botaoAbrir.addEventListener("click", abrir);
  botaoFechar?.addEventListener("click", () => fechar());

  menu.querySelectorAll(".menu-mobile__link, .menu-mobile__cta").forEach((el) => {
    el.addEventListener("click", () => fechar({ devolverFoco: false }));
  });

  document.addEventListener("keydown", (e) => {
    if (menu.getAttribute("aria-hidden") !== "false") return;
    if (e.key === "Escape") fechar();
    if (e.key === "Tab") prenderFoco(e, foco);
  });
}

function prenderFoco(e, elementos) {
  if (!elementos.length) return;
  const primeiro = elementos[0];
  const ultimo = elementos[elementos.length - 1];
  if (e.shiftKey && document.activeElement === primeiro) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && document.activeElement === ultimo) {
    e.preventDefault();
    primeiro.focus();
  }
}
