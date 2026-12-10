/* =========================================================================
   main.js — entrada do site. Importa e inicializa cada módulo de comportamento.
   ========================================================================= */

import { config } from "./config.js";
import { iniciarCabecalho } from "./modulos/cabecalho.js";
import { iniciarMenu } from "./modulos/menu.js";
import { iniciarFaixaViva } from "./modulos/faixa-viva.js";
import { iniciarLocalizacao } from "./modulos/localizacao.js";
import { iniciarLazer } from "./modulos/lazer.js";
import { iniciarGaleriaFotos } from "./modulos/galeria-fotos.js";
import { iniciarFichaTecnica } from "./modulos/ficha-tecnica.js";
import { iniciarGaleria } from "./modulos/galeria.js";
import { iniciarFormulario } from "./modulos/formulario.js";
import { iniciarCadastroFotos } from "./modulos/cadastro-fotos.js";
import { iniciarCookies } from "./modulos/cookies.js";
import { iniciarWhatsApp } from "./modulos/whatsapp.js";
import { iniciarAnimacoes } from "./modulos/animacoes.js";
import { iniciarTeaser } from "./modulos/teaser.js";
import { iniciarHousi } from "./modulos/housi.js";
import { iniciarEquipe } from "./modulos/equipe.js";
import { iniciarRodape } from "./modulos/rodape.js";
import { iniciarVoltarTopo } from "./modulos/voltar-topo.js";

// Modo desenvolvimento: ativado pela flag em config.js ou por ?dev=1 na URL.
// Quando ativo, revela elementos marcados com data-dev-apenas (placeholders
// [FALTA: ...], notas "aguardando imagem definitiva" etc.).
const paramsDev = new URLSearchParams(location.search).has("dev");
if (config.MODO_DESENVOLVIMENTO || paramsDev) {
  document.documentElement.classList.add("modo-dev");
}

iniciarCabecalho();
iniciarMenu();
iniciarFaixaViva();        // "Viva leve, viva smart" depois do hero
iniciarLocalizacao();
iniciarLazer();            // injeta a grade antes da galeria scanear
iniciarGaleriaFotos();     // imagem principal + miniaturas da seção Galeria
iniciarFichaTecnica();     // injeta a grade da ficha técnica
iniciarGaleria();
iniciarFormulario();
iniciarCadastroFotos();     // fotos da fachada em transição no cadastro
iniciarCookies();
iniciarWhatsApp();
iniciarAnimacoes();
iniciarTeaser(config);
iniciarHousi(config);
iniciarEquipe(config);
iniciarRodape(config);
iniciarVoltarTopo();
