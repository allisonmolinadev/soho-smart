/* =========================================================================
   formulario.js — formulário de pré-venda.
   - Validação client-side com mensagens inline (sem depender só de cor).
   - Máscara de WhatsApp em tempo real.
   - Captura de UTMs, referrer e página.
   - Honeypot (campo isca) silencioso contra bots.
   - Envio real (fetch POST JSON) ou simulado (quando FORM_ENDPOINT vazio).
   - Despacha "soho:cadastro-sucesso" para analytics ouvir (quando autorizado).
   ========================================================================= */

import { config } from "../config.js";

const MENSAGENS = {
  erroEnvio: "Não foi possível enviar agora. Tente de novo em instantes.",
  nome:          "Informe seu nome.",
  whatsapp:      "Informe um WhatsApp com DDD.",
  email:         "Informe um e-mail válido.",
  consentimento: "Para enviar, autorize o contato.",
};

export function iniciarFormulario() {
  const form = document.querySelector("[data-pre-venda]");
  if (!form) return;

  const botao = form.querySelector('button[type="submit"]');
  const textoOriginal = botao.textContent;

  const whats = form.querySelector('[name="whatsapp"]');
  whats?.addEventListener("input", mascararTelefone);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    limparErros(form);

    const dados = coletar(form);

    // Honeypot: se foi preenchido, é bot → ignora silenciosamente
    if (dados._website) return;

    const erros = validar(dados);
    if (erros.length) {
      mostrarErros(form, erros);
      return;
    }

    // Prepara payload final (sem o campo honeypot)
    const { _website, ...payload } = dados;

    botao.disabled = true;
    botao.textContent = "Enviando...";

    try {
      await enviar(payload);
      mostrarSucesso(form);
      document.dispatchEvent(new CustomEvent("soho:cadastro-sucesso", {
        detail: { nome: payload.nome, email: payload.email },
      }));
    } catch (err) {
      console.error("[SoHo Smart] erro no envio:", err);
      mostrarErro(form);
      botao.disabled = false;
      botao.textContent = textoOriginal;
    }
  });
}

/* ---------- Coleta ---------- */
function coletar(form) {
  const fd = new FormData(form);
  const utm = Object.fromEntries(new URLSearchParams(location.search));

  return {
    nome:     (fd.get("nome") || "").toString().trim(),
    whatsapp: (fd.get("whatsapp") || "").toString().replace(/\D/g, ""),
    email:    (fd.get("email") || "").toString().trim(),
    consentimento:    fd.get("consentimento") === "on",
    consentimento_em: new Date().toISOString(),

    _website: (fd.get("website") || "").toString(),

    utm_source:   utm.utm_source   || "",
    utm_medium:   utm.utm_medium   || "",
    utm_campaign: utm.utm_campaign || "",
    utm_content:  utm.utm_content  || "",
    utm_term:     utm.utm_term     || "",
    fbclid:       utm.fbclid       || "",
    gclid:        utm.gclid        || "",

    pagina:   location.href,
    referrer: document.referrer,
  };
}

/* ---------- Validação ---------- */
function validar(d) {
  const erros = [];
  if (!d.nome) erros.push({ campo: "nome", msg: MENSAGENS.nome });
  if (!/^\d{10,11}$/.test(d.whatsapp))
    erros.push({ campo: "whatsapp", msg: MENSAGENS.whatsapp });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
    erros.push({ campo: "email", msg: MENSAGENS.email });
  if (!d.consentimento)
    erros.push({ campo: "consentimento", msg: MENSAGENS.consentimento });
  return erros;
}

/* ---------- Envio ---------- */
async function enviar(dados) {
  if (!config.FORM_ENDPOINT) {
    // Modo simulação — útil enquanto não há backend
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
  form.querySelectorAll(".campo--erro").forEach((c) => c.classList.remove("campo--erro"));
  form.querySelectorAll(".campo__erro").forEach((p) => {
    p.hidden = true;
    p.textContent = "";
  });
  form.querySelectorAll("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
  const msgErro = form.querySelector("[data-mensagem-erro]");
  if (msgErro) msgErro.hidden = true;
}

function mostrarErros(form, erros) {
  erros.forEach(({ campo, msg }) => {
    const entrada = form.querySelector(`[name="${campo}"]`);
    const container =
      entrada?.closest(".campo") ||
      entrada?.closest(".campo__consentimento") ||
      entrada?.parentElement;
    const errMsg = form.querySelector(`[data-erro-${campo}]`);
    if (container) container.classList.add("campo--erro");
    if (entrada) entrada.setAttribute("aria-invalid", "true");
    if (errMsg) {
      errMsg.textContent = msg;
      errMsg.hidden = false;
    }
  });
  const primeiro = form.querySelector(`[name="${erros[0].campo}"]`);
  primeiro?.focus();
}

function mostrarErro(form) {
  const msg = form.querySelector("[data-mensagem-erro]");
  if (msg) {
    msg.textContent = MENSAGENS.erroEnvio;
    msg.hidden = false;
  }
}

function mostrarSucesso(form) {
  form.innerHTML = `
    <div class="pre-venda__sucesso" role="status" tabindex="-1">
      <p class="pre-venda__sucesso-titulo">Cadastro recebido!</p>
      <p>Em breve, um consultor da FAJ Invest fala com você.</p>
    </div>
  `;
  form.querySelector(".pre-venda__sucesso").focus();
}

/* ---------- Máscara de WhatsApp (BR) ---------- */
function mascararTelefone(e) {
  let v = e.target.value.replace(/\D/g, "").slice(0, 11);
  if (v.length > 10) {
    v = v.replace(/(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
  } else if (v.length > 6) {
    v = v.replace(/(\d{2})(\d{4,5})(\d{0,4}).*/, "($1) $2-$3");
  } else if (v.length > 2) {
    v = v.replace(/(\d{2})(\d{0,5}).*/, "($1) $2");
  } else if (v.length > 0) {
    v = v.replace(/(\d{0,2}).*/, "($1");
  }
  e.target.value = v.trim();
}
