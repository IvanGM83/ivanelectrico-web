// Genera variantes AVIF y WebP (640 y 1280 px) de las portadas antes de compilar.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const raiz = 'public/img';
const anchos = [480, 800, 1280];
let hechas = 0;
function recorrer(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) recorrer(p);
    else if (/\.jpe?g$/i.test(f.name)) trabajos.push(p);
  }
}
const trabajos = [];
recorrer(raiz);
for (const p of trabajos) {
  const base = p.replace(/\.jpe?g$/i, '');
  const orig = fs.statSync(p).mtimeMs;
  for (const w of anchos) {
    for (const [ext, opts] of [['avif', { quality: 50, effort: 4 }], ['webp', { quality: 72 }]]) {
      const out = `${base}-${w}.${ext}`;
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= orig) continue;
      await sharp(p).resize({ width: w, withoutEnlargement: true })[ext](opts).toFile(out);
      hechas++;
    }
  }
}
console.log(`Imágenes: ${trabajos.length} originales, ${hechas} variantes nuevas.`);
