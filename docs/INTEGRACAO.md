# INTEGRACAO.md — SoHo Smart

Documento para quem vai ligar o backend ao formulário de cadastro e às ferramentas de analytics.

---

## 1. Formulário de cadastro (pré-venda)

### 1.1 Endpoint

O site envia um `POST` com `Content-Type: application/json` para `FORM_ENDPOINT` em `js/config.js`. Hoje aponta para o **mesmo webhook do SoHo Business**, diferenciado pelo campo `origem`:

```js
FORM_ENDPOINT: "https://autowebhook.grupofaj.app/webhook/forms-sites",
```

- Resposta **2xx** → o site redireciona para `obrigado/`.
- **4xx / 5xx / erro de rede** → mostra "Não foi possível enviar agora. Tente novamente em instantes." e reativa o botão.
- `FORM_ENDPOINT` vazio → **simula** o envio (~900 ms, dados no console como `[SoHo Smart · simulação de envio]`) e redireciona para `obrigado/`.

> O webhook precisa aceitar requisições do navegador vindas do domínio do site (CORS: responder ao `OPTIONS` e devolver `Access-Control-Allow-Origin`).

### 1.2 Payload (mesmo formato do SoHo Business)

```json
{
  "nome": "Maria",
  "sobrenome": "da Silva",
  "telefone": "(17) 99999-8888",
  "email": "maria@exemplo.com.br",
  "aceite": true,
  "origem": "site-soho-smart",
  "url": "https://www.sohosmart.com.br/?utm_source=meta&utm_campaign=lancamento",
  "enviado_em": "2026-12-09T18:30:45.123Z",
  "utm_source": "meta",
  "utm_medium": "",
  "utm_campaign": "lancamento",
  "utm_content": "",
  "utm_term": "",
  "utm_produto": ""
}
```

### 1.3 Campos

| Campo | Tipo | Observação |
|---|---|---|
| `nome`, `sobrenome` | string | Com `trim()`. Obrigatórios. |
| `telefone` | string | Como digitado, com a máscara `(00) 00000-0000`. Validado no cliente: 10 ou 11 dígitos (DDD + número). |
| `email` | string | Validado por regex pragmática no cliente. Reconfirme no backend. |
| `aceite` | boolean | Sempre `true` quando o envio ocorre (caixa obrigatória). Guarde junto com `enviado_em` como prova de consentimento (LGPD). |
| `origem` | string | Fixo `"site-soho-smart"` (constante `ORIGEM` em `js/modulos/formulario.js`). É o que separa os leads do SoHo Smart no webhook. |
| `url` | string | `location.href` na hora do envio. |
| `enviado_em` | string ISO 8601 UTC | Momento do envio. |
| `utm_source` … `utm_produto` | string | Lidos da URL da página. Ausentes vão como `""`. |

### 1.4 Campo isca (honeypot)

Campo escondido **`website`** (fora da tela, `tabindex="-1"`, `autocomplete="off"`). Se vier preenchido, o site **não envia** nada. Recomenda-se também rate-limit no webhook.

### 1.5 Mensagens de validação (abaixo de cada campo)

"Informe seu nome." · "Informe seu sobrenome." · "Informe um telefone com DDD." · "Informe um e-mail válido." · "Para enviar, autorize o contato."

---

## 2. Analytics (GTM + Meta Pixel + TikTok Pixel)

### 2.1 Configuração

```js
GTM_ID: "GTM-XXXXXXX",
META_PIXEL_ID: "1234567890",
TIKTOK_PIXEL_ID: "XXXXXXXXXXXX",   // usado só na página obrigado/
```

Ambos são opcionais. Se qualquer um estiver vazio, aquela ferramenta não carrega.

### 2.2 Consentimento (LGPD)

As ferramentas **só carregam depois que o usuário clicar em "Aceitar"** no aviso de cookies. Se o usuário "Recusar" ou fechar a aba sem decidir, nenhum script de analytics é inserido.

A decisão é guardada em `localStorage` sob a chave `soho:cookies` (`"aceitar"` ou `"recusar"`). Para resetar e ver o banner de novo, limpe essa chave no DevTools.

### 2.3 Conversão (evento Lead)

Após um envio com sucesso o visitante vai para `obrigado/`. Lá, `js/obrigado.js` lê a decisão de cookies (`soho:cookies` no `localStorage`) e, **só se for "aceitar"**, carrega os pixels e dispara:

- **Meta Pixel** → `fbq("track", "Lead")` (se `META_PIXEL_ID` preenchido)
- **TikTok Pixel** → `ttq.track("Lead")` (se `TIKTOK_PIXEL_ID` preenchido)

ID vazio = pixel não carrega. No GTM, a conversão pode ser configurada como visualização da página `/obrigado/`.

---

## 3. WhatsApp flutuante

Ligue o botão preenchendo:

```js
WHATSAPP: "5517999999999", // DDI + DDD + número, só dígitos
WHATSAPP_MENSAGEM: "Olá! Quero saber mais sobre o SoHo Smart.",
```

Com `WHATSAPP` vazio, o botão **não aparece** (é injetado por JS condicionalmente).

O clique abre `https://wa.me/<numero>?text=<mensagem>` em nova aba.

---

## 4. Mapa

Quando a imagem definitiva da região chegar:

```js
MAPA: {
  IMG: "assets/img/mapa-regiao.jpg",
  EMPREENDIMENTO: { x: 52, y: 52 },      // ajuste em %
  PONTOS: [
    { nome: "FAMECA", tempo: "1 min", x: 48, y: 44 },
    ...
  ],
}
```

As coordenadas são porcentagens sobre a imagem (0–100). Teste no browser e ajuste.

---

## 5. Resumo — o que precisa ser preenchido antes do ar

| Item | Onde | Enquanto estiver vazio |
|---|---|---|
| Endpoint do formulário | `FORM_ENDPOINT` em `js/config.js` (preenchido: webhook forms-sites) | Simula envio e vai para `obrigado/` |
| Número WhatsApp | `WHATSAPP` em `js/config.js` | Botão escondido |
| GTM ID | `GTM_ID` em `js/config.js` | Não carrega |
| Meta Pixel ID | `META_PIXEL_ID` em `js/config.js` | Não carrega |
| TikTok Pixel ID | `TIKTOK_PIXEL_ID` em `js/config.js` | Não carrega (só em `obrigado/`) |
| Imagem do mapa | `MAPA.IMG` em `js/config.js` | Usa placeholder SVG |
| Número de registro de incorporação | `REGISTRO_INCORPORACAO` em `js/config.js` | Só "Creci" no rodapé (`[FALTA: ...]` no `?dev=1`) |
| Política de privacidade / Termos de uso | `URL_POLITICA_PRIVACIDADE` / `URL_TERMOS_USO` (preenchidos) | Link some do rodapé |
