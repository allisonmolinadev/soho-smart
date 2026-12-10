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
  // Sucesso (2xx) redireciona para obrigado/. Vazio = simula o envio
  // (dados no console) e redireciona. Formato do envio em INTEGRACAO.md.
  FORM_ENDPOINT: "https://autowebhook.grupofaj.app/webhook/forms-sites",   // mesmo webhook do SoHo Business (origem "site-soho-smart")

  // WhatsApp (só dígitos, com DDI). Vazio = sem botão flutuante.
  WHATSAPP: "",
  WHATSAPP_MENSAGEM: "Olá! Quero saber mais sobre o SoHo Smart.",

  // Analytics — IDs opcionais. Só carregam após "Aceitar" no banner de cookies.
  GTM_ID: "",
  META_PIXEL_ID: "",
  // TikTok Pixel — só usado na página obrigado/ (evento Lead), após aceite dos cookies.
  TIKTOK_PIXEL_ID: "",

  // Teaser do empreendimento — espaço reservado na página entre
  // "Por que investir" e "Localização". Preencha com:
  //   • caminho local  ex.: "assets/video/teaser.mp4"
  //   • URL do YouTube ex.: "https://www.youtube.com/embed/ID"
  //   • URL do Vimeo   ex.: "https://player.vimeo.com/video/ID"
  // Vazio = seção inteira fica oculta no site publicado.
  // Com MODO_DESENVOLVIMENTO=true ou ?dev=1 a seção aparece com
  // o placeholder "teaser" para dar noção do espaço.
  TEASER_VIDEO: "",
  TEASER_CAPA:  "",   // caminho de imagem (jpg/webp). Vazio = fundo preto.

  // Destino do botão "Conheça a Housi" (seção FAJ Invest & Housi da home).
  // "housi/" = página da parceria neste site (mesma aba). URL externa
  // (https://...) abre em nova aba. Vazio = botão oculto no site publicado.
  URL_PAGINA_HOUSI: "housi/",

  // Site da FAJ Invest — botão "Conheça mais sobre a FAJ Invest" da seção Equipe
  // (abre em nova aba). Vazio → mantém o href do HTML.
  URL_FAJ_INVEST: "https://fajinvest.com.br",

  // Rodapé — páginas legais (abrem em nova aba). Vazio = link não aparece.
  URL_POLITICA_PRIVACIDADE: "https://fajinvest.com.br/politica-de-privacidade/",
  URL_TERMOS_USO: "https://fajinvest.com.br/termos-de-uso/",

  // Rodapé — endereço do plantão de vendas, uma string por linha.
  // PROVISÓRIO: escritório da FAJ (confirmar o endereço do plantão — ver PENDENCIAS.md).
  ENDERECO_PLANTAO: [
    "R. Cândido Carneiro, 626 · Vila Bom Jesus",
    "São José do Rio Preto · SP, 15014-200",
  ],

  // Rodapé — número do registro de incorporação (Lei 4.591/64, art. 32).
  // OBRIGATÓRIO antes de divulgar o lançamento. Vazio = só "Creci 042841-J"
  // no site publicado e aviso [FALTA: ...] no modo dev.
  REGISTRO_INCORPORACAO: "",

  // URL de "Incorporar um mapa" do Google Maps (iframe).
  // O ideal é trocar pela URL de "Compartilhar → Incorporar um mapa"
  // no Google Maps (com o pino exato do terreno). Enquanto isso, o
  // valor abaixo abre a região em modo "Mapa".
  MAPA_EMBED_URL:
    "https://maps.google.com/maps?q=Rua%20Mogi%20Gua%C3%A7u%2C%20Jardim%20Santa%20Helena%2C%20Catanduva%20-%20SP&t=m&z=15&output=embed&iwloc=near",

  // Endereço para o botão "Ver no Google Maps" (nova aba / app de mapas no celular)
  ENDERECO_GOOGLE_MAPS:
    "Rua Mogi Guaçu, Jardim Santa Helena, Catanduva - SP",

  // Fotos da grade de "Lazer e Facilities".
  // - arquivo: nome do arquivo em assets/img/ (use a extensão correta).
  //   O WebP responsivo (640/1280/1920) é esperado em assets/img/webp/<n>/<base>.webp
  //   com base = arquivo sem extensão. Rode `npm run imagens` ao adicionar.
  // - item: nome EXATO do item da faixa que esta foto representa (torna
  //   o item clicável). Deixe "" para não vincular a nenhum item.
  // - legenda: texto exibido no lightbox e no alt da imagem.
  // Adicionar uma foto = incluir uma linha. Até 8 fotos aparecem na
  // grade; todas ficam acessíveis pela navegação do lightbox.
  LAZER_FOTOS: [
    {
      arquivo: "piscina-op3.jpg",
      item: "Piscina",
      legenda: "Perspectiva ilustrada da piscina do SoHo Smart",
    },
    {
      arquivo: "render-lobby.jpeg",
      item: "Lobby",
      legenda: "Perspectiva ilustrada do lobby do SoHo Smart",
    },
    {
      arquivo: "render-area-coberta.jpeg",
      item: "Área de lazer",
      legenda: "Perspectiva ilustrada da área comum coberta do SoHo Smart",
    },
  ],

  // Galeria (imagem principal + miniaturas). A ordem da lista é a ordem
  // de exibição; a primeira foto é a que aparece ao carregar.
  // - arquivo: nome em assets/img/. Rode `npm run imagens` para gerar
  //   o WebP responsivo em assets/img/webp/{640,1280,1920}/.
  // - legenda: alt da foto principal, rótulo da miniatura e legenda
  //   do lightbox.
  // - posicao (opcional): object-position do recorte (ex.: "top", "25% 50%").
  GALERIA_FOTOS: [
    { arquivo: "fachada-02-v2-sem-carros.jpg", legenda: "Fachada — vista alternativa" },
    { arquivo: "fachada-01-v2-sem-pessoas.jpg", legenda: "Fachada principal — SoHo Smart" },
    { arquivo: "acesso-01-humanizado.jpg",      legenda: "Acesso principal humanizado" },
    { arquivo: "render-lobby.jpeg",             legenda: "Lobby — perspectiva ilustrada" },
    { arquivo: "render-contexto.jpeg",          legenda: "Contexto urbano do empreendimento" },
    { arquivo: "acesso-02-humanizado.jpg",      legenda: "Entrada próxima — acesso secundário" },
    { arquivo: "acesso-comercial-01.jpg",       legenda: "Acesso comercial do térreo" },
    { arquivo: "render-entrada.jpeg",           legenda: "Entrada principal — vista interna" },
    { arquivo: "render-area-coberta.jpeg",      legenda: "Área comum coberta — perspectiva ilustrada" },
    { arquivo: "piscina-op3.jpg",               legenda: "Piscina — perspectiva ilustrada" },
    { arquivo: "render-fachada.jpeg",           legenda: "Fachada ao entardecer" },
  ],
};
