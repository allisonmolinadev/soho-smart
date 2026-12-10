# PENDENCIAS.md — SoHo Smart

Lista viva de lacunas e decisões em aberto. Atualize sempre que encontrar algo novo. Marque `✅` ao resolver (sem apagar, ajuda o histórico).

> **Modo desenvolvimento:** avisos de pendência marcados com `data-dev-apenas` no HTML (nota do mapa, nota das plantas, linha do registro de incorporação no rodapé) só aparecem com `MODO_DESENVOLVIMENTO: true` em `js/config.js` ou com `?dev=1` na URL. Em produção somem — nenhum `[FALTA: ...]` vaza para o público. Isso **não** resolve a pendência, só esconde o aviso. A tarefa continua aqui até ter o dado real.

---

## 🆕 Cadastro (pré-venda) novo + página obrigado/ (2026-12-09)

- [ ] ⚠️ **Webhook respondeu 404 no envio de teste** (2026-12-09, nome "TESTE SoHo Smart"): `{"code":404,"message":"The requested webhook \"POST forms-sites\" is not registered.","hint":"The workflow must be active for a production URL to run successfully..."}`. O fluxo `forms-sites` precisa estar **ativo** no n8n. Enquanto isso, todo envio cai na mensagem de erro. Refazer o teste depois de ativar.
- [ ] Confirmar com o responsável pela automação que a origem `site-soho-smart` está configurada no webhook e direciona os leads para o time do SoHo Smart.
- [ ] Confirmar que o webhook libera CORS para o domínio do site (o teste devolveu `Access-Control-Allow-Origin: null`; envio direto do navegador pode ser bloqueado).
- [x] **PNG recortado da torre** (`assets/img/torre-recorte.png`): recebido em 10/12/2026 ("Fachada 02.png", 850×1260, original em `_originais/`) e aplicado na seção de cadastro.
- [ ] **IDs dos pixels do SoHo Smart**: `META_PIXEL_ID` e `TIKTOK_PIXEL_ID` em `js/config.js` (vazios = não carregam). O evento "Lead" dispara em `obrigado/` só com cookies aceitos.
- [ ] Cores do brief mapeadas para os tokens do site: fundo #F5F7F6 → `--c-wild-sand` (#F4F4F4), texto #0A0A0A → `--c-black-hole`, cinza #8E8E8E → `--c-neutral-grey` (#828282), #333 → `--c-light-black` (#2B2C2D). Novo token `--c-erro` (#c0392b) só para erros. **Confirmar.**
- [ ] O evento `cadastro_sucesso` no `dataLayer` (GTM) deixou de existir — a conversão agora é a página `obrigado/`. Ajustar tags do GTM se já existirem.
- [ ] Textos para aprovação:
  - Apoio: "Material completo com plantas, especificações, projeto arquitetônico e valores sob consulta."
  - Campos: "Nome*", "Sobrenome*", "Telefone*", "E-mail*" (antes: Nome, WhatsApp, E-mail).
  - Consentimento: "Aceito receber informações sobre o empreendimento SoHo Smart e demais comunicações da FAJ Invest por e-mail, telefone e WhatsApp.*" (antes citava a FAJ Empreendimentos e a Política de Privacidade).
  - Botão: "Cadastre-se →" / "Enviando…".
  - Erros: "Informe seu nome.", "Informe seu sobrenome.", "Informe um telefone com DDD.", "Informe um e-mail válido.", "Para enviar, autorize o contato.", "Não foi possível enviar agora. Tente novamente em instantes."
  - Página obrigado/: "Cadastro recebido", "Obrigado pelo seu interesse.", "Recebemos os seus dados. Em breve nossa equipe entrará em contato e você receberá o material completo do SoHo Smart no e-mail informado.", "Voltar ao site →".
- ✅ URLs da Política de privacidade e dos Termos de uso preenchidas (fajinvest.com.br).

---

## 🆕 Seções ocultas (2026-12-09)

- [x] Seção "FAJ Invest & Housi" virou a página `housi/` (10/12/2026).
- [x] Página `housi/` refeita no layout `Site-Housi.png` (10/12/2026). Todos os arquivos de imagem existiam (fotos "imagem housi 01/03.webp", colchete, pin, logos FAJ Invest preto e Housi "Viva inteligente").
- [ ] **Terceira foto da página housi/** (`housi-conveniencia.jpg`, de `imagem housi 02.webp`): texto alternativo criado por nós — "Morador escolhendo produtos no mercadinho de conveniência do prédio". Confirmar.
- [ ] **Texto do banner da página housi/ para aprovação**: "Um **ecossistema completo** que transforma imóveis em negócios e **moradia inteligente** em um **estilo de vida.**" (banner de 10/12/2026, foto do lobby `assets/img/housi-banner.jpg`).
- [ ] **Cabeçalho da página housi/**: o brief do banner pedia cabeçalho transparente por cima da foto, mas o cabeçalho ficou preto sólido em todo o site (pedido de 10/12/2026); o banner começa logo abaixo dele. Confirmar.
- [ ] **Textos da página housi/ para aprovação**: blocos "Para quem investe: do endereço certo à gestão completa." / "Para quem mora: mais liberdade, menos burocracia.", parágrafos e "Construído pela FAJ. Operado pela Housi.". Saiu da página a abertura "No SoHo Smart, cada parceiro faz o que sabe fazer melhor..." (continua na seção da home).
- [ ] **Fotos da página housi/**: os arquivos têm 1118 px de largura; no desktop aparecem com 762 px (ok), mas em telas retina podem perder nitidez. Se houver versões maiores, substituir `assets/img/housi-investe.jpg` / `housi-mora.jpg`.
- [ ] **Meta description da housi/**: usa as duas primeiras frases do bloco "Para quem investe" (a primeira sozinha, "A FAJ Invest entrega o studio.", ficaria curta demais).
- [ ] Seção "Lazer e Facilities" escondida com `hidden`, e os links "Lazer" do menu, do menu mobile e do rodapé também. Confirmar se volta ou se pode ser removida de vez.

---

## 🆕 Rodapé novo (2026-12-09)

- [ ] ⚠️ **OBRIGATÓRIO — Registro de incorporação.** A Lei 4.591/64 (art. 32) exige o número do registro de incorporação em anúncios de imóveis na planta. Preencher `REGISTRO_INCORPORACAO` em `js/config.js` **antes da divulgação do lançamento**. Enquanto vazio, o site mostra só "Creci 042841-J" (e `[FALTA: registro de incorporação]` no `?dev=1`).
- [ ] **Endereço do plantão de vendas** — `ENDERECO_PLANTAO` está com o escritório da FAJ (R. Cândido Carneiro, 626 · Vila Bom Jesus, São José do Rio Preto · SP, 15014-200). Confirmar o endereço do plantão do SoHo Smart.
- [x] **Logo FAJ Invest em alta resolução** no rodapé: recebido em 10/12/2026 (13148px, original em `_originais/logo/`), reduzido para `assets/logos/faj-invest-branco-rodape.png` 2880×640.
- ✅ **URLs da Política de privacidade e dos Termos de uso** preenchidas em 2026-12-09.
- [ ] **Número do WhatsApp** (`WHATSAPP`) — vazio = linha do WhatsApp não aparece no rodapé (nem o botão flutuante).
- [ ] Textos para aprovação:
  - Descrição da marca: "Empreendimento residencial realizado pela FAJ Invest em Catanduva-SP."
  - Rótulos das colunas: "Empreendimento", "Institucional", "Contato".
  - Links: "Sobre", "Por que investir", "Localização", "Lazer", "Galeria", "Plantas", "Ficha técnica", "FAJ Invest", "Política de privacidade", "Termos de uso".
  - Barra de direitos: "© [ano] FAJ Invest · Todos os direitos reservados", "Perspectiva artística · Imagens ilustrativas", "Creci 042841-J · Registro de incorporação: [número]". (Antes o © era da FAJ Empreendimentos e o texto era "Imagens meramente ilustrativas.")
  - Botão flutuante "Voltar ao topo" (rótulo acessível).

---

## 🆕 Equipe — novo formato (2026-12-09)

Seção refeita em 2 colunas (créditos à esquerda, texto institucional da FAJ Invest + botão à direita). Textos que precisam da **sua aprovação**:

- [ ] Rótulo **"Realização"** (substitui "Incorporação e Construção").
- [ ] Rótulo **"Linha"** (acima do logo FAJ Invest).
- [ ] Título **"Construímos ativos que / atravessam o tempo."**
- [ ] Parágrafo 1: "A FAJ Invest atua no desenvolvimento de empreendimentos imobiliários com estratégia, consistência e visão de longo prazo."
- [ ] Parágrafo 2: "O SoHo Smart é parte de um portfólio pensado para investidores que valorizam localização, qualidade construtiva e decisões sólidas."
- [ ] Botão **"Conheça mais sobre a [logo FAJ Invest] →"**, link `URL_FAJ_INVEST` = `https://fajinvest.com.br` (**confirmar a URL**).
- [ ] Coluna da direita ficou com **50%** da largura (brief pedia ~35%): com 35% o título de 56px quebrava em 4 linhas. **Confirmar.**

---

## 🆕 Ficha Técnica — nova disposição (2026-12-09)

Reescrita como grade de 2 colunas (dados em `js/conteudo.js` → `conteudo.FICHA_TECNICA`, renderização em `js/modulos/ficha-tecnica.js`). Decisões que precisam da **sua aprovação**:

- [ ] **Rótulos encurtados** (eram os antigos, agora são os novos):
  - "Número Total de Unidades" → **"Total de unidades"**
  - "Quantidade de Elevadores" → **"Elevadores"**
  - "Quantidade de Torres" → **"Torres"**
  - "Quantidade de Unidades por andar" → **"Unidades por andar"**
  - "Quantidade de Pavimentos" → **"Pavimentos"**
- [ ] **Nova redação de Pavimentos** — valor "19" + complemento "pavimentos tipo + térreo, rooftop e 3 subsolos" (antes a lista estava explodida em bullets).
- [ ] **Nova redação de Elevadores** — valor "3" + complemento "elevadores na torre" + nota pequena "+ 1 elevador exclusivo para as áreas comerciais (Subsolo 1 ao Térreo)". Antes era uma frase corrida só.
- [ ] **Áreas pendentes agora somem da grade** (em vez de aparecer "[pendente]" literal). Quando vierem os valores reais, basta preencher `valor:` no array e elas entram automaticamente no 2º/3º/4º slot. **Confirmar que prefere assim** (ou se prefere manter "[pendente]" visível).
- [ ] **Tipologia** — ocupa as 2 colunas no final (`largoFull: true`), com valor "Studios Residenciais" sem numeração (`semNumero: true`). **Confirmar.**

Quando as 3 áreas pendentes chegarem: editar `js/conteudo.js`, preencher `valor:` em cada uma, salvar. A grade se reorganiza sozinha (numeração 01–09 em vez de 01–06, e o item que ocupa 2 cols se ajusta se a nova paridade mudar).

---

## 🆕 Em redesenho pelo layout aprovado (dez/2026) — decisões pendentes

Brief de redesign (dez/2026) manda seguir o PDF `layout/Site SoHo Smart.pdf`. As decisões abaixo foram tomadas por mim e precisam da **sua aprovação**:

- [ ] **Cabeçalho sticky após o hero** — o PDF não desenha o estado rolado. Minha decisão: fundo preto sólido (`--c-black-hole`), logo branco + menu Light branco + botão "↘ Cadastre-se" compacto. Aparece só depois que o hero sai de vista. **Confirmar?**
- [ ] **Faixa de dados removida do topo** — o layout não mostra o cartão "418 unidades · 26,82 m² · 1 min FAMECA · Rooftop" sobreposto ao hero. Removi do fluxo logo após o hero. Dados migram pra Ficha Técnica, onde já têm destaques. **Confirmar que não quer o cartão?**
- [x] **"Housi"** virou botão no cabeçalho + item no menu mobile e no rodapé (10/12/2026).
- [ ] **Seções fora do layout** (Lazer, Plantas, Acabamentos, Ficha, Pré-venda, Equipe, Rodapé): adaptadas por mim na MESMA linguagem do layout, alternando branco/preto. Aguarda seu OK ou layout dedicado.
- [ ] **Teaser**: espaço reservado na seção entre Por que investir e Housi, controlado por `TEASER_VIDEO` em `js/config.js` (vazio = seção oculta em produção; aparece com "teaser" em `?dev=1`).
- ✅ **Logo da Housi** — recebido em 2026-12-07, `assets/logos/housi.webp` (rosa Housi + "VIVA INTELIGENTE" em cinza).
- [x] **URL da página Housi** — `housi/`.
- [ ] **Botão da seção FAJ Invest & Housi (home)**: texto mudou de "Entenda essa parceria" para **"Conheça a Housi"** (layout de 10/12/2026). Destino hoje: `URL_PAGINA_HOUSI: "housi/"` (página da parceria no próprio site, mesma aba). **Confirmar destino final** (página interna ou site da Housi — URL externa abre em nova aba).
- [ ] **Rosa da seção FAJ Invest & Housi**: título e botão usam o token `--c-rosa-housi` `#EE269C` (do brief); o pin e o colchete do layout (PNG) são `#FF2A99`. Confirmar se o texto/botão devem usar o mesmo `#FF2A99` das imagens.

---

## 🆕 Hero nova — dez/2026

Hero reescrita seguindo `layout/Hero-Site-SoHo-Smart.png`. Saem o título **"Viva leve, viva smart."**, o botão **"Cadastre-se"** da hero e o **"SMART" vertical da esquerda**. Entra composição com logos FAJ + logo SoHo Smart + linha fina + "O Studios Residenciais" sobre o degradê preto, com "SMART" Rephen no canto direito.

### Pendências novas
- ✅ **Logo SoHo Smart na versão horizontal** (2026-12-07): `assets/logos/soho-smart-branco-horizontal.png` (1022×132 px). Em uso na hero.
- [ ] **Círculo vazado à esquerda de "Studios Residenciais"**: na referência aparece um "O" vazado antes do "Studios". Montei como círculo gráfico em SVG (`aria-hidden="true"`). **Confirmar se é elemento gráfico mesmo ou é a letra "O"** (caso seja a letra, o texto vira "O Studios Residenciais" lido normalmente e o SVG sai).
- ✅ **Logo no cabeçalho sobre a hero** (2026-12-07): mantido visível em todos os estados, inclusive sobre a hero, para funcionar como wayfinding. Decisão confirmada pelo cliente.
- [ ] **H1 para SEO**: virou `<h1 class="visualmente-oculto">SoHo Smart — Studios Residenciais em Catanduva-SP</h1>` no topo da `.hero` (o hero agora é o banner pronto do cliente, com `alt` descritivo). **Confirmar texto do H1?**

### Textos removidos da hero
- "Viva leve, viva smart." (título)
- "Cadastre-se" (botão da hero — segue existindo no cabeçalho sólido e no menu mobile; os CTAs internos de "Pré-venda" também continuam)
- "— Studios Residenciais em Catanduva-SP, em frente à FAMECA, por FAJ Empreendimentos." (texto oculto acessível, compactado para o novo H1)

---

## 🆕 Localização reformulada (modelo SoHo Square) — dez/2026

Trocado por brief do cliente (2026-12-07). Saem o mapa ilustrativo com marcadores numerados e a lista interativa de "Pontos próximos" (com `js/modulos/mapa.js` e `MAPA.PONTOS`/`MAPA.EMPREENDIMENTO` em `config.js` — tudo removido). Entra o modelo da `sohosquare.com.br`: PNG do mapa (clicável, abre no lightbox) + endereço com pino + iframe do Google Maps (respeitando cookies) + botão "Ver no Google Maps".

**Nomes e tempos dos pontos próximos** (para referência; não aparecem mais em pills na página, só no texto alternativo da imagem do mapa):

| Ponto                      | Tempo |
|----------------------------|-------|
| FAMECA                     | 1 min |
| Farmácia                   | 2 min |
| Supermercado Iquegami      | 3 min |
| Av. Eng. Nelson Machado    | 4 min |
| Centro                     | 5 min |
| Rod. Washington Luís       | 9 min |

### Pendências novas
- ✅ **`assets/img/mapa-localizacao.png`** (2026-12-09): PNG definitivo em uso, aparece acima do iframe do Google Maps. 3 WebP responsivos (640/1280/1920) gerados por `npm run imagens`. Placeholder "em finalização" some automaticamente.
- [ ] **`MAPA_EMBED_URL` definitivo** em `js/config.js` — hoje usa um fallback que centraliza no bairro. Ideal: pegar o link oficial de "Compartilhar → Incorporar um mapa" no Google Maps, com o pino exato do terreno.
- [ ] **Texto alternativo** do mapa (hoje descreve os pontos e tempos). Confirmar se é o que você quer que o leitor de tela anuncie, ou se prefere versão mais curta.

### Textos novos de interface (aprovar)
- Quadro cinza quando os cookies foram recusados ou ainda não foram decididos: **"O mapa interativo é carregado pelo Google Maps."**
- Botão do mesmo quadro: **"Carregar mapa"**
- Botão sempre visível (fundo branco sobre a seção preta): **"Ver no Google Maps"**

---

## 1. Assets ausentes

- ✅ **Planta do studio compacto** (2026-12-09): `assets/img/planta-soho-smart.png` (3020×3220 px). WebP responsivo gerado. Uma única planta ilustra as três metragens (25,54 / 25,71 / 26,03 m²), conforme print aprovado pelo cliente.
- ✅ **Imagem do mapa (`assets/img/mapa-localizacao.png`)** (2026-12-09) — resolvido; ver seção "Localização reformulada" acima.
- [ ] **Perspectivas de Lazer e Facilities** pendentes para a grade da seção Lazer. Hoje temos 3 (Piscina, Lobby, Área de lazer / área comum coberta). **Faltam**:
  - [ ] Academia
  - [ ] Coworking
  - [ ] Salão de festas
  - [ ] Área gourmet
  - [ ] Sala de jogos
  - [ ] Espaço beleza
  - [ ] Lavanderia
  - [ ] Market
  - [ ] Rooftop

  Quando chegar o arquivo, salve em `assets/img/`, rode `npm run imagens` e adicione uma linha em `js/config.js` → `LAZER_FOTOS` com `arquivo`, `item` e `legenda`. A grade se ajusta automaticamente.
- ✅ **Renders novos do arquiteto** (14 arquivos, dezembro/2026): comprimidos de 94 MB → 8.2 MB (JPEG progressivo, max 2560px, qualidade 82) em `assets/img/`. Originais em `assets/img/renders-novos/` intactos. Hero passou a usar `fachada-01-v2-sem-pessoas.jpg` (pôr do sol). Renders antigos (`render-*.jpeg`) continuam no lugar até a Etapa 4 decidir substituições na galeria, cards e seções.
- ✅ **WebP responsivo (640/1280/1920)**: gerado em `assets/img/webp/` via `npm run imagens`. 60 arquivos, hero 1920px=275KB / 640px=41KB (bem abaixo dos 400KB mobile do brief). Imagens grandes do site (hero, empreendimento, por que investir, transição, pré-venda, 6 da galeria) usam `<picture>` + `<source type="image/webp">` com fallback JPEG.
- ✅ **Layout da seção Plantas** (2026-12-09): print aprovado pelo cliente — texto à esquerda (logo SoHo Smart + "Planta Baixa" + descrição + FAJ Invest + metragem destaque + lista das 3 metragens) e planta à direita.
- ✅ **Padrão de pontos (halftone)** — recriado em SVG, `assets/padrao-pontos.svg`.

## 2. Dados ausentes da copy

- ✅ **Identificação de metragens** (2026-12-09): print aprovado define as três metragens como 25,54 m², 25,71 m² e 26,03 m² ("Metragens studios"), com uma planta ilustrativa única. Rótulos provisórios "Opção 01/02/03" foram removidos.
- [ ] **Ficha técnica** — 3 áreas pendentes (linhas escondidas via `data-pendente` em `index.html`):
  - Área Construída Total
  - Área Privativa Total
  - Área Comum Construída
- [ ] **Grafia "Iquegami"**: no PDF está "Supermercado (iquegami)". Em uso: **Iquegami** (maiúscula, como nome próprio).
- [ ] **Legenda do render ambíguo** (ângulo 3): em uso "Área comum coberta". Confirmar se é salão de festas, coworking ou gourmet.
- [ ] **Número de registro de incorporação** → agora em `REGISTRO_INCORPORACAO` (`js/config.js`) — ver bloco "Rodapé novo" no topo.
- [ ] **URL da Política de Privacidade** → agora em `URL_POLITICA_PRIVACIDADE` (`js/config.js`).
- [ ] **Domínio definitivo** — para `<link rel="canonical">`, `<meta property="og:url">`, `og:image` absoluta, `sitemap.xml` e `robots.txt`. Em uso como placeholder: `https://www.sohosmart.com.br/`.

## 3. Configurações técnicas (`js/config.js`)

- [ ] **`FORM_ENDPOINT`** — URL do backend do formulário. Vazio = simula envio no console.
- [ ] **`WHATSAPP`** — número com DDI. Vazio = botão flutuante não aparece.
- [ ] **`GTM_ID`** — Google Tag Manager (opcional; só carrega após "Aceitar" cookies).
- [ ] **`META_PIXEL_ID`** — Meta Pixel (opcional; só carrega após "Aceitar" cookies).
- [ ] **`MAPA_EMBED_URL`** — link oficial "Compartilhar → Incorporar" do Google Maps (ver "Localização reformulada" acima).

## 4. Textos de interface — propostas minhas (precisam da sua aprovação)

Todos os textos abaixo foram **propostos** e precisam ser aprovados (ou corrigidos). Estão em uso no site.

### Menu
- "O empreendimento", "Por que investir", "Localização", "Lazer", "Plantas", "Ficha técnica"

### Botões
- Cadastro (desktop + hero): "Quero me cadastrar"
- Cadastro (mobile compacto): "Cadastre-se"
- Menu mobile: "Menu" (ícone) / "Fechar"
- Localização: "Ver no Google Maps"
- Galeria (acessível): "Ampliar", "Anterior", "Próxima", "Fechar", contador "[n] de [total]"
- Plantas: "Ampliar planta"
- Formulário: "Enviar cadastro", "Enviando..."

### Formulário — campos
- "Nome", "WhatsApp", "E-mail"

### Formulário — consentimento (desmarcado)
- "Autorizo a FAJ Empreendimentos a entrar em contato comigo sobre o SoHo Smart, conforme a Política de Privacidade."

### Formulário — mensagens
- Sucesso: "Cadastro recebido! Em breve, um consultor da FAJ Invest fala com você."
- Erro de envio: "Não foi possível enviar agora. Tente de novo em instantes."
- Erros de campo:
  - "Informe seu nome."
  - "Informe um WhatsApp com DDD."
  - "Informe um e-mail válido."
  - "Para enviar, autorize o contato."

### Rodapé
- "Imagens meramente ilustrativas."
- "Registro de incorporação: [FALTA: número do registro]"
- "© 2026 FAJ Empreendimentos. Todos os direitos reservados."
- "Creci: 042841-J"
- Link: "Política de Privacidade"

### Aviso de cookies
- Texto: "Usamos cookies para melhorar sua experiência e medir o desempenho do site."
- Botões: "Aceitar" / "Recusar"

### WhatsApp flutuante
- Rótulo acessível: "Falar no WhatsApp"

## 5. Decisões de design minhas (confirmar)

- ✅ **Hero**: redesign (dez/2026) substituiu o render antigo pelo novo `fachada-01-v2-sem-pessoas.jpg` (fachada ao pôr do sol, sem pessoas). WebP responsivo com preload.
- ✅ **Hero v3 (2026-12-07)**: nova composição seguindo `layout/Hero-Site-SoHo-Smart.png` — logos FAJ, logo SoHo Smart, linha e "Studios Residenciais". Detalhes em "Hero nova" acima.
- [ ] **Render ambíguo (3)** entra na galeria com legenda "Área comum coberta".
- [ ] **Formato das fontes**: `.woff` (não convertido para `.woff2`). Posso converter se quiser ganhar ~30 % de tamanho.
- [ ] **Teaser Housi**: está fora da home (menu já preparado para receber item quando a página separada existir).
- [ ] **Hero H1**: para SEO, o H1 agora é o logo do SoHo Smart (com texto acessível oculto "— Studios Residenciais em Catanduva-SP, em frente à FAMECA"). A frase "Seu novo investimento onde tudo acontece." virou tagline em `<p>`. Visualmente igual, semanticamente melhor.
- [ ] **Neutral Grey em labels pequenos**: brief permite em "detalhes". Lighthouse pode flaggar contrast 3.65:1 em labels 15 px (abaixo de AA 4.5:1). Em uso conforme orientação do manual. Trocar para Light Black se quiser subir o Lighthouse a11y a 100.
- [x] **Direção editorial (dez/2026)**: manchete XL `--fs-display-xl` (60→220px) em Space Grotesk Bold para pontos de impacto (hero, rodapé decorativo, nome "Catanduva" na transição com `mix-blend-mode: difference`). Aplicado conforme brief REDESIGN.
- [x] **Rephen permanece removida** mesmo com briefs novos pedindo de volta. Space Grotesk Bold cobre todo display XL. Reintroduzir só com pedido explícito do cliente.
- [x] **Faixa escura única** em Lazer (`.secao--escuro`). Rodapé continua sendo a outra única exceção.
- [x] **Galeria horizontal** scroll-snap com itens 85/62/54vw (mobile/tablet/desktop).

## 6. Decisões técnicas já tomadas (documentadas para não re-perguntar)

- Site **claro** (fundo `#F4F4F4`); única exceção para fundo escuro é o rodapé.
- Marca monocromática: nenhuma cor nova.
- **Space Grotesk** em tudo (Rephen removida em 2026-11-27 a pedido do cliente). Escala de display em `--fs-display-s/m/l`.
- Texto corrido: 17–18 px, entrelinha 1.6, no máximo 70 caracteres por linha.
- Nenhuma cor fora dos tokens de `css/tokens.css`.
- Botões: altura mínima 52 px desktop / 48 px mobile.
- Formulário com rótulos acima dos campos (não só placeholder).
- Sem framework, sem CDN, sem build obrigatório. Sharp (script opcional) só para gerar WebP responsivo.
- **Conteúdo direto no HTML** (`index.html`) para melhor SEO; `js/config.js` guarda só o técnico.
- Pendências dentro de `index.html` ficam com `[FALTA: descrição]` **visível** (seção 4 do prompt original pede isso).

---

**Toda vez que uma pendência for resolvida**, marque `✅` em vez de apagar — ajuda o histórico.
