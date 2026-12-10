/* =========================================================================
   pagina-housi.js — entrada da página housi/ (parceria FAJ Invest & Housi).
   Usa só os módulos que existem nessa página: cabeçalho, menu, rodapé,
   cookies, WhatsApp e voltar ao topo.
   ========================================================================= */

import { config } from "./config.js";
import { iniciarCabecalho } from "./modulos/cabecalho.js";
import { iniciarMenu } from "./modulos/menu.js";
import { iniciarCookies } from "./modulos/cookies.js";
import { iniciarWhatsApp } from "./modulos/whatsapp.js";
import { iniciarRodape } from "./modulos/rodape.js";
import { iniciarVoltarTopo } from "./modulos/voltar-topo.js";

const paramsDev = new URLSearchParams(location.search).has("dev");
if (config.MODO_DESENVOLVIMENTO || paramsDev) {
  document.documentElement.classList.add("modo-dev");
}

iniciarCabecalho();
iniciarMenu();
iniciarCookies();
iniciarWhatsApp();
iniciarRodape(config);
iniciarVoltarTopo();
