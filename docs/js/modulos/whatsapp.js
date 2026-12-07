/* =========================================================================
   whatsapp.js — botão flutuante do WhatsApp.
   Aparece apenas se config.WHATSAPP tiver um número; caso contrário,
   nada é inserido na página. Insere o botão no final do <body>.
   ========================================================================= */

import { config } from "../config.js";

export function iniciarWhatsApp() {
  const numero = (config.WHATSAPP || "").replace(/\D/g, "");
  if (!numero) return;

  const mensagem = encodeURIComponent(config.WHATSAPP_MENSAGEM || "");
  const url = `https://wa.me/${numero}${mensagem ? `?text=${mensagem}` : ""}`;

  const btn = document.createElement("a");
  btn.className = "whatsapp";
  btn.href = url;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.setAttribute("aria-label", "Falar no WhatsApp");
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.59 5.93L0 24l6.4-1.68a11.86 11.86 0 0 0 5.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.23-6.14-3.39-8.43ZM12.06 21.8h-.01a9.93 9.93 0 0 1-5.07-1.39l-.36-.22-3.8 1 1.01-3.7-.24-.38a9.94 9.94 0 0 1-1.52-5.26c0-5.49 4.47-9.95 9.98-9.95 2.66 0 5.17 1.04 7.05 2.92a9.9 9.9 0 0 1 2.92 7.03c0 5.49-4.47 9.95-9.96 9.95Zm5.46-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.14-.13.3-.34.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.12 4.52.72.31 1.28.5 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  `;
  document.body.appendChild(btn);
}
