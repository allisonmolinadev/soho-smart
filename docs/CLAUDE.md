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
- Escala de display: `--fs-display-s/m/l` para títulos normais, `--fs-display-xl` (clamp 60→220px) para **manchetes de impacto** (hero, rodapé decorativo, nome do bairro na transição). Manchete XL usa `line-height: 0.95` e `letter-spacing: -0.03em` (tokens `--lh-manchete`, `--ls-manchete`).
- Texto corrido: **18px desktop / 17px mobile**, entrelinha 1.6, no máx. **70 caracteres por linha**.
- Carregar com `@font-face` + `font-display: swap`. Formato disponível é `.woff` (não há `.woff2`).
- **Rephen foi removida da build (decisão do cliente, 2026-11-27)** e **continua removida mesmo se briefs de redesign pedirem ela de volta** — qualquer título grande vira Space Grotesk Bold. O `.woff` original fica em `_originais/fonts/` apenas para arquivo. Para reintroduzir, exigir decisão explícita do cliente.

### Logos — nunca escrever "SoHo Smart" com fonte no lugar do logo
- SoHo Smart: `preto` sobre fundo claro, `branco` sobre imagem/fundo escuro, `cinza` reservado para fundo muito claro de baixo contraste.
- FAJ Empreendimentos: aparece no hero ("by FAJ Empreendimentos"), seção Equipe e rodapé.
- FAJ Invest: no rodapé.
- Respeitar área de proteção do manual (relação `1x` / `3x`). Nunca distorcer, recolorir ou aplicar efeito.

### Recursos gráficos
- **Padrão de pontos em onda (halftone)**: cinza claro, baixa opacidade, em poucas seções (hero + 1–2), nunca atrás de texto que precise ser lido. **Recriar em SVG** (não há arquivo original na pasta).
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
- Formulário só no frontend por enquanto: validação, captura de UTM + página de origem, endpoint via `js/config.js` (`FORM_ENDPOINT`). Vazio → simula envio. Honeypot contra spam.
- `js/config.js` centraliza: `MODO_DESENVOLVIMENTO`, `FORM_ENDPOINT`, WhatsApp, coordenadas dos marcadores do mapa, GTM ID, Meta Pixel ID. **Analytics só carrega após "Aceitar" no banner de cookies.**
- SEO: `lang="pt-BR"`, único `h1`, hierarquia correta de títulos, Open Graph, favicon do logo, JSON-LD do empreendimento e da FAJ Empreendimentos.
- Acessibilidade: navegação completa por teclado, foco visível, `aria-current` no menu, lightbox com foco preso e Esc.
- Meta: Lighthouse 90+ nas 4 categorias no celular.

### 6.1 Direção visual editorial (redesign dez/2026)
- **Manchetes XL** em Space Grotesk Bold `--fs-display-xl` (60→220px) em pontos de impacto: "SoHo Smart" decorativo no rodapé (stroke 1px branco 18% opacity), "SMART" opacity 0.045 atrás da seção empreendimento, "Catanduva" em `mix-blend-mode: difference` sobre foto na transição.
- **Ritmo editorial**: seção empreendimento com grid `480px + 1fr` e margin-right negativo (imagem sangrando), "Por que investir" como lista 01-04 com foto sticky, "Plantas" com dados ao lado do card (grid `1.6fr + 1fr`), Pré-venda com imagem sangrando até a borda da viewport via `margin-left: calc((100vw - var(--container-max)) / -2 - var(--container-pad))`.
- **Faixa escura**: `.secao--escuro` (background Black Hole) **só** na seção Lazer. Fora dela, rodapé é a única exceção de fundo escuro no site.
- **Galeria horizontal**: `.galeria-faixa` com `scroll-snap-type: x mandatory`, itens 85vw (mobile) / 62vw (tablet) / 54vw (desktop), botões Prev/Next em `js/modulos/galeria.js` (`iniciarFaixaHorizontal`).
- **Animações discretas** (`js/modulos/animacoes.js`), todas respeitando `prefers-reduced-motion: reduce`:
  - Reveal por `clip-path: inset(0 100% 0 0)` em `[data-revelar]` (IntersectionObserver threshold 0.2, 900ms).
  - Contagem numérica em `[data-contar]` (1400ms easing cubic, `Intl.NumberFormat pt-BR`).
  - Parallax leve 12% em `[data-parallax]` só ≥1024px (rAF throttled).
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
│   │   ├── conteudo.js
│   │   └── modulos/              # cabecalho, menu, localizacao, plantas, galeria, formulario, cookies, animacoes, teaser, housi, whatsapp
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
- A página precisa ficar **preparada para uma página separada da Housi depois** (o menu ganha mais um item; nada de implementar agora).
- **Próximas sessões**: ler `PENDENCIAS.md` primeiro para ver o que mudou e o que ainda falta. Para ligar o site de verdade (publicação), seguir o checklist do `README.md` seção 5.

## 9. Convenções de código
- Nomes em português (classes, IDs, variáveis de conteúdo).
- BEM relaxado: `.bloco`, `.bloco__parte`, `.bloco--modificador`.
- CSS organizado em camadas: tokens → base → layout → componentes → seções.
- Nada de `!important`. Nada de cores fora de tokens.
- Conteúdo textual mora em um lugar só (ver seção 11 do prompt). Ficha técnica, plantas, pontos do mapa e lazer vêm de listas fáceis de editar.

## 10. Lacunas conhecidas
Ver `PENDENCIAS.md` para a lista viva. Sempre atualizar lá ao encontrar coisa nova.
