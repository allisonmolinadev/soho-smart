/* =========================================================================
   scripts/gerar-imagens.mjs
   Gera versões WebP responsivas (640, 1280, 1920 px de largura) a partir dos
   JPEGs/PNGs em assets/img/. Saída: assets/img/webp/<largura>/<nome>.webp.
   Não altera os originais.

   Uso:
     npm install          # 1ª vez, para instalar o sharp
     npm run imagens

   Depois, no HTML, troque o <img> por <picture> com <source> para o WebP:
     <picture>
       <source srcset="assets/img/webp/1920/render-entrada.webp 1920w,
                       assets/img/webp/1280/render-entrada.webp 1280w,
                       assets/img/webp/640/render-entrada.webp 640w"
               sizes="100vw"
               type="image/webp">
       <img src="assets/img/render-entrada.jpeg" alt="...">
     </picture>
   ========================================================================= */

import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, basename, extname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(__dirname, "..");
const ORIGEM = join(RAIZ, "assets", "img");
const DESTINO = join(ORIGEM, "webp");
const LARGURAS = [640, 1280, 1920];
const QUALIDADE = 82;

async function existe(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function main() {
  if (!(await existe(ORIGEM))) {
    console.error(`Pasta não encontrada: ${ORIGEM}`);
    process.exit(1);
  }

  const todos = await readdir(ORIGEM);
  const imagens = todos.filter((f) => /\.(jpe?g|png)$/i.test(f));

  if (!imagens.length) {
    console.log("Nenhum JPEG/PNG encontrado em assets/img/.");
    return;
  }

  for (const largura of LARGURAS) {
    await mkdir(join(DESTINO, String(largura)), { recursive: true });
  }

  let gerados = 0;
  for (const arquivo of imagens) {
    const origem = join(ORIGEM, arquivo);
    const nome = basename(arquivo, extname(arquivo));
    for (const largura of LARGURAS) {
      const saida = join(DESTINO, String(largura), `${nome}.webp`);
      await sharp(origem)
        .resize({ width: largura, withoutEnlargement: true })
        .webp({ quality: QUALIDADE })
        .toFile(saida);
      gerados++;
      console.log(`  ✓ ${nome}.webp (${largura}px)`);
    }
  }

  console.log(`\n${gerados} arquivos WebP gerados em assets/img/webp/.`);
}

main().catch((err) => {
  console.error("Falha ao gerar imagens:", err);
  process.exit(1);
});
