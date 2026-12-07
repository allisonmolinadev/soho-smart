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
│   ├── main.js                  ← entrada, importa tudo
│   ├── config.js                ← ÚNICA fonte de configuração técnica
│   └── modulos/
│       ├── cabecalho.js         ← header transparente/sólido + aria-current
│       ├── menu.js              ← menu mobile em tela cheia
│       ├── mapa.js              ← marcadores sobre a imagem do mapa
│       ├── plantas.js           ← ARIA tabs das plantas
│       ├── galeria.js           ← lightbox com grupos
│       ├── formulario.js        ← validação, máscara, UTMs, envio real/simulado
│       ├── cookies.js           ← banner + carregamento condicional de GTM/Pixel
│       └── whatsapp.js          ← botão flutuante
│
├── assets/
│   ├── fonts/                   ← Space Grotesk (.woff, 5 pesos)
│   ├── logos/                   ← SoHo Smart, FAJ Empreendimentos, FAJ Invest
│   ├── img/                     ← renders e placeholders
│   │   ├── render-*.jpeg
│   │   ├── mapa-placeholder.svg
│   │   ├── planta-placeholder.svg
│   │   └── webp/                ← gerada por `npm run imagens`
│   └── padrao-pontos.svg
│
└── scripts/
    └── gerar-imagens.mjs        ← WebP responsivo com sharp
```

Os PDFs e imagens originais ficam na raiz de `docs/` **intactos**. Os arquivos em `assets/` são cópias organizadas.

---

## 3. Onde editar

### 3.1 Textos da página
Todos os textos visíveis estão no `index.html`. Abra, procure a seção pelo nome, edite in-place. Comentários HTML separam cada seção com `<!-- ===== NOME ===== -->`.

### 3.2 Lista do Lazer e Facilities
`index.html` → procure por `<ul class="lazer__lista">`. Cada `<li class="lazer__item">` é um espaço.

### 3.3 Ficha técnica
`index.html` → procure por `<dl class="ficha">`.

Para **publicar uma linha pendente** (ex.: Área Construída Total):
1. Preencha `<dd class="ficha__valor">valor</dd>`.
2. Remova o atributo `data-pendente` do `<div class="ficha__linha">`.

### 3.4 Pontos do mapa
Nome e tempo: edite a lista `<ol class="pontos-lista">` no `index.html`.
Posição (coordenadas em %): `js/config.js` → `MAPA.PONTOS`.

### 3.5 Plantas
`index.html` → procure por `<div class="plantas__palco">`. Para cada aba:
- `data-src="caminho-da-imagem-definitiva.jpg"` (no botão "Ampliar planta")
- `src="caminho-da-imagem-definitiva.jpg"` (no `<img>`)
- `data-legenda="Planta 27,49 m² · Nome oficial"`

E atualize o rótulo da aba (`<span class="aba__label">`).

### 3.6 Configurações técnicas
`js/config.js` — ver detalhes em `INTEGRACAO.md`.

---

## 4. Script de imagens responsivas (opcional)

Gera versões WebP em 640/1280/1920 px a partir dos JPEGs/PNGs em `assets/img/`, salvando em `assets/img/webp/<largura>/`. Melhora bastante o Lighthouse mobile.

```bash
npm install          # só na 1ª vez, para instalar o sharp
npm run imagens
```

Depois, troque os `<img>` por `<picture>` no HTML (exemplo está no cabeçalho do script `scripts/gerar-imagens.mjs`).

O site **funciona normalmente sem rodar o script** — ele só otimiza.

---

## 5. Checklist antes de publicar

- [ ] Preencher `FORM_ENDPOINT` em `js/config.js` (ou deixar vazio para continuar simulando).
- [ ] Preencher `WHATSAPP` em `js/config.js` (vazio = sem botão).
- [ ] Preencher `GTM_ID` e `META_PIXEL_ID` (opcionais; só carregam após "Aceitar" nos cookies).
- [ ] Substituir `MAPA.IMG` e ajustar `MAPA.PONTOS` quando a imagem real do mapa chegar.
- [ ] Trocar as imagens placeholder das plantas pelas definitivas.
- [ ] Preencher o **número de registro de incorporação** no rodapé (`[FALTA: número do registro]`).
- [ ] Atualizar o `href` do link "Política de Privacidade" no rodapé.
- [ ] Confirmar o **domínio final** e atualizar:
  - `<link rel="canonical">` e `<meta property="og:url">` em `index.html`
  - `robots.txt` (URL do sitemap)
  - `sitemap.xml` (URL de `<loc>`)
- [ ] Rodar `npm run imagens` e trocar os `<img>` principais por `<picture>` com WebP.
- [ ] Testar no celular real (iPhone e Android).
- [ ] Rodar Lighthouse mobile — meta é >90 nas 4 categorias.

---

## 6. Links rápidos

- [CLAUDE.md](CLAUDE.md) · regras do projeto (cores, tipografia, o que não fazer)
- [PENDENCIAS.md](PENDENCIAS.md) · tudo o que ainda falta
- [INTEGRACAO.md](INTEGRACAO.md) · payload do formulário, analytics, WhatsApp
- [guia-de-estilo.html](guia-de-estilo.html) · design system em uso (abrir no browser)
