# ivanelectrico.com

Web de Iván Eléctrico (Astro, estática, publicada en Cloudflare Pages).

- Publicaciones: `src/content/publicaciones/*.md` (una por vídeo/post de RRSS).
- Noticias: `src/content/noticias/*.md` (siempre con `fuentes`).
- Vídeos: se leen del feed de YouTube en cada build (+ respaldo en `src/data/videos.json`).

Build: `npm run build` → `dist/`.
