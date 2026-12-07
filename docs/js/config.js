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

  // Mapa — coordenadas dos marcadores em porcentagem (0–100) sobre a imagem.
  // Atualize quando a imagem do mapa chegar. Edite nomes/tempos aqui também.
  MAPA: {
    // caminho da imagem do mapa (ex.: "assets/img/mapa-regiao.jpg").
    // Vazio = usa o placeholder SVG do site.
    IMG: "",
    // posição do próprio empreendimento (centro da imagem por padrão)
    EMPREENDIMENTO: { x: 52, y: 52 },
    // pontos de interesse — ordem IGUAL à da lista na seção Localização
    PONTOS: [
      { nome: "FAMECA",                  tempo: "1 min", x: 48, y: 44 },
      { nome: "Farmácia",                tempo: "2 min", x: 62, y: 46 },
      { nome: "Supermercado Iquegami",   tempo: "3 min", x: 68, y: 62 },
      { nome: "Av. Eng. Nelson Machado", tempo: "4 min", x: 32, y: 72 },
      { nome: "Centro",                  tempo: "5 min", x: 78, y: 76 },
      { nome: "Rod. Washington Luis",    tempo: "9 min", x: 14, y: 86 },
    ],
  },

  // Endereço para o botão "Ver no Google Maps"
  ENDERECO_GOOGLE_MAPS:
    "Rua Mogi Guaçu, Jardim Santa Helena, Catanduva - SP",
};
