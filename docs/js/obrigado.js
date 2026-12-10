/* =========================================================================
   obrigado.js — página obrigado/ (após cadastro com sucesso).
   Dispara o evento "Lead" do Meta Pixel e do TikTok Pixel SOMENTE se o
   visitante aceitou os cookies no site (decisão salva por cookies.js).
   ID vazio em config.js = o pixel não carrega.
   ========================================================================= */

import { config } from "./config.js";
import { lerDecisao, carregarMetaPixel, carregarTikTokPixel } from "./modulos/cookies.js";

if (lerDecisao() === "aceitar") {
  if (config.META_PIXEL_ID) {
    carregarMetaPixel(config.META_PIXEL_ID);
    window.fbq("track", "Lead");
  }
  if (config.TIKTOK_PIXEL_ID) {
    carregarTikTokPixel(config.TIKTOK_PIXEL_ID);
    window.ttq.track("Lead");
  }
}
