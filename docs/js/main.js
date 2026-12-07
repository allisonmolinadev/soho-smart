/* =========================================================================
   main.js — entrada do site. Importa e inicializa cada módulo de comportamento.
   ========================================================================= */

import { iniciarCabecalho } from "./modulos/cabecalho.js";
import { iniciarMenu } from "./modulos/menu.js";
import { iniciarMapa } from "./modulos/mapa.js";
import { iniciarPlantas } from "./modulos/plantas.js";
import { iniciarGaleria } from "./modulos/galeria.js";
import { iniciarFormulario } from "./modulos/formulario.js";
import { iniciarCookies } from "./modulos/cookies.js";
import { iniciarWhatsApp } from "./modulos/whatsapp.js";

iniciarCabecalho();
iniciarMenu();
iniciarMapa();
iniciarPlantas();
iniciarGaleria();
iniciarFormulario();
iniciarCookies();
iniciarWhatsApp();
