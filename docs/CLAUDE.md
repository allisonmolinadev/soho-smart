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
- **Space Grotesk** (`Light/Regular/Medium/SemiBold/Bold.woff`): fonte única do site. Light para mensagens de reforço (ex.: subtítulo do hero), Medium para títulos informativos, SemiBold para dados e números, Regular para corpo.
- Escala de display para títulos grandes: tokens `--fs-display-s/m/l` em `css/tokens.css`.
- Texto corrido: **18px desktop / 17px mobile**, entrelinha 1.6, no máx. **70 caracteres por linha**.
- Carregar com `@font-face` + `font-display: swap`. Formato disponível é `.woff` (não há `.woff2`).
- Rephen foi removida da build (decisão do cliente, 2026-11-27). O arquivo `.woff` original continua em `_originais/fonts/` para arquivo.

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
- Imagens: `loading="lazy"` (exceto 1ª dobra), `width`/`height` definidos, `srcset` responsivo. Script `npm run imagens` (sharp) gera WebP 640/1280/1920 em pasta separada — opcional, o site funciona sem ele.
- Formulário só no frontend por enquanto: validação, captura de UTM + página de origem, endpoint via `js/config.js` (`FORM_ENDPOINT`). Vazio → simula envio. Honeypot contra spam.
- `js/config.js` centraliza: `FORM_ENDPOINT`, WhatsApp, coordenadas dos marcadores do mapa, GTM ID, Meta Pixel ID. **Analytics só carrega após "Aceitar" no banner de cookies.**
- SEO: `lang="pt-BR"`, único `h1`, hierarquia correta de títulos, Open Graph, favicon do logo, JSON-LD do empreendimento e da FAJ Empreendimentos.
- Acessibilidade: navegação completa por teclado, foco visível, `aria-current` no menu, lightbox com foco preso e Esc.
- Meta: Lighthouse 90+ nas 4 categorias no celular.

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
│   │   ├── config.js
│   │   ├── conteudo.js
│   │   └── modulos/              # cabecalho, menu, mapa, plantas, galeria, formulario, cookies
│   ├── assets/
│   │   ├── fonts/                # Cópias organizadas dos .woff
│   │   ├── img/                  # Renders, mapa, perspectivas de lazer
│   │   └── logos/                # SoHo Smart, FAJ Emp., FAJ Invest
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
