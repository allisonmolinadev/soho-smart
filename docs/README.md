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
│       ├── plantas.js           ← ARIA tabs das plantas
│       ├── galeria.js           ← lightbox com grupos + iniciarFaixaHorizontal
│       ├── formulario.js        ← validação, máscara, UTMs, envio real/simulado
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
│   │   ├── planta-placeholder.svg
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

### 3.1.1 Hero
A hero segue a composição de `layout/Hero-Site-SoHo-Smart.png`. Os elementos são, de cima para baixo no bloco central: logos FAJ Empreendimentos + FAJ Invest, logo SoHo Smart, linha fina branca, "Studios Residenciais" com um círculo vazado à esquerda. Para trocar a foto da torre, substitua `assets/img/fachada-01-v2-sem-pessoas.jpg` e rode `npm run imagens`. Para trocar algum logo, os arquivos ficam em `assets/logos/`.

O H1 é só para SEO (texto "SoHo Smart — Studios Residenciais em Catanduva-SP", visualmente oculto); o logo é imagem com `alt="SoHo Smart"`. Para mudar o texto do H1, edite `<h1 class="visualmente-oculto" id="hero-titulo">` no `index.html`.

### 3.2 Lista do Lazer e Facilities
`index.html` → procure por `<ul class="lazer__lista">`. Cada `<li class="lazer__item">` é um espaço.

### 3.3 Ficha técnica
`index.html` → procure por `<dl class="ficha">`.

Para **publicar uma linha pendente** (ex.: Área Construída Total):
1. Preencha `<dd class="ficha__valor">valor</dd>`.
2. Remova o atributo `data-pendente` do `<div class="ficha__linha">`.

### 3.4 Mapa (seção Localização)
A seção tem três peças editáveis:

- **PNG do mapa**: salve a imagem em `docs/assets/img/mapa-localizacao.png` e rode `npm run imagens` para gerar as versões WebP responsivas. O arquivo é referenciado em `index.html` no `<figure data-mapa-imagem>`. Se o arquivo faltar, em produção o bloco do mapa fica oculto; em `?dev=1` aparece um placeholder cinza avisando.
- **Mapa do Google (iframe)**: a URL fica em `js/config.js` → `MAPA_EMBED_URL`. Para o link oficial, abra o endereço no Google Maps, clique em **Compartilhar → Incorporar um mapa** e copie a URL do `src` do iframe.
- **Botão "Ver no Google Maps"**: o `href` fica direto no `index.html` (um `<a>` dentro de `<section id="localizacao">`). Atualize se o endereço mudar.

### 3.5 Plantas
`index.html` → procure por `<div class="plantas__palco">`. Para cada aba:
- `data-src="caminho-da-imagem-definitiva.jpg"` (no botão "Ampliar planta")
- `src="caminho-da-imagem-definitiva.jpg"` (no `<img>`)
- `data-legenda="Planta 27,49 m² · Nome oficial"`

E atualize o rótulo da aba (`<span class="aba__label">`).

### 3.6 Configurações técnicas
`js/config.js` — ver detalhes em `INTEGRACAO.md`.

---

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
- [ ] Trocar as imagens placeholder das plantas pelas definitivas.
- [ ] Preencher o **número de registro de incorporação** no rodapé (`[FALTA: número do registro]`).
- [ ] Atualizar o `href` do link "Política de Privacidade" no rodapé.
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
