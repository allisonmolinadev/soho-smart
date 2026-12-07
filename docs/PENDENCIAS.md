# PENDENCIAS.md — SoHo Smart

Lista viva de lacunas e decisões em aberto. Atualize sempre que encontrar algo novo. Marque `✅` ao resolver (sem apagar, ajuda o histórico).

> **Modo desenvolvimento:** avisos de pendência marcados com `data-dev-apenas` no HTML (nota do mapa, nota das plantas, linha do registro de incorporação no rodapé) só aparecem com `MODO_DESENVOLVIMENTO: true` em `js/config.js` ou com `?dev=1` na URL. Em produção somem — nenhum `[FALTA: ...]` vaza para o público. Isso **não** resolve a pendência, só esconde o aviso. A tarefa continua aqui até ter o dado real.

---

## 🆕 Em redesenho pelo layout aprovado (dez/2026) — decisões pendentes

Brief de redesign (dez/2026) manda seguir o PDF `layout/Site SoHo Smart.pdf`. As decisões abaixo foram tomadas por mim e precisam da **sua aprovação**:

- [ ] **Cabeçalho sticky após o hero** — o PDF não desenha o estado rolado. Minha decisão: fundo preto sólido (`--c-black-hole`), logo branco + menu Light branco + botão "↘ Cadastre-se" compacto. Aparece só depois que o hero sai de vista. **Confirmar?**
- [ ] **Faixa de dados removida do topo** — o layout não mostra o cartão "418 unidades · 26,82 m² · 1 min FAMECA · Rooftop" sobreposto ao hero. Removi do fluxo logo após o hero. Dados migram pra Ficha Técnica, onde já têm destaques. **Confirmar que não quer o cartão?**
- [ ] **"Housi" não entra no menu principal** agora. Decidir se vira item quando houver página separada.
- [ ] **Seções fora do layout** (Lazer, Plantas, Acabamentos, Ficha, Pré-venda, Equipe, Rodapé): adaptadas por mim na MESMA linguagem do layout, alternando branco/preto. Aguarda seu OK ou layout dedicado.
- [ ] **Teaser**: espaço reservado na seção entre Por que investir e Housi, controlado por `TEASER_VIDEO` em `js/config.js` (vazio = seção oculta em produção; aparece com "teaser" em `?dev=1`).
- ✅ **Logo da Housi** — recebido em 2026-12-07, `assets/logos/housi.webp` (rosa Housi + "VIVA INTELIGENTE" em cinza).
- [ ] **URL da página Housi** — `URL_PAGINA_HOUSI` em `js/config.js`. Enquanto vazia, botão "Entenda essa parceria" fica oculto em produção.

---

## 1. Assets ausentes

- [ ] **Imagens das 3 plantas** — Opção 01 (27,49 m²), Opção 02 e Opção 03 (ambas 26,82 m²). Placeholder SVG em uso. _Impacta: seção Plantas._
- [ ] **Imagem definitiva do mapa** / foto aérea da região Sudeste de Catanduva. Placeholder SVG em uso; marcadores já posicionados por % em `js/config.js`.
- [ ] **Fotos individuais** dos 14 itens de Lazer e Facilities (só há 6 renders gerais). Site funciona com a lista textual completa + galeria com o que existe.
- ✅ **Renders novos do arquiteto** (14 arquivos, dezembro/2026): comprimidos de 94 MB → 8.2 MB (JPEG progressivo, max 2560px, qualidade 82) em `assets/img/`. Originais em `assets/img/renders-novos/` intactos. Hero passou a usar `fachada-01-v2-sem-pessoas.jpg` (pôr do sol). Renders antigos (`render-*.jpeg`) continuam no lugar até a Etapa 4 decidir substituições na galeria, cards e seções.
- ✅ **WebP responsivo (640/1280/1920)**: gerado em `assets/img/webp/` via `npm run imagens`. 60 arquivos, hero 1920px=275KB / 640px=41KB (bem abaixo dos 400KB mobile do brief). Imagens grandes do site (hero, empreendimento, por que investir, transição, pré-venda, 6 da galeria) usam `<picture>` + `<source type="image/webp">` com fallback JPEG.
- [ ] **Referência de layout da seção Plantas do SoHo Square** (o PDF diz "Igual square, mas com essas metragens"). Opcional — ajustar quando chegar.
- ✅ **Padrão de pontos (halftone)** — recriado em SVG, `assets/padrao-pontos.svg`.

## 2. Dados ausentes da copy

- [ ] **Identificação de cada planta** — nome ou posição no andar. Sem isso, "Opção 01/02/03" são rótulos provisórios; as duas plantas de 26,82 m² ficam indistinguíveis.
- [ ] **Ficha técnica** — 3 áreas pendentes (linhas escondidas via `data-pendente` em `index.html`):
  - Área Construída Total
  - Área Privativa Total
  - Área Comum Construída
- [ ] **Grafia "Iquegami"**: no PDF está "Supermercado (iquegami)". Em uso: **Iquegami** (maiúscula, como nome próprio).
- [ ] **Legenda do render ambíguo** (ângulo 3): em uso "Área comum coberta". Confirmar se é salão de festas, coworking ou gourmet.
- [ ] **Número de registro de incorporação** → rodapé (`index.html`, substituir `[FALTA: número do registro]`).
- [ ] **URL da Política de Privacidade** → rodapé (`index.html`, `href="#"` do link).
- [ ] **Domínio definitivo** — para `<link rel="canonical">`, `<meta property="og:url">`, `og:image` absoluta, `sitemap.xml` e `robots.txt`. Em uso como placeholder: `https://www.sohosmart.com.br/`.

## 3. Configurações técnicas (`js/config.js`)

- [ ] **`FORM_ENDPOINT`** — URL do backend do formulário. Vazio = simula envio no console.
- [ ] **`WHATSAPP`** — número com DDI. Vazio = botão flutuante não aparece.
- [ ] **`GTM_ID`** — Google Tag Manager (opcional; só carrega após "Aceitar" cookies).
- [ ] **`META_PIXEL_ID`** — Meta Pixel (opcional; só carrega após "Aceitar" cookies).
- [ ] **`MAPA.IMG`** — caminho da imagem real do mapa (quando chegar).
- [ ] **`MAPA.EMPREENDIMENTO` e `MAPA.PONTOS`** — ajustar coordenadas em % sobre a imagem real.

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
