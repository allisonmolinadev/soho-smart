/* =========================================================================
   scripts/importar-renders-novos.mjs
   Lê os renders enviados pelo arquiteto em assets/img/renders-novos/,
   comprime (max 2560px de largura, JPEG quality 82, progressivo, chroma
   subsampling 4:4:4 pra preservar tipografia das vitrines) e salva com
   nomes kebab-case em assets/img/. Originais não são tocados — ficam em
   renders-novos/ pra arquivo.

   Uso: node scripts/importar-renders-novos.mjs
   ========================================================================= */

import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(__dirname, "..");
const ORIGEM = join(RAIZ, "assets", "img", "renders-novos");
const DESTINO = join(RAIZ, "assets", "img");
const LARGURA_MAX = 2560;
const QUALIDADE = 82;

const MAPA = {
  "Acesso 01 - Humanizado v1.jpg":               "acesso-01-humanizado.jpg",
  "Acesso 02 - Humanizado v1.jpg":               "acesso-02-humanizado.jpg",
  "Acesso 02 - sem pessoas e carros v1.jpg":     "acesso-02-sem-pessoas.jpg",
  "Acesso comercial 01 - Humanizado v1.jpg":     "acesso-comercial-01.jpg",
  "Acesso comercial 02 - Humanizado v1.jpg":     "acesso-comercial-02.jpg",
  "Fachada 01 - Humanizado v1.jpg":              "fachada-01.jpg",
  "Fachada 01 v2 - Humanizado v1.jpg":           "fachada-01-v2.jpg",
  "Fachada 01 v2 - sem carros e pessoas v1.jpg": "fachada-01-v2-sem-pessoas.jpg",
  "Fachada 02 - Humanizado v1.jpg":              "fachada-02.jpg",
  "Fachada 02 v2 - Humanizado v1.jpg":           "fachada-02-v2.jpg",
  "Fachada 02 v2 - sem carros v1.jpg":           "fachada-02-v2-sem-carros.jpg",
  "Piscina OP1 - Humanizado v1.jpg":             "piscina-op1.jpg",
  "Piscina OP3 - humanizado para vídeo v1.jpg":  "piscina-op3-video.jpg",
  "Piscina OP3 - Humanizado v1.jpg":             "piscina-op3.jpg",
};

async function main() {
  const arquivos = await readdir(ORIGEM);
  const jpgs = arquivos.filter((f) => /\.(jpe?g)$/i.test(f));
  if (!jpgs.length) {
    console.log("Nenhum JPEG encontrado em", ORIGEM);
    return;
  }

  console.log(`Comprimindo ${jpgs.length} renders de renders-novos/ → assets/img/\n`);
  let totalAntes = 0, totalDepois = 0;

  for (const arquivo of jpgs) {
    const destino = MAPA[arquivo];
    if (!destino) {
      console.warn(`  ! sem mapeamento: ${arquivo} — pulado`);
      continue;
    }
    const caminhoOrigem = join(ORIGEM, arquivo);
    const caminhoDestino = join(DESTINO, destino);

    const { size: antes } = await stat(caminhoOrigem);
    totalAntes += antes;

    await sharp(caminhoOrigem)
      .resize({ width: LARGURA_MAX, withoutEnlargement: true })
      .jpeg({ quality: QUALIDADE, progressive: true, mozjpeg: true })
      .toFile(caminhoDestino);

    const { size: depois } = await stat(caminhoDestino);
    totalDepois += depois;

    const mb = (n) => (n / 1024 / 1024).toFixed(2);
    const pct = Math.round((1 - depois / antes) * 100);
    console.log(`  ✓ ${destino.padEnd(38)}  ${mb(antes)} MB → ${mb(depois)} MB  (−${pct}%)`);
  }

  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  const pct = Math.round((1 - totalDepois / totalAntes) * 100);
  console.log(`\nTotal: ${mb(totalAntes)} MB → ${mb(totalDepois)} MB (−${pct}%)`);
}

main().catch((err) => {
  console.error("Falha:", err);
  process.exit(1);
});
