# CLAUDE.md — Site conceito SoHo Smart (FAJ Invest)

Este arquivo guia as próximas sessões de desenvolvimento. Leia antes de qualquer alteração.

## 1. O que é o projeto
Site de lançamento do **SoHo Smart**, em Catanduva-SP — studios residenciais em frente à FAMECA, foco em investidor. Primeiro lançamento da **FAJ Invest** na cidade. Incorporadora: **FAJ Empreendimentos**.

Página única, estática, pensada para captar cadastros de pré-venda. Hospedagem leve, sem build obrigatório.

## 2. Público e tom
- Investidores 40+, decidem por dados: localização, metragem, demanda por locação, lazer, construtora.
- Informação clara, direta, com dados em destaque (número grande + rótulo).
- **Nada importante depende de hover, texto pequeno ou animação.**
- Botão de cadastro **sempre** a um toque de distância.

## 3. Fontes da verdade
- **Copy final:** PDF `_originais/Site conceito do empreendimento _ SoHo Smart.pdf`. Texto entre aspas no prompt = exato, não editar.
- **Identidade visual:** PDF `_originais/SoHo Smart - Manual de Marca v1.0.pdf`.
- **Textos de interface:** seção 8 do prompt original. Qualquer texto fora dessa lista vira `[FALTA: descrição]` e vai para `PENDENCIAS.md`.
- **Nunca inventar informação** (número, nome, texto, URL). Lacunas → placeholder visível + entrada em `PENDENCIAS.md`.

## 4. Identidade visual (resumo operacional)

### Cores — tokens em `css/tokens.css`, nenhuma cor fixa fora dos tokens
| Token | Hex | Uso |
|---|---|---|
| `--c-black-hole` | `#050505` | Texto principal, botões principais |
| `--c-light-black` | `#2B2C2D` | Texto secundário, hover de botões, linhas de destaque |
| `--c-neutral-grey` | `#828282` | Linhas, ícones, texto grande. **Nunca em texto corrido sobre fundo claro.** |
| `--c-wild-sand` | `#F4F4F4` | Fundo principal do site |
| `--c-white` | `#FFFFFF` | Superfícies (cards, formulário) |

- Site é **CLARO**. Única exceção para fundo escuro: rodapé e, no máximo, uma faixa estreita de destaque.
- Marca é **monocromática**. Não criar cores novas. A cor vem das fotografias.

### Tipografia
- **Space Grotesk** (`Light/Regular/Medium/SemiBold/Bold.woff`): fonte única do site. Light para mensagens de reforço (ex.: subtítulo do hero), Medium para títulos informativos, SemiBold para dados e números, Regular para corpo, **Bold para manchetes XL**.
- Escala de display: `--fs-display-s/m/l` para títulos normais, `--fs-display-xl` (clamp 60→220px) para **manchetes de impacto** (hero, nome do bairro na transição). Manchete XL usa `line-height: 0.95` e `letter-spacing: -0.03em` (tokens `--lh-manchete`, `--ls-manchete`).
- Texto corrido: **18px desktop / 17px mobile**, entrelinha 1.6, no máx. **70 caracteres por linha**.
- Carregar com `@font-face` + `font-display: swap`. Formato disponível é `.woff` (não há `.woff2`).
- **Rephen foi removida da build (decisão do cliente, 2026-11-27)** e **continua removida mesmo se briefs de redesign pedirem ela de volta** — qualquer título grande vira Space Grotesk Bold. O `.woff` original fica em `_originais/fonts/` apenas para arquivo. Para reintroduzir, exigir decisão explícita do cliente.

### Logos — nunca escrever "SoHo Smart" com fonte no lugar do logo
- SoHo Smart: `preto` sobre fundo claro, `branco` sobre imagem/fundo escuro, `cinza` reservado para fundo muito claro de baixo contraste.
- FAJ Empreendimentos: aparece no hero ("by FAJ Empreendimentos"), seção Equipe.
- Lucas Fernandes Arquitetos (`lucas-fernandes-arquitetos-branco.png`): crédito de projeto na seção Equipe.
- FAJ Invest: na seção Equipe (crédito "Linha" + dentro do botão) e no rodapé (logo gigante decorativo cortado na base + nos direitos).
- Respeitar área de proteção do manual (relação `1x` / `3x`). Nunca distorcer, recolorir ou aplicar efeito.

### Recursos gráficos
- **Padrão de pontos em onda (halftone)**: cinza claro, baixa opacidade, em poucas seções (hero + 1–2), nunca atrás de texto que precise ser lido. **Recriar em SVG** (não há arquivo original na pasta).
- **Acabamentos** (`#acabamentos`, 10/12/2026): ≥900px grade `1.2fr 1fr` com a pilha de cards encostada à direita (layout original). No celular (<900px) os cards ficam alinhados à esquerda, na margem do texto.
- **Botões com cantos arredondados** (pedido do cliente, 10/12/2026): todos usam `--radius-botao` (8px) — `.btn`, cabeçalho, Cadastre-se do formulário, Equipe, Localização, setas da galeria, Housi, página obrigado/. Botões redondos (WhatsApp, voltar ao topo, lightbox) continuam círculos.
- **Cantos arredondados assimétricos** (como os blocos da paleta do manual): usar em recortes de imagem e destaques, com moderação.
- Fotografia **sem** filtro colorido ou sobreposição colorida.

## 5. O que NÃO fazer
- Degradês, brilhos, glows, desfoques decorativos.
- Seções inteiras em preto.
- Etiquetas pequenas em maiúsculas espaçadas acima de todo título.
- Tudo centralizado e simétrico.
- Cards com sombra grande, ícones em círculos coloridos, emojis.
- Seta "→" em todo link.
- Animação de surgir em todo elemento, scroll travado, parallax exagerado, cursor personalizado.
- Informação importante só no hover ou em texto pequeno e cinza.
- Carrosséis automáticos.

## 6. Tecnologia
- HTML + CSS + JavaScript puro (ES Modules). **Sem framework, sem CDN.**
- Página única `index.html` com âncoras. Mobile-first. Testar em 360 / 390 / 768 / 1024 / 1280 / 1920.
- Rolagem suave respeitando `prefers-reduced-motion`.
- Imagens: `<picture>` com `<source type="image/webp">` + fallback JPEG nas 11 imagens grandes (hero, empreendimento, por que investir, transição, pré-venda, 6 da galeria-faixa). `loading="lazy"` em tudo exceto hero; hero com `fetchpriority="high"` e `<link rel="preload" imagesrcset imagesizes="100vw">` apontando WebP. Rodar `npm run imagens` (sharp) para gerar `assets/img/webp/{640,1280,1920}/`.
- **Modo desenvolvimento**: `MODO_DESENVOLVIMENTO: true` em `js/config.js` ou `?dev=1` na URL aplica `.modo-dev` em `<html>`. CSS `html:not(.modo-dev) [data-dev-apenas] { display: none !important; }` esconde avisos de pendência em produção. Nenhum `[FALTA: ...]` vaza para o público.
- Formulário de cadastro: validação no cliente, captura de UTMs, POST JSON para `FORM_ENDPOINT` (webhook do grupo, `origem: "site-soho-smart"`, formato igual ao do SoHo Business — ver `INTEGRACAO.md`). Sucesso → `obrigado/` (página própria, noindex). Vazio → simula envio e redireciona. Honeypot contra spam.
- `js/config.js` centraliza: `MODO_DESENVOLVIMENTO`, `FORM_ENDPOINT`, WhatsApp, coordenadas dos marcadores do mapa, GTM ID, Meta Pixel ID, TikTok Pixel ID, URLs legais, endereço e registro de incorporação. **Analytics só carrega após "Aceitar" no banner de cookies** (inclusive os pixels de "Lead" na página `obrigado/`).
- SEO: `lang="pt-BR"`, único `h1`, hierarquia correta de títulos, Open Graph, favicon do logo, JSON-LD do empreendimento e da FAJ Empreendimentos.
- Acessibilidade: navegação completa por teclado, foco visível, `aria-current` no menu, lightbox com foco preso e Esc.
- Meta: Lighthouse 90+ nas 4 categorias no celular.

### 6.1 Direção visual editorial (redesign dez/2026)
- **Manchetes XL** em Space Grotesk Bold `--fs-display-xl` (60→220px) em pontos de impacto: "Catanduva" em `mix-blend-mode: difference` sobre foto na transição.
- **Cabeçalho com fundo preto sólido sempre**, desde o topo (pedido do cliente, 10/12/2026); sem transparência.
- **Botão "Cadastre-se" do cabeçalho** (`.cabecalho__cta`) fica sempre visível, desde o topo (pedido do cliente, 10/12/2026).
- **Hero = banner pronto do cliente** (10/12/2026): `<picture class="hero__banner">` com arte desktop `hero-banner-desktop.jpg` 2880×1200 (≥1024px) e mobile `hero-banner-mobile.jpg` 1080×1920; logos e textos já vêm na arte, nada sobreposto em HTML. Imagem inteira sem recorte (altura segue a proporção), respiro preto de `--altura-cabecalho` acima. Originais em `_originais/banners/`. Para trocar a arte: substituir os 2 JPG em `assets/img/` e rodar `npm run imagens`.
- **Faixa "Viva leve, viva smart"** (`.faixa-viva`, 10/12/2026, pedido do cliente): divisão fina preta logo depois do hero (a "faixa estreita de destaque" permitida). "viva" (minúsculo, pedido do cliente) fixo e a palavra ao lado (SemiBold) alterna entre "leve" e "smart" a cada 2,6s, subindo de baixo para cima (`js/modulos/faixa-viva.js`; só com a faixa na tela). Sem JS ou com reduced motion aparece a frase inteira "viva leve, viva smart", parada (também é o texto lido por leitores de tela).
- **Ritmo editorial**: seção empreendimento (`#empreendimento`, 10/12/2026) em duas metades sem espaço: texto à esquerda (fundo branco, margem da coluna do site, centralizado na vertical, máx. 580px) e foto inteira da torre `fachada-02-v2` (diferente da hero) na metade direita, 50% da tela, do topo à base, `object-fit: cover`, sem cantos/sombra; altura mín. 800px em 1920 (`41.667cqw`); até 1023px texto e depois a foto em largura total 4:5 — o PNG recortado `fachada-01-v2-recorte.png` saiu da seção (arquivo mantido), "Por que investir" como lista 01-04 (sem animação) com a foto da piscina esticada na altura exata da lista (≥1024px, `object-fit: cover`, `object-position: 40% center`, cantos retos; abaixo disso vem antes da lista em 16:10), "Plantas" com dados ao lado do card (grid `1.6fr + 1fr`).
- **Faixa escura**: `.secao--escuro` (background Black Hole) na seção Lazer. Galeria, Ficha Técnica e Equipe também têm fundo preto (pedidos do cliente, dez/2026), além do rodapé.
- **Galeria horizontal**: `.galeria-faixa` com `scroll-snap-type: x mandatory`, itens 85vw (mobile) / 62vw (tablet) / 54vw (desktop), botões Prev/Next em `js/modulos/galeria.js` (`iniciarFaixaHorizontal`).
- **Galeria de fotos** (seção `#galeria`): fundo Black Hole, imagem principal na coluna de conteúdo (16:9; 4:3 e largura total até 767px) com setas quadradas no canto inferior direito + faixa de miniaturas (proporção 16:10 a partir de 768px; 64px de altura no celular) na mesma largura da imagem principal: as miniaturas dividem a largura por igual (`flex: 1 0` mínimo 100px; 68px no celular), e quando não cabem ficam na mínima com rolagem horizontal sem barra e a última cortada na borda. Navegação circular por setas, miniaturas, ←/→ com foco na galeria e arraste no mobile; sem autoplay. Troca por crossfade de 300ms entre duas camadas `<picture>`. Clicar na principal abre o lightbox via `abrirLightbox()` exportado de `galeria.js`. Montada por `js/modulos/galeria-fotos.js` a partir de `config.GALERIA_FOTOS` (`arquivo`, `legenda`, `posicao` opcional). Título "Galeria de fotos" visível, alinhado à esquerda, mesmo estilo de "Localização" (SemiBold 60→75px); sem legendas sobre as fotos.
- **Ficha Técnica em grade** (seção `#ficha-tecnica`): título "Os números / *do projeto.*" + grade + logo SoHo Smart horizontal na metade esquerda (≥1024px) e a ilustração `predio.png` (traço branco, vertical) na direita (coluna `1.15fr`) com `object-fit: contain`, ampliada (imagem em `position: absolute`, `inset: 14% 0 0` — mexa nesse 14% para aumentar/diminuir), avança até a borda direita da tela (margin-right negativo) e encosta no fim da seção (margin-bottom negativo); abaixo de 1024px a imagem desce para baixo da ficha (máx. 26rem). Fundo preto, ficha em 2 cols, 1 no mobile; linhas 1px em branco 12% via `gap: 1px` + background no `<dl>`. Cada célula: rótulo numerado pequeno (`01 · ÁREA DO TERRENO`, caixa alta, cinza) + valor grande em Space Grotesk Light + complemento ao lado + nota opcional. Dados em `js/conteudo.js` → `FICHA_TECNICA`; renderização em `js/modulos/ficha-tecnica.js`. Itens com `valor: ""` somem e a numeração se reajusta; se o nº visível for ímpar, o último automaticamente vira `grid-column: 1 / -1`. `semNumero` oculta o `NN ·`; `largoFull` força 2 cols. Numeração é decorativa (`aria-hidden`); HTML é `<dl><div><dt><dd></div></dl>` (padrão HTML5 válido). **Sem animação de contagem.**
- **Equipe** (seção `#equipe`): fundo Black Hole, padding ~200px em 1920 (96px até 1023px). 2 colunas ≥1024px (`40% 50%`, `justify-content: space-between`; a direita ficou 50% e não 35% porque o título de 56px não cabia em 2 linhas): créditos à esquerda (rótulo 12px caixa alta 0.2em em `--c-neutral-grey` + logo FAJ Empreendimentos branco ~340px / FAJ Invest branco ~220px / logo Lucas Fernandes Arquitetos branco ~220px) e à direita título "Construímos ativos que / *atravessam o tempo.*" (Regular + Light itálico sintético, 36→56px, lh 1.05), 2 parágrafos 75% branco (máx. 70ch) e botão retangular (borda 1px branco 40% → 100% no hover, seta desloca 4px) com "CONHEÇA MAIS SOBRE A" + logo FAJ Invest (`alt=""`) + →, link em `config.URL_FAJ_INVEST` aplicado por `js/modulos/equipe.js`, nova aba, `aria-label` próprio. `h2` "Equipe" visualmente oculto. Textos aguardam aprovação em `PENDENCIAS.md`.
- **Cadastro** (seção `#pre-venda`, classes `.cadastro__*`): formato da seção de contato do SoHo Business. Fundo `--c-wild-sand`, borda superior 1px. **Mesmo formato do "Conheça o SoHo Smart", espelhado** (10/12/2026): ≥1024px duas metades sem espaço, fotos na metade esquerda (50% da tela, encostadas na borda, do topo à base, sem cantos) e textos/form à direita alinhados à coluna do site, centralizados na vertical; altura mín. `41.667cqw`; até 1023px form primeiro e fotos depois em largura total 4:5. Fotos: 2 da fachada (`fachada-02-v2.jpg` e `fachada-01-v2.jpg`, renders novos "Fachada 02 v2" e "Fachada 01 v2") em transição suave (opacidade 1,2s) a cada 5s — `js/modulos/cadastro-fotos.js`, `[data-troca-fotos]`, pedido do cliente de 10/12/2026 (exceção à regra de não ter carrossel automático); só roda com a seção na tela, parada com reduced motion; `object-fit: cover`. O PNG `torre-recorte.png` saiu da seção (arquivo mantido). Conteúdo: título "Faça seu cadastro e *saia na frente!*" (itálico Light cinza), subtítulo, apoio e form. Campos com placeholder + `<label>` visualmente oculto, só linha inferior 1px (2px no foco), Nome+Sobrenome lado a lado (1 por linha ≤480px), 16px no celular. Botão preto "Cadastre-se →" (hover transparente, seta 6px; "Enviando…" desabilitado 60%). Erros 13px em `--c-erro` (#c0392b, único token de cor funcional, só para erros).  Página `obrigado/` (`css/obrigado.css`, `js/obrigado.js`): fundo preto + fachada sob camada 82→93%, conteúdo central 580px com entrada suave.
- **Rodapé** (`footer.rodape`): fundo Black Hole, `overflow: clip`, linha 1px branco 12% no topo das colunas separando da seção Equipe (também preta). 4 colunas ≥1024px (`30% 1fr 1fr 1.3fr`), 2 no tablet, 1 no celular (40px entre blocos): Marca (logo SoHo Smart branco 96px + descrição 15px 85% branco) · Empreendimento (âncoras do menu) · Institucional (FAJ Invest / Política de privacidade / Termos de uso — URLs em `config`, vazio = some) · Contato (WhatsApp com ícone traço fino a partir de `config.WHATSAPP`, endereço de `config.ENDERECO_PLANTAO` em lista de linhas). Rótulos 11px caixa alta 0.25em `--c-neutral-grey`; links Medium 15px com sublinhado 1px que surge da esquerda (`::after` scaleX). Barra de direitos: linha 1px branco 12%, textos 11px caixa alta 0.2em cinza — ano automático, "Creci 042841-J" + registro de incorporação de `config.REGISTRO_INCORPORACAO` (vazio = só Creci; `[FALTA: ...]` com `data-dev-apenas`). Fecha com o logo FAJ Invest em 100% da largura, só ~60% da altura visível (`.rodape__marca` com altura calculada pela proporção do PNG), `aria-hidden`. Tudo preenchido por `js/modulos/rodape.js`.
- **Voltar ao topo** (`.voltar-topo`, `js/modulos/voltar-topo.js`): círculo fixo 52px (44px no celular) no canto inferior direito, aparece após 1 tela de rolagem, rolagem suave (instantânea com reduced motion). Sobe automaticamente via `--voltar-topo-bottom` para não cobrir o WhatsApp flutuante nem o aviso de cookies.
- **Animações discretas** (`js/modulos/animacoes.js`), todas respeitando `prefers-reduced-motion: reduce`:
  - Reveal por `clip-path: inset(0 100% 0 0)` em `[data-revelar]` (IntersectionObserver threshold 0.2, 900ms).
  - Contagem numérica em `[data-contar]` (1400ms easing cubic, `Intl.NumberFormat pt-BR`).
  - Parallax leve 12% em `[data-parallax]` só ≥1024px (rAF throttled).
- **Mapas da Localização** (PNG + Google Maps/placeholder) com cantos de 16px (`--radius-mapa`); no celular ficam dentro da margem do container (não sangram mais até a borda).
- **Recortes assimétricos**: formas arredondadas em recortes de imagem/destaques, com moderação.
- **Padrão de pontos**: `assets/padrao-pontos.svg`, baixa opacidade, nunca atrás de texto que precise ser lido.

## 7. Estrutura de pastas
```
site_soho_smart/
├── docs/                         # Entregáveis atuais (onde este arquivo mora)
│   ├── index.html
│   ├── guia-de-estilo.html       # Só na Fase 1
│   ├── css/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── componentes.css
│   │   └── secoes.css
│   ├── js/
│   │   ├── main.js
│   │   ├── config.js             # MODO_DESENVOLVIMENTO + endpoints
│   │   ├── conteudo.js           # dados editoriais (FICHA_TECNICA etc.)
│   │   └── modulos/              # cabecalho, menu, localizacao, lazer, galeria-fotos, ficha-tecnica, galeria, equipe, rodape, voltar-topo, formulario, cookies, animacoes, teaser, housi, whatsapp
│   ├── assets/
│   │   ├── fonts/                # Cópias organizadas dos .woff
│   │   ├── img/                  # Renders comprimidos + webp/ (640/1280/1920)
│   │   │   └── renders-novos/    # 14 JPG brutos do arquiteto (arquivo)
│   │   └── logos/                # SoHo Smart, FAJ Emp., FAJ Invest
│   ├── scripts/
│   │   ├── gerar-imagens.mjs     # sharp → webp/
│   │   └── importar-renders-novos.mjs  # comprime renders-novos/ → img/
│   ├── _originais/               # Fontes da verdade intocadas (PDFs, renders brutos, logos e fontes originais)
│   │   ├── fonts/                # .woff originais, inclui Rephen (arquivada)
│   │   ├── SMART-RENDER *.jpeg   # Renders brutos do arquiteto
│   │   ├── logo/Logotipo *.png   # Logos com nomes originais
│   │   ├── Site conceito do empreendimento _ SoHo Smart.pdf
│   │   └── SoHo Smart - Manual de Marca v1.0.pdf
│   ├── README.md
│   ├── PENDENCIAS.md
│   ├── INTEGRACAO.md
│   └── CLAUDE.md
```
**Originais em `_originais/` não são renomeados nem apagados** — a pasta `assets/` recebe cópias organizadas para uso no site.

## 8. Fluxo de trabalho
- Trabalhar **uma fase por vez**. Ao fim de cada, listar o que foi feito + o que o usuário deve testar e **parar**, aguardando confirmação.
- Fases concluídas na build inicial (Nov 2026):
  - 0 ✓ Inventário + este arquivo
  - 1 ✓ Tokens + `guia-de-estilo.html`
  - 2 ✓ Cabeçalho + hero + O empreendimento + Por que investir
  - 3 ✓ Localização (mapa + marcadores) + Lazer (lista + galeria)
  - 4 ✓ Plantas (abas) + Acabamentos + Ficha Técnica
  - 5 ✓ Pré-venda (form) + Equipe + Rodapé + Cookies + WhatsApp
  - 6 ✓ SEO + performance (preload, script sharp) + a11y + responsivo
  - 7 ✓ Revisão final de copy + documentação completa
- Redesign editorial (dez/2026), 7 etapas:
  - 1 ✓ Tokens + `guia-de-estilo` v2 (display XL, botões slide+seta, modo-dev)
  - 2 ✓ Cabeçalho (backdrop-filter blur) + Hero novo + Empreendimento + Por que investir editorial
  - 3 ✓ Transição com manchete `Catanduva` mix-blend + Localização (tempos em display-s tabular-nums) + Lazer na faixa escura + galeria horizontal scroll-snap
  - 4 ✓ Plantas com dados ao lado + Acabamentos como citação + Ficha técnica com destaques
  - 5 ✓ Importação de 14 renders novos (94→8.2MB) + reveal/parallax/contagem
  - 6 ✓ Pré-venda com imagem sangrando + Equipe display-s + Rodapé com manchete decorativa + WebP responsivo + Picture em todas as imagens grandes
  - 7 ✓ README/PENDENCIAS/CLAUDE.md + publicação GitHub Pages
- **Seção FAJ Invest & Housi na home** (`#faj-invest-housi`, `.housi-destaque`, 10/12/2026): reproduz o layout `Seção-Housi.png` (1920×800), entre "Por que investir" e "Localização". Desktop ≥1024px: composição absoluta em `vw` medida no print (colchete, texto, pin atrás, foto colada à direita com cantos esquerdos raio 110). Até 1023px: **texto primeiro** (colchete **deitado** por cima do título, `housi-colchete-deitado.png` = o mesmo PNG girado 90°, na largura do texto) e depois a foto 82vw 4:3 com pin à esquerda. Arquivos `assets/img/housi-neon.jpg`, `housi-pin.png`, `housi-colchete.png` (originais em `_originais/housi/`); o colchete é o PNG como fundo com `aspect-ratio` da imagem — **sempre na proporção original, nunca esticar** (pedido do cliente). Desktop: colchete na linha esquerda do conteúdo do cabeçalho e texto até antes do pin; título 64px, parágrafo 20px, botão 22px/46px de altura em 1920. Botão "Conheça a Housi" → `config.URL_PAGINA_HOUSI` via `js/modulos/housi.js` (vazio = oculto em produção; URL externa = nova aba). Hover usa `--c-rosa-housi-escuro`.
- **Página da Housi** (`housi/index.html` → sohosmart.com.br/housi/, 10/12/2026): a antiga seção "FAJ Invest & Housi" saiu da home e virou página própria, com o mesmo cabeçalho/menu/rodapé da home copiados (links `../#secao`) — **ao mudar o menu na home, mudar também lá**. Entrada JS `js/pagina-housi.js` (só cabeçalho, menu, rodapé, cookies, WhatsApp, voltar ao topo); cabeçalho já nasce sólido (`data-cabecalho-solido`). Na home, botão "Housi" no cabeçalho (`.cabecalho__housi`, contorno branco; some abaixo de 480px e fica no menu mobile) + item no menu mobile e no rodapé.
  - **Banner no topo** (`.housi-banner`, 10/12/2026, print aprovado do cliente): foto do lobby em largura total abaixo do cabeçalho preto, cantos de baixo raio 125 (48 no celular), altura 660 em 1920 (`34.375vw`; celular `max(520px, 75svh)`). Bloco colchete em pé (PNG proporcional) + logo Housi branco + texto em 4 linhas (`<br class="housi-banner__quebra">` só no desktop), alinhado à esquerda do conteúdo da página (coluna de até 1120px). Degradê preto da esquerda + radial atrás do texto (desktop) / de baixo (celular). Entrada suave do bloco (reduced motion respeitado). Foto com `fetchpriority="high"` e preload. 140px entre o banner e o título.
  - **Conteúdo (10/12/2026)** reproduz `Site-Housi.png` (1920×2243), classes `.parceria__*` em `css/secoes.css`: título h1 centralizado; 2 blocos (h2 "Para quem investe:" / "Para quem mora:" + subtítulo + parágrafo) com colchete em pé (PNG na proporção original, `aspect-ratio`) e texto centralizado na altura dele; 3 fotos (`assets/img/housi-investe.jpg`, `housi-conveniencia.jpg` e `housi-mora.jpg`) iguais em linha na largura da página (grade de 6 colunas, `--gap-fotos`); no celular a de conveniência vem logo depois da de quem investe; as 3 são botões que abrem o lightbox (`galeria.js`, grupo `housi`); frase "Construído pela FAJ. Operado pela Housi."; logos FAJ Invest preto | Housi (`housi-recorte.webp`); botão "Voltar para a home" (`.parceria__voltar`, mesmo estilo `.housi-destaque__botao` da home, link `../`); pin rosa atrás, cortado no canto inferior direito. Desktop ≥1024px: medidas do print (de x 143 a 1775 = 1632px) escaladas para a largura do conteúdo do cabeçalho **limitada a 1120px** (centralizada, `--w`) e reduzidas para 85% dela pela variável `--u` (blocos/fotos nas pontas, mais espaço no meio; mude o 0.85 para aumentar/diminuir o conteúdo) (1px do print, em `cqw`: `.parceria` é container) — para aumentar/diminuir a página inteira, mude só esse 1120px; margens no celular = `--container-pad`. Até 1023px: uma coluna, bloco seguido da foto (4:3, raio 40), colchete **em pé à esquerda**, na altura do bloco (absoluto top/bottom 0 + `aspect-ratio` → largura proporcional, sem esticar), borda esquerda alinhada às fotos, texto com `padding-left` 19vw (64px no tablet); ícones do cliente (`assets/icones/housi-tendencia.svg` / `housi-pessoas.svg`, rosa) acima dos títulos dos blocos; tablet limitado a 640px; pin abaixo dos logos (não cobrir o logo rosa da Housi). Originais das fotos em `_originais/housi/imagem housi 01/03.webp`.
- **Seção "Lazer e Facilities" (`#lazer`) está OCULTA** com `hidden` (pedido do cliente, 2026-12-09), junto com os 3 links "Lazer" (menu, menu mobile, rodapé). Para voltar, apagar os 4 `hidden`.
- **Próximas sessões**: ler `PENDENCIAS.md` primeiro para ver o que mudou e o que ainda falta. Para ligar o site de verdade (publicação), seguir o checklist do `README.md` seção 5.

## 9. Convenções de código
- Nomes em português (classes, IDs, variáveis de conteúdo).
- BEM relaxado: `.bloco`, `.bloco__parte`, `.bloco--modificador`.
- CSS organizado em camadas: tokens → base → layout → componentes → seções.
- Nada de `!important`. Nada de cores fora de tokens.
- Conteúdo textual mora em um lugar só (ver seção 11 do prompt). Ficha técnica, plantas, pontos do mapa e lazer vêm de listas fáceis de editar.

## 10. Lacunas conhecidas
Ver `PENDENCIAS.md` para a lista viva. Sempre atualizar lá ao encontrar coisa nova.
