/* =========================================================================
   formulario.js — formulário de cadastro (pré-venda).
   - Validação antes do envio, com mensagens abaixo de cada campo
     (ligadas por aria-describedby) e aria-invalid.
   - Máscara de telefone (00) 00000-0000.
   - Captura das UTMs da URL da página.
   - Campo isca (honeypot): se vier preenchido, não envia.
   - POST JSON para config.FORM_ENDPOINT, no mesmo formato do SoHo Business.
     Sucesso (2xx) → redireciona para obrigado/. Erro → mensagem + botão
     reativado. FORM_ENDPOINT vazio → simula o envio (console) e redireciona.
   ========================================================================= */

import { config } from "../config.js";

const ORIGEM = "site-soho-smart";
const PAGINA_OBRIGADO = "obrigado/";

const MENSAGENS = {
  nome:      "Informe seu nome.",
  sobrenome: "Informe seu sobrenome.",
  telefone:  "Informe um telefone com DDD.",
  email:     "Informe um e-mail válido.",
  aceite:    "Para enviar, autorize o contato.",
  envio:     "Não foi possível enviar agora. Tente novamente em instantes.",
};

const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_produto"];

export function iniciarFormulario() {
  const form = document.querySelector("[data-pre-venda]");
  if (!form) return;

  const botao = form.querySelector('button[type="submit"]');
  const textoBotao = botao.querySelector("[data-botao-texto]");
  const textoOriginal = textoBotao.textContent;

  form.querySelector('[name="telefone"]')?.addEventListener("input", mascararTelefone);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    limparErros(form);

    const fd = new FormData(form);
    if ((fd.get("website") || "").toString().trim()) return;   // bot

    const dados = montarPayload(fd);
    const erros = validar(dados);
    if (erros.length) {
      mostrarErros(form, erros);
      return;
    }

    botao.disabled = true;
    textoBotao.textContent = "Enviando…";

    try {
      await enviar(dados);
      window.location.href = PAGINA_OBRIGADO;
    } catch (err) {
      console.error("[SoHo Smart] erro no envio:", err);
      const falha = form.querySelector("[data-mensagem-erro]");
      falha.textContent = MENSAGENS.envio;
      falha.hidden = false;
      botao.disabled = false;
      textoBotao.textContent = textoOriginal;
    }
  });
}

/* ---------- Payload (formato do SoHo Business) ---------- */
function montarPayload(fd) {
  const params = new URLSearchParams(location.search);
  const texto = (nome) => (fd.get(nome) || "").toString().trim();

  const payload = {
    nome:       texto("nome"),
    sobrenome:  texto("sobrenome"),
    telefone:   texto("telefone"),
    email:      texto("email"),
    aceite:     fd.get("aceite") === "on",
    origem:     ORIGEM,
    url:        location.href,
    enviado_em: new Date().toISOString(),
  };
  UTMS.forEach((u) => { payload[u] = params.get(u) || ""; });
  return payload;
}

/* ---------- Validação ---------- */
function validar(d) {
  const erros = [];
  if (!d.nome) erros.push(["nome", MENSAGENS.nome]);
  if (!d.sobrenome) erros.push(["sobrenome", MENSAGENS.sobrenome]);
  if (!/^\d{10,11}$/.test(d.telefone.replace(/\D/g, ""))) erros.push(["telefone", MENSAGENS.telefone]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) erros.push(["email", MENSAGENS.email]);
  if (!d.aceite) erros.push(["aceite", MENSAGENS.aceite]);
  return erros;
}

/* ---------- Envio ---------- */
async function enviar(dados) {
  if (!config.FORM_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 900));
    console.info("[SoHo Smart · simulação de envio]", dados);
    return;
  }
  const resposta = await fetch(config.FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
}

/* ---------- Estados visuais ---------- */
function limparErros(form) {
  form.querySelectorAll("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
  form.querySelectorAll(".cadastro__erro").forEach((p) => { p.hidden = true; p.textContent = ""; });
  form.querySelector("[data-mensagem-erro]").hidden = true;
}

function mostrarErros(form, erros) {
  erros.forEach(([campo, msg]) => {
    form.querySelector(`[name="${campo}"]`)?.setAttribute("aria-invalid", "true");
    const p = form.querySelector(`[data-erro-${campo}]`);
    if (p) { p.textContent = msg; p.hidden = false; }
  });
  form.querySelector(`[name="${erros[0][0]}"]`)?.focus();
}

/* ---------- Máscara de telefone (BR) ---------- */
function mascararTelefone(e) {
  const d = e.target.value.replace(/\D/g, "").slice(0, 11);
  let v = d;
  if (d.length > 10)     v = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  else if (d.length > 6) v = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  else if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  else if (d.length > 0) v = `(${d}`;
  e.target.value = v;
}
