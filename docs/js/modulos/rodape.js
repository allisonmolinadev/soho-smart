/* =========================================================================
   rodape.js — preenche os dados dinâmicos do rodapé a partir de config.js:
   • links institucionais (URL_FAJ_INVEST, URL_POLITICA_PRIVACIDADE,
     URL_TERMOS_USO) — URL vazia = item não aparece;
   • WhatsApp (WHATSAPP) — vazio = linha não aparece;
   • endereço (ENDERECO_PLANTAO, lista de linhas) — vazio = não aparece;
   • ano do copyright (automático);
   • registro de incorporação (REGISTRO_INCORPORACAO) — vazio = só o Creci
     no site publicado e o aviso [FALTA: ...] no modo dev.
   ========================================================================= */

export function iniciarRodape(config) {
  const rodape = document.querySelector("[data-rodape]");
  if (!rodape) return;

  // Links institucionais
  rodape.querySelectorAll("[data-rodape-url]").forEach((item) => {
    const url = (config[item.dataset.rodapeUrl] || "").trim();
    if (!url) return;
    item.querySelector("a").href = url;
    item.hidden = false;
  });

  // WhatsApp
  const numero = (config.WHATSAPP || "").replace(/\D/g, "");
  const itemZap = rodape.querySelector("[data-rodape-whatsapp]");
  if (numero && itemZap) {
    itemZap.querySelector("a").href = `https://wa.me/${numero}`;
    itemZap.querySelector("[data-rodape-whatsapp-numero]").textContent = formatarTelefone(numero);
    itemZap.hidden = false;
  }

  // Endereço (aceita lista de linhas ou texto único)
  const linhas = [].concat(config.ENDERECO_PLANTAO || []).map((l) => String(l).trim()).filter(Boolean);
  const itemEnd = rodape.querySelector("[data-rodape-endereco]");
  if (linhas.length && itemEnd) {
    const endereco = itemEnd.querySelector("address");
    linhas.forEach((linha, i) => {
      if (i) endereco.append(document.createElement("br"));
      endereco.append(linha);
    });
    itemEnd.hidden = false;
  }

  // Ano
  const ano = rodape.querySelector("[data-rodape-ano]");
  if (ano) ano.textContent = new Date().getFullYear();

  // Registro de incorporação
  const registro = (config.REGISTRO_INCORPORACAO || "").trim();
  if (registro) {
    rodape.querySelector("[data-rodape-registro]").textContent = ` · Registro de incorporação: ${registro}`;
    rodape.querySelector("[data-rodape-registro-falta]")?.remove();
  }
}

// "5517999998888" → "(17) 99999-8888"; números fora do padrão BR saem como vieram.
function formatarTelefone(digitos) {
  const local = digitos.startsWith("55") && digitos.length >= 12 ? digitos.slice(2) : null;
  if (!local) return `+${digitos}`;
  const ddd = local.slice(0, 2);
  const resto = local.slice(2);
  const corte = resto.length - 4;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}
