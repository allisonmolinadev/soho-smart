# INTEGRACAO.md — SoHo Smart

Documento para quem vai ligar o backend ao formulário de pré-venda e às ferramentas de analytics.

---

## 1. Formulário de pré-venda

### 1.1 Endpoint

O site envia um `POST` com `Content-Type: application/json` para a URL configurada em `js/config.js`:

```js
export const config = {
  FORM_ENDPOINT: "https://seu-backend.com/leads",
  ...
};
```

Enquanto `FORM_ENDPOINT` estiver string vazia, o site **simula** o envio:
- Aguarda ~900 ms.
- Registra os dados no console do navegador (`console.info("[SoHo Smart · simulação de envio]", …)`).
- Mostra a mensagem de sucesso.

Isso permite testar o fluxo sem backend.

### 1.2 Payload

```json
{
  "nome": "Maria da Silva",
  "whatsapp": "11987654321",
  "email": "maria@exemplo.com.br",

  "consentimento": true,
  "consentimento_em": "2026-11-25T18:30:45.123Z",

  "utm_source": "google",
  "utm_medium": "cpc",
  "utm_campaign": "soho-smart-nov",
  "utm_content": "",
  "utm_term": "",
  "fbclid": "",
  "gclid": "Cj0KCQiA...",

  "pagina": "https://sohosmart.com.br/?utm_source=google&utm_campaign=soho-smart-nov",
  "referrer": "https://www.google.com/"
}
```

### 1.3 Campos — significado e formato

| Campo | Tipo | Observação |
|---|---|---|
| `nome` | string | Já vem com `trim()` aplicado. |
| `whatsapp` | string | **Apenas dígitos**, 10 ou 11 caracteres (DDD + número). Máscara `(XX) 9XXXX-XXXX` é só para exibição. |
| `email` | string | Validado por regex pragmática no cliente. Reconfirme no backend. |
| `consentimento` | boolean | Sempre `true` quando o envio ocorre (campo obrigatório no formulário). |
| `consentimento_em` | string ISO 8601 UTC | Timestamp do momento do envio. Guarde no banco para prova de consentimento (LGPD). |
| `utm_source` … `utm_term` | string | Capturados da `querystring` da página. Vazios se não vieram. |
| `fbclid` | string | Click ID do Facebook Ads. |
| `gclid` | string | Click ID do Google Ads. |
| `pagina` | string | `location.href` na hora do envio. |
| `referrer` | string | `document.referrer` (origem anterior). |

### 1.4 Honeypot

O formulário tem um campo isca escondido chamado **`website`**. Humanos não veem (fica a −9999 px e tem `tabindex="-1"` + `autocomplete="off"`). Bots que preenchem automaticamente caem na armadilha — o site **cancela silenciosamente** o envio e nada vai para o backend.

Mesmo assim, recomenda-se **rate-limit no backend** por IP.

### 1.5 Respostas esperadas do backend

- `2xx` → site mostra a mensagem de sucesso:
  > Cadastro recebido! Em breve, um consultor da FAJ Invest fala com você.
- `4xx` / `5xx` ou erro de rede → site mostra:
  > Não foi possível enviar agora. Tente de novo em instantes.

O botão volta a ficar habilitado em caso de erro, para o usuário tentar novamente.

### 1.6 O que o backend deveria fazer ao receber

Sugestão mínima (nada disso está implementado):

1. **Validar** formato dos campos (nome não vazio, telefone com 10–11 dígitos, e-mail válido).
2. **Persistir** em banco, enriquecendo com:
   - IP do visitante
   - User-Agent
   - Timestamp do servidor
3. **Notificar** o comercial da FAJ Invest (e-mail, Slack, WhatsApp Business, etc.).
4. **Integrar** com CRM (RD Station, HubSpot, Pipedrive…) via API.
5. **Responder** `200 OK` com `{"ok": true}` ou `4xx` com `{"erro": "mensagem"}`.

---

## 2. Analytics (GTM + Meta Pixel)

### 2.1 Configuração

```js
GTM_ID: "GTM-XXXXXXX",
META_PIXEL_ID: "1234567890",
```

Ambos são opcionais. Se qualquer um estiver vazio, aquela ferramenta não carrega.

### 2.2 Consentimento (LGPD)

As ferramentas **só carregam depois que o usuário clicar em "Aceitar"** no aviso de cookies. Se o usuário "Recusar" ou fechar a aba sem decidir, nenhum script de analytics é inserido.

A decisão é guardada em `localStorage` sob a chave `soho:cookies` (`"aceitar"` ou `"recusar"`). Para resetar e ver o banner de novo, limpe essa chave no DevTools.

### 2.3 Eventos disparados

Quando o formulário é enviado com sucesso, o site dispara um evento customizado no DOM:

```js
document.dispatchEvent(new CustomEvent("soho:cadastro-sucesso", {
  detail: { nome, email }
}));
```

O módulo de cookies escuta esse evento e, se as ferramentas estiverem carregadas, propaga:

- **GTM** → `dataLayer.push({ event: "cadastro_sucesso" })`
- **Meta Pixel** → `fbq("track", "Lead")`

Crie as tags/triggers no GTM a partir do evento `cadastro_sucesso` (conversão de cadastro).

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
| Endpoint do formulário | `FORM_ENDPOINT` em `js/config.js` | Simula envio |
| Número WhatsApp | `WHATSAPP` em `js/config.js` | Botão escondido |
| GTM ID | `GTM_ID` em `js/config.js` | Não carrega |
| Meta Pixel ID | `META_PIXEL_ID` em `js/config.js` | Não carrega |
| Imagem do mapa | `MAPA.IMG` em `js/config.js` | Usa placeholder SVG |
| Número de registro de incorporação | `index.html` → rodapé | Aparece `[FALTA: número do registro]` |
| URL da Política de Privacidade | `index.html` → rodapé (`href="#"`) | Link aponta para `#` |
