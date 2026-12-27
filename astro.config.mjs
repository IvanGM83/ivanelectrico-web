import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import rehypeTablas from './src/lib/rehype-tablas.mjs';

// Fecha real de cada pieza para <lastmod> del sitemap.
const fechas = {};
for (const col of ['publicaciones', 'noticias', 'guias']) {
  const dir = `./src/content/${col}`;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('---')[1] ?? '';
    const v = (k) => fm.match(new RegExp(`^${k}:\\s*(\\S+)`, 'm'))?.[1];
    fechas[`/${col}/${f.replace(/\.md$/, '')}/`] = v('actualizado') ?? v('fecha');
  }
}
const ultima = Object.values(fechas).sort().at(-1);

export default defineConfig({
  site: 'https://ivanelectrico.com',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  markdown: { rehypePlugins: [rehypeTablas] },
  integrations: [sitemap({
    filter: (p) => !p.includes('/404') && !p.includes('/newsletter/confirmado'),
    serialize(item) {
      const ruta = new URL(item.url).pathname;
      const f = fechas[ruta] ?? (['/', '/noticias/', '/publicaciones/', '/videos/', '/guias/', '/guias/superchargers-espana/'].includes(ruta) ? ultima : undefined);
      if (f) item.lastmod = new Date(f).toISOString();
      return item;
    },
  })],
});
