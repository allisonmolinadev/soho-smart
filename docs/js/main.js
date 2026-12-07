/* =========================================================================
   main.js — entrada do site. Importa e inicializa cada módulo de comportamento.
   ========================================================================= */

import { config } from "./config.js";
import { iniciarCabecalho } from "./modulos/cabecalho.js";
import { iniciarMenu } from "./modulos/menu.js";
import { iniciarLocalizacao } from "./modulos/localizacao.js";
import { iniciarPlantas } from "./modulos/plantas.js";
import { iniciarGaleria } from "./modulos/galeria.js";
import { iniciarFormulario } from "./modulos/formulario.js";
import { iniciarCookies } from "./modulos/cookies.js";
import { iniciarWhatsApp } from "./modulos/whatsapp.js";
import { iniciarAnimacoes } from "./modulos/animacoes.js";
import { iniciarTeaser } from "./modulos/teaser.js";
import { iniciarHousi } from "./modulos/housi.js";

// Modo desenvolvimento: ativado pela flag em config.js ou por ?dev=1 na URL.
// Quando ativo, revela elementos marcados com data-dev-apenas (placeholders
// [FALTA: ...], notas "aguardando imagem definitiva" etc.).
const paramsDev = new URLSearchParams(location.search).has("dev");
if (config.MODO_DESENVOLVIMENTO || paramsDev) {
  document.documentElement.classList.add("modo-dev");
}

iniciarCabecalho();
iniciarMenu();
iniciarLocalizacao();
iniciarPlantas();
iniciarGaleria();
iniciarFormulario();
iniciarCookies();
iniciarWhatsApp();
iniciarAnimacoes();
iniciarTeaser(config);
iniciarHousi(config);
