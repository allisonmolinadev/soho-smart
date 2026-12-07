/* =========================================================================
   config.js — SoHo Smart
   Única fonte de verdade para dados técnicos. Edite aqui para ligar o
   formulário, o WhatsApp, as analytics e os marcadores do mapa.
   ========================================================================= */

export const config = {
  // Quando true (ou com ?dev=1 na URL), mostra avisos de pendência:
  // placeholders [FALTA: ...], notas "aguardando imagem definitiva" etc.
  // Em produção fica false — esses elementos somem do público.
  MODO_DESENVOLVIMENTO: false,

  // URL do endpoint que vai receber o formulário de cadastro (POST JSON).
  // Deixe string vazia enquanto não tiver backend — o form simula o envio
  // e exibe a mensagem de sucesso, registrando os dados no console.
  FORM_ENDPOINT: "",

  // WhatsApp (só dígitos, com DDI). Vazio = sem botão flutuante.
  WHATSAPP: "",
  WHATSAPP_MENSAGEM: "Olá! Quero saber mais sobre o SoHo Smart.",

  // Analytics — IDs opcionais. Só carregam após "Aceitar" no banner de cookies.
  GTM_ID: "",
  META_PIXEL_ID: "",

  // Teaser do empreendimento — espaço reservado na página entre
  // "Por que investir" e "FAJ Invest & Housi". Preencha com:
  //   • caminho local  ex.: "assets/video/teaser.mp4"
  //   • URL do YouTube ex.: "https://www.youtube.com/embed/ID"
  //   • URL do Vimeo   ex.: "https://player.vimeo.com/video/ID"
  // Vazio = seção inteira fica oculta no site publicado.
  // Com MODO_DESENVOLVIMENTO=true ou ?dev=1 a seção aparece com
  // o placeholder "teaser" para dar noção do espaço.
  TEASER_VIDEO: "",
  TEASER_CAPA:  "",   // caminho de imagem (jpg/webp). Vazio = fundo preto.

  // Página separada da Housi (quando existir). Enquanto vazia, o botão
  // "Entenda essa parceria" fica oculto no site publicado.
  URL_PAGINA_HOUSI: "",

  // URL de "Incorporar um mapa" do Google Maps (iframe).
  // O ideal é trocar pela URL de "Compartilhar → Incorporar um mapa"
  // no Google Maps (com o pino exato do terreno). Enquanto isso, o
  // valor abaixo abre a região em modo "Mapa".
  MAPA_EMBED_URL:
    "https://maps.google.com/maps?q=Rua%20Mogi%20Gua%C3%A7u%2C%20Jardim%20Santa%20Helena%2C%20Catanduva%20-%20SP&t=m&z=15&output=embed&iwloc=near",

  // Endereço para o botão "Ver no Google Maps" (nova aba / app de mapas no celular)
  ENDERECO_GOOGLE_MAPS:
    "Rua Mogi Guaçu, Jardim Santa Helena, Catanduva - SP",
};
