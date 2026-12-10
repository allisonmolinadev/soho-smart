# SoHo Smart — Site conceito

Site de lançamento do **SoHo Smart**, da FAJ Invest, em Catanduva-SP. Studios residenciais em frente à FAMECA.

HTML + CSS + JavaScript puro, página única. Sem framework, sem build obrigatório.

---

## 1. Rodando localmente

Clique duplo no `index.html` funciona, mas para desenvolvimento use um servidor local (ES Modules exigem HTTP):

- **VS Code**: instale a extensão **Live Server** e clique em "Go Live" no canto inferior direito.
- **Node (sem instalar nada global)**:
  ```bash
  npx serve .
  ```
- **Python**:
  ```bash
  python -m http.server 8000
  ```

Acesse em `http://localhost:…`.

---

## 2. Estrutura de pastas

```
docs/
├── index.html                   ← página única
├── guia-de-estilo.html          ← showcase do design system (Fase 1)
├── CLAUDE.md                    ← regras do projeto (não apagar)
├── PENDENCIAS.md                ← lacunas e decisões em aberto
├── INTEGRACAO.md                ← backend do formulário + analytics
├── obrigado/index.html          ← página de agradecimento (noindex) + js/obrigado.js + css/obrigado.css
├── README.md                    ← este arquivo
├── robots.txt
├── sitemap.xml
├── package.json                 ← só para o script npm run imagens
│
├── css/
│   ├── tokens.css               ← cores, tipografia, espaçamento (ÚNICA fonte de cor)
│   ├── base.css                 ← @font-face, reset, componentes base
│   ├── layout.css               ← grades e estrutura de seções
│   ├── componentes.css          ← cabeçalho, menu, hero, mapa, galeria, lightbox, cookies, whatsapp
│   └── secoes.css               ← estilos específicos de cada seção
│
├── js/
│   ├── main.js                  ← entrada, importa tudo + ativa .modo-dev
│   ├── config.js                ← ÚNICA fonte de configuração técnica (+ MODO_DESENVOLVIMENTO)
│   └── modulos/
│       ├── cabecalho.js         ← header com backdrop-filter blur + aria-current
│       ├── menu.js              ← menu mobile em tela cheia
│       ├── localizacao.js       ← PNG do mapa + iframe do Google (cookie gate)
│       ├── lazer.js             ← grade de fotos + vínculo item↔foto
│       ├── galeria-fotos.js     ← galeria com imagem principal + miniaturas
│       ├── galeria.js           ← lightbox com grupos + iniciarFaixaHorizontal
│       ├── equipe.js            ← aplica URL_FAJ_INVEST no botão da seção Equipe
│       ├── rodape.js            ← WhatsApp, endereço, links legais, ano e registro no rodapé
│       ├── voltar-topo.js       ← botão fixo "Voltar ao topo"
│       ├── formulario.js        ← cadastro: validação, máscara, UTMs, POST JSON → obrigado/
│       ├── cookies.js           ← banner + carregamento condicional de GTM/Pixel
│       ├── whatsapp.js          ← botão flutuante
│       └── animacoes.js         ← reveal clip-path + contagem + parallax leve
│
├── assets/
│   ├── fonts/                   ← Space Grotesk (.woff, 5 pesos: Light→Bold)
│   ├── logos/                   ← SoHo Smart, FAJ Empreendimentos, FAJ Invest
│   ├── img/                     ← renders comprimidos + placeholders
│   │   ├── fachada-*.jpg        ← 14 renders novos do arquiteto (compactos, max 2560px q82)
│   │   ├── acesso-*.jpg
│   │   ├── piscina-*.jpg
│   │   ├── render-*.jpeg        ← renders antigos (coexistem até substituição completa)
│   │   ├── mapa-localizacao.png  ← quando o cliente enviar (hoje falta)
│   │   ├── planta-soho-smart.png
│   │   ├── renders-novos/       ← JPG brutos do arquiteto (arquivo intacto, 94MB)
│   │   └── webp/                ← 640/1280/1920 — gerada por `npm run imagens`
│   └── padrao-pontos.svg
│
└── scripts/
    ├── gerar-imagens.mjs        ← WebP responsivo com sharp (640/1280/1920)
    └── importar-renders-novos.mjs ← comprime renders-novos/ → assets/img/ (max 2560 q82)
```

Os PDFs e imagens originais ficam na raiz de `docs/` **intactos**. Os arquivos em `assets/` são cópias organizadas.

---

## 3. Onde editar

### 3.1 Textos da página
Todos os textos visíveis estão no `index.html`. Abra, procure a seção pelo nome, edite in-place. Comentários HTML separam cada seção com `<!-- ===== NOME ===== -->`.

### Conheça o SoHo Smart (`#empreendimento`)

Duas metades: texto à esquerda e foto inteira da torre na direita (50% da tela, do topo à base), em `assets/img/fachada-02-v2.jpg` + WebP. Para trocar a foto, mude o `src`/`srcset` em `index.html`; o enquadramento é o `object-position` de `.empreendimento__imagem` em `css/secoes.css`. No celular, texto primeiro e foto 4:5 em largura total.

### 3.1.1 Hero
A hero segue a composição de `layout/Hero-Site-SoHo-Smart.png`. Os elementos são, de cima para baixo no bloco central: logos FAJ Empreendimentos + FAJ Invest, logo SoHo Smart, linha fina branca, "Studios Residenciais" com um círculo vazado à esquerda. Para trocar a foto da torre, substitua `assets/img/fachada-01-v2-sem-pessoas.jpg` e rode `npm run imagens`. Para trocar algum logo, os arquivos ficam em `assets/logos/`.

O H1 é só para SEO (texto "SoHo Smart — Studios Residenciais em Catanduva-SP", visualmente oculto); o logo é imagem com `alt="SoHo Smart"`. Para mudar o texto do H1, edite `<h1 class="visualmente-oculto" id="hero-titulo">` no `index.html`.

### 3.2 Lista do Lazer e Facilities
A seção tem **três partes**:

- **Faixa de 14 itens (ícone + nome)**: em `index.html`, dentro de `<ul class="lazer__lista">`. Cada `<li class="lazer__item" data-lazer-item="Nome">` é um espaço — o `data-lazer-item` é o que liga o item à foto (ver abaixo). Para trocar um ícone, edite o `<svg class="lazer__icone">` do `<li>`.
- **Grade de fotos** (abaixo da faixa): preenchida pelo JS a partir de `js/config.js` → `LAZER_FOTOS`. Para adicionar uma foto:
  1. Salve o arquivo em `docs/assets/img/` (jpg/jpeg/png).
  2. Rode `npm run imagens` para gerar as versões WebP responsivas.
  3. Em `js/config.js`, adicione uma linha ao array:
     ```js
     { arquivo: "nome-do-arquivo.jpg", item: "Nome do item", legenda: "Perspectiva ilustrada ..." }
     ```
     - `arquivo` precisa casar com o nome real em `assets/img/`.
     - `item` precisa casar com o `data-lazer-item` de algum `<li>` (torna esse item clicável). Deixe `""` para não vincular.
     - `legenda` aparece no lightbox e vira o `alt` da imagem.
  A grade se ajusta automaticamente (até 8 fotos aparecem; 9+ ficam acessíveis pela navegação ←/→ do lightbox).
- **Vínculo item ↔ foto**: quando o `item` de alguma foto bate com o `data-lazer-item` de algum `<li>`, o item vira clicável e abre essa foto no lightbox. Itens sem foto correspondente ficam só como texto.

### 3.3 Ficha técnica
Dados em `js/conteudo.js` → `conteudo.FICHA_TECNICA`. O HTML em `index.html` é só um stub (`<dl class="ficha" data-ficha></dl>`); o módulo `js/modulos/ficha-tecnica.js` monta as células a partir do array.

Cada item do array:

```js
{
  rotulo: "Área do terreno",        // dt (vira caixa alta pelo CSS)
  valor: "3.928,50",                // número/texto em destaque (Light grande)
  complemento: "m²",                // unidade ao lado do valor na mesma linha (opcional)
  nota: "...",                      // linha pequena abaixo (opcional)
  semNumero: true,                  // oculta "NN · " no rótulo (opcional)
  largoFull: true,                  // força ocupar as 2 colunas (opcional)
}
```

**Para publicar um item pendente** (ex.: Área Construída Total): abra `js/conteudo.js`, preencha `valor:` com o número. Pronto — ele entra automaticamente na grade, a numeração 01, 02, 03… se ajusta, e o último item (ou o `largoFull`) continua ocupando 2 colunas quando precisa.

**Para esconder um item**: deixe `valor: ""` (string vazia). Ele some da grade.

**Para reordenar**: mova a linha no array. A numeração segue a ordem de exibição.

**Para adicionar um novo item**: basta inserir um objeto novo no array; a grade e a numeração se ajustam sozinhas.

### 3.4 Mapa (seção Localização)
A seção tem três peças editáveis:

- **PNG do mapa**: salve a imagem em `docs/assets/img/mapa-localizacao.png` e rode `npm run imagens` para gerar as versões WebP responsivas. O arquivo é referenciado em `index.html` no `<figure data-mapa-imagem>`. Enquanto o PNG não existir, aparece uma caixa tracejada com a mensagem "Mapa ilustrativo da região em finalização. Veja a localização interativa abaixo." (em `?dev=1` também aparece a dica técnica com o caminho esperado).
- **Mapa do Google (iframe)**: a URL fica em `js/config.js` → `MAPA_EMBED_URL`. Para o link oficial, abra o endereço no Google Maps, clique em **Compartilhar → Incorporar um mapa** e copie a URL do `src` do iframe.
- **Botão "Ver no Google Maps"**: o `href` fica direto no `index.html` (um `<a>` dentro de `<section id="localizacao">`). Atualize se o endereço mudar.

### 3.5 Plantas
`index.html` → procure por `<section id="plantas">`. A seção tem **uma única planta ilustrativa** (PNG) e uma lista textual das três metragens disponíveis. Para editar:

- **Planta**: substitua `assets/img/planta-soho-smart.png` pelo arquivo novo (manter nome ou atualizar `src`/`data-src`/`srcset`). Rode `npm run imagens` para gerar WebP responsivo.
- **Metragem em destaque** ("A partir de 25,54m²"): edite o `<p class="plantas__metragem">` no HTML.
- **Lista "Metragens studios"**: cada `<li>` do `<ul class="plantas__metragens-lista">`. Adicionar ou tirar uma metragem = incluir/remover uma linha.
- **Descrição do studio**: edite o `<p class="plantas__descricao">`, mantendo os `<b>` nos termos-chave.

### 3.6 Galeria (imagem principal + miniaturas)
A seção Galeria (`<section id="galeria">` em `index.html`) tem a estrutura fixa (quadro da foto principal, setas, faixa de miniaturas). As fotos vêm de `config.GALERIA_FOTOS` em `js/config.js` e são montadas por `js/modulos/galeria-fotos.js`.

Cada item da lista:

```js
{ arquivo: "render-lobby.jpeg", legenda: "Lobby — perspectiva ilustrada" }
// posicao (opcional): recorte da foto, ex.: posicao: "top" ou "25% 50%"
```

A legenda não aparece sobre a foto: vira o texto alternativo da imagem principal, o rótulo da miniatura e a legenda do lightbox.

- **Reordenar**: mude a ordem das linhas. A primeira é a foto que aparece ao carregar.
- **Incluir**: copie o arquivo para `assets/img/`, rode `npm run imagens` (gera os WebP 640/1280/1920) e adicione uma linha.
- **Remover**: apague a linha.

A foto principal é recortada em 16:9 (4:3 no celular). Se algum recorte cortar o que importa, ajuste com `posicao`.

### 3.7 Equipe
Seção `#equipe` em `index.html` (fundo preto, texto fixo no HTML). Coluna da esquerda: créditos (rótulo pequeno + logo ou nome) — "Realização" com o logo FAJ Empreendimentos, "Linha" com o logo FAJ Invest, "Projeto arquitetônico, interiores e paisagismo" com o logo Lucas Fernandes Arquitetos (`assets/logos/lucas-fernandes-arquitetos-branco.png`). Coluna da direita: título, 2 parágrafos institucionais da FAJ Invest e botão "Conheça mais sobre a FAJ Invest".

- **Link do botão**: `URL_FAJ_INVEST` em `js/config.js` (abre em nova aba). Vazio → mantém o `href` do HTML.
- O título "Equipe" existe só para leitores de tela (`h2.visualmente-oculto`).
- Até 1023px vira 1 coluna (créditos → texto); no celular o botão ocupa a largura toda.

### 3.8 Rodapé
Estrutura e textos fixos em `index.html` (`<footer class="rodape">`); dados variáveis em `js/config.js`, aplicados por `js/modulos/rodape.js`:

| Campo em `config.js` | Onde aparece | Vazio |
|---|---|---|
| `WHATSAPP` (só dígitos, com DDI 55) | Coluna Contato, com ícone; link `wa.me` | linha some |
| `ENDERECO_PLANTAO` (lista, uma string por linha) | Coluna Contato | some |
| `URL_FAJ_INVEST` | Institucional → "FAJ Invest" (nova aba) | link some |
| `URL_POLITICA_PRIVACIDADE` | Institucional → "Política de privacidade" | link some |
| `URL_TERMOS_USO` | Institucional → "Termos de uso" | link some |
| `REGISTRO_INCORPORACAO` | Barra de direitos, depois do Creci | só "Creci 042841-J" (e `[FALTA: ...]` no `?dev=1`) |

- Links da coluna **Empreendimento** são as mesmas âncoras do menu; se uma seção sair da página, apague o `<li>` correspondente.
- O ano do © é automático.
- O logo gigante da FAJ Invest no fim usa `assets/logos/faj-invest-branco-rodape.png` (2880×640, gerado do original em alta de `_originais/logo/`). Para trocar, substitua o `src` em `.rodape__marca img` e ajuste `width`/`height` e a proporção em `.rodape__marca` (`css/secoes.css`).
- Botão "voltar ao topo": `js/modulos/voltar-topo.js`.

### 3.9 Cadastro (pré-venda) e página obrigado/
- Seção `#pre-venda` em `index.html` (âncora dos botões "Cadastre-se"): textos e campos fixos no HTML; envio em `js/modulos/formulario.js`.
- Envio: `FORM_ENDPOINT` em `js/config.js` (webhook do grupo, origem `site-soho-smart`). Formato completo em `INTEGRACAO.md`. Sucesso → `obrigado/`.
- Imagens da esquerda: 2 fotos da fachada (`assets/img/fachada-02-v2.jpg` e `fachada-01-v2.jpg`, dos renders novos "Fachada 02 v2" e "Fachada 01 v2") que se alternam com transição suave a cada 5s (`js/modulos/cadastro-fotos.js`; o intervalo é `INTERVALO`). Para trocar uma foto, mude o `src`/`srcset` do `<picture class="cadastro__foto">` em `index.html`; o enquadramento é o `object-position` em `css/secoes.css`.
- Página `obrigado/index.html`: textos fixos; pixels de conversão ("Lead") em `js/obrigado.js`, só com cookies aceitos e IDs `META_PIXEL_ID` / `TIKTOK_PIXEL_ID` preenchidos.

### 3.10 Configurações técnicas
`js/config.js` — ver detalhes em `INTEGRACAO.md`.

---

### 3.11 FAJ Invest & Housi (home) e página housi/
- **Seção na home** (`<section id="faj-invest-housi" class="housi-destaque">`, entre "Por que investir" e "Localização"): título, parágrafo e botão "Conheça a Housi" ficam no `index.html`. Imagens: `assets/img/housi-neon.jpg` (foto), `housi-pin.png` e `housi-colchete.png` (decorativos do layout). Posições no desktop em `css/secoes.css` (bloco `.housi-destaque`, medidas do print 1920×800 convertidas em `vw`).
- **Destino do botão**: `URL_PAGINA_HOUSI` em `js/config.js` (hoje `"housi/"`). Vazio = botão oculto no site publicado; URL externa abre em nova aba.
- **Banner da página housi/**: foto `assets/img/housi-banner.jpg` (WebP em `assets/img/webp/*/housi-banner.webp`), logo `assets/logos/housi-branco.png`, texto direto no HTML; estilos no bloco `.housi-banner` de `css/secoes.css`. Ícones dos blocos: `assets/icones/housi-tendencia.svg` e `housi-pessoas.svg`.
- **Página housi/** (`housi/index.html`): reproduz o layout `Site-Housi.png` — título, blocos "Para quem investe" e "Para quem mora" (textos direto no HTML), fotos `assets/img/housi-investe.jpg` e `housi-mora.jpg`, frase de fechamento e logos FAJ Invest | Housi. Estilos no bloco `.parceria` de `css/secoes.css`. Cabeçalho e rodapé são cópias dos da home — ao mudar o menu, mude nas duas páginas.

## 4. Scripts de imagem

### 4.1 WebP responsivo — `npm run imagens`
Gera 640/1280/1920 px em `assets/img/webp/<largura>/` a partir dos JPEGs em `assets/img/`. Já aplicado em todas as 11 imagens grandes do site via `<picture>` + `<source type="image/webp">` + fallback JPEG.

```bash
npm install          # só na 1ª vez, para instalar o sharp
npm run imagens
```

Rodar **sempre que trocar ou adicionar imagens** em `assets/img/`.

### 4.2 Importar renders novos do arquiteto — `node scripts/importar-renders-novos.mjs`
Comprime os JPG brutos de `assets/img/renders-novos/` (94 MB) para `assets/img/` (8 MB) com nomes padronizados. Max 2560 px, qualidade 82, mozjpeg progressivo. O mapeamento de nomes está no topo do script (`const MAPA = {...}`).

Fluxo completo após receber renders novos:
1. Colocar os brutos em `assets/img/renders-novos/`
2. Ajustar `MAPA` em `scripts/importar-renders-novos.mjs` se os nomes dos arquivos forem diferentes
3. `node scripts/importar-renders-novos.mjs`
4. `npm run imagens` (gera WebP responsivo)

---

## 5. Checklist antes de publicar

### 5.1 Modo de produção
- [ ] **`MODO_DESENVOLVIMENTO: false`** em `js/config.js` (esconde `[FALTA: ...]` e avisos marcados `data-dev-apenas`).

### 5.2 Dados técnicos (`js/config.js`)
- [ ] Preencher `FORM_ENDPOINT` (vazio = simula envio no console).
- [ ] Preencher `WHATSAPP` com DDI (vazio = sem botão flutuante).
- [ ] Preencher `GTM_ID` e `META_PIXEL_ID` (opcionais; só carregam após "Aceitar" nos cookies).
- [ ] Trocar `MAPA_EMBED_URL` pelo link de "Compartilhar → Incorporar" oficial do Google Maps (quando tiver o pino exato do terreno).
- [ ] Colocar `assets/img/mapa-localizacao.png` na pasta e rodar `npm run imagens`.

### 5.3 Conteúdo
- [x] ~~Trocar as imagens placeholder das plantas pelas definitivas.~~ `assets/img/planta-soho-smart.png` em uso desde 2026-12-09.
- [ ] **Obrigatório:** preencher `REGISTRO_INCORPORACAO` em `js/config.js` (Lei 4.591/64, art. 32).
- [ ] Preencher `URL_POLITICA_PRIVACIDADE` e `URL_TERMOS_USO` em `js/config.js` (vazios = links somem do rodapé).
- [ ] Confirmar `ENDERECO_PLANTAO` (hoje é o escritório da FAJ).
- [ ] Confirmar o **domínio final** e atualizar:
  - `<link rel="canonical">` e `<meta property="og:url">` em `index.html`
  - `robots.txt` (URL do sitemap)
  - `sitemap.xml` (URL de `<loc>`)

### 5.4 Performance / testes
- [x] WebP responsivo gerado (`npm run imagens`) — 60 arquivos em `assets/img/webp/`.
- [x] `<picture>` + `<source type="image/webp">` nas 11 imagens grandes.
- [x] Preload do hero com `imagesrcset`/`imagesizes="100vw"` apontando WebP.
- [ ] Testar no celular real (iPhone e Android).
- [ ] Rodar Lighthouse mobile — meta é >90 nas 4 categorias.
- [ ] Testar nas larguras: 360 / 390 / 768 / 1024 / 1280 / 1920.

### 5.5 Publicação (GitHub Pages)
O repositório está em `https://github.com/allisonmolinadev/soho-smart`. GitHub Pages serve o conteúdo da pasta `/docs` do branch `main`.

Primeira vez:
1. github.com/allisonmolinadev/soho-smart/settings/pages
2. **Source**: Deploy from a branch
3. **Branch**: `main` / **Folder**: `/docs`
4. Save. Minutos depois está no ar em `https://allisonmolinadev.github.io/soho-smart/`.

Depois, qualquer `git push` para `main` redeploya automático.

---

## 6. Links rápidos

- [CLAUDE.md](CLAUDE.md) · regras do projeto (cores, tipografia, o que não fazer)
- [PENDENCIAS.md](PENDENCIAS.md) · tudo o que ainda falta
- [INTEGRACAO.md](INTEGRACAO.md) · payload do formulário, analytics, WhatsApp
- [guia-de-estilo.html](guia-de-estilo.html) · design system em uso (abrir no browser)
