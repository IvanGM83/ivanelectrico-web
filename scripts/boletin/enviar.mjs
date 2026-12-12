// Resumen semanal por correo con Brevo. Lo ejecuta .github/workflows/boletin.yml.
// Prueba de 6 semanas: semanas pares (desde INICIO) se envía el domingo; impares, el jueves.
// Variables: BREVO_API_KEY (secreto), DRY_RUN=1 para generar sin enviar, FORZAR=1 para ignorar el día.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://ivanelectrico.com';
const LISTA = 3;
const REMITENTE = { name: 'Iván Eléctrico', email: 'boletin@ivanelectrico.com' };
const RESPONDER = 'garciamayo.83@gmail.com';
const INICIO = new Date('2026-12-07T00:00:00Z'); // lunes de la semana 0
const FIN_PRUEBA = new Date('2027-01-18T00:00:00Z');
const DIA_FIJO = process.env.DIA_FIJO; // 'domingo' | 'jueves' tras la prueba
const KEY = process.env.BREVO_API_KEY;
const DRY = process.env.DRY_RUN === '1';

const ahora = new Date();
const madrid = new Date(ahora.toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
const dow = madrid.getDay(); // 0 domingo, 4 jueves
const semana = Math.floor((ahora - INICIO) / (7 * 864e5));
let toca;
if (ahora < FIN_PRUEBA) toca = semana % 2 === 0 ? 0 : 4;
else toca = DIA_FIJO === 'jueves' ? 4 : 0;
const nombreDia = toca === 0 ? 'domingo' : 'jueves';
// GitHub a veces retrasa los cron muchas horas: se acepta también el día siguiente.
const forzar = process.env.FORZAR === '1';
if (!forzar && dow !== toca && dow !== (toca + 1) % 7) { console.log(`Hoy no toca (toca ${nombreDia}).`); process.exit(0); }

async function brevo(ruta, opts = {}) {
  const r = await fetch(`https://api.brevo.com/v3${ruta}`, { ...opts, headers: { 'api-key': KEY, 'content-type': 'application/json', accept: 'application/json', ...(opts.headers || {}) } });
  const t = await r.text();
  if (!r.ok) throw new Error(`${ruta} ${r.status} ${t}`);
  return t ? JSON.parse(t) : {};
}

// Desde cuándo: último resumen enviado, o 7 días atrás.
let desde = new Date(ahora - 7 * 864e5);
if (KEY) {
  try {
    const c = await brevo('/emailCampaigns?status=sent&limit=20&sort=desc');
    const ult = c.campaigns?.find((x) => x.name?.startsWith('Resumen'))?.sentDate;
    if (ult) desde = new Date(ult);
    if (ult && !forzar && process.env.PRUEBA !== '1' && ahora - new Date(ult) < 2.5 * 864e5) { console.log('Ya se envió un resumen hace menos de 3 días.'); process.exit(0); }
  } catch (e) { console.warn('No se pudo leer la última campaña:', e.message); }
}

function frontmatter(f) {
  const s = fs.readFileSync(f, 'utf8');
  const m = s.match(/^---\n([\s\S]*?)\n---/);
  const d = {};
  if (!m) return d;
  for (const l of m[1].split('\n')) {
    const k = l.match(/^(\w+):\s*(.*)$/);
    if (k) d[k[1]] = k[2].replace(/^"(.*)"$/, '$1');
  }
  return d;
}
function leer(col) {
  const dir = path.join('src/content', col);
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ slug: f.replace(/\.md$/, ''), ...frontmatter(path.join(dir, f)) }));
}
const enRango = (d) => d && new Date(d) > desde && new Date(d) <= ahora;

const noticias = leer('noticias').filter((n) => enRango(n.fecha)).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
const pubs = leer('publicaciones').filter((p) => enRango(p.fecha)).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
const TESLA = 'actualizaciones-tesla';
const guias = leer('guias').filter((g) => g.slug !== TESLA && enRango(g.actualizado) && g.actualizado !== g.publicado);
// Cambios de la guía de actualizaciones de Tesla dentro del periodo: sección propia del resumen.
const tesla = [...fs.readFileSync(`src/content/guias/${TESLA}.md`, 'utf8').matchAll(/-\s*\{\s*fecha:\s*([\d-]+),\s*texto:\s*"([^"]+)"\s*\}/g)]
  .map((m) => ({ fecha: m[1], texto: m[2] })).filter((c) => enRango(c.fecha + 'T12:00:00Z'));

let videos = [];
try {
  const xml = await (await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=UC-09YB1AzkUn4bueV3ITHaQ')).text();
  for (const m of xml.matchAll(/<entry>[\s\S]*?<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<published>(.*?)<\/published>/g)) {
    if (enRango(m[3]) && !/#shorts/i.test(m[2])) videos.push({ id: m[1], titulo: m[2].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") });
  }
} catch {}

const yaEnWeb = new Set([...pubs.map((p) => p.youtube), ...noticias.map((n) => n.video)].filter(Boolean));
videos = videos.filter((v) => !yaEnWeb.has(v.id));
if (!noticias.length && !pubs.length && !videos.length) { console.log('Sin novedades desde', desde.toISOString()); process.exit(0); }

const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const utm = (u) => `${u}${u.includes('?') ? '&' : '?'}utm_source=boletin&utm_medium=email&utm_campaign=resumen-${nombreDia}`;
const C = { noche: '#0E1F23', plata: '#E8EEF1', menta: '#16DCB8', mentaO: '#017366', tinta: '#0E1F23', suave: '#3d5257' };
const bloque = (img, titulo, resumen, url, etiqueta, grande = false) => grande ? `
<tr><td style="padding:0 0 28px">
  ${img ? `<a href="${utm(url)}"><img src="${SITE}${img}" width="552" alt="" style="display:block;width:100%;max-width:552px;height:auto;border-radius:12px;border:0"></a>` : ''}
  <p style="margin:${img ? '14px' : '0'} 0 6px;font:700 12px/1.4 Arial,sans-serif;color:${C.mentaO};letter-spacing:.3px">${esc(etiqueta)}</p>
  <h2 style="margin:0 0 8px;font:700 22px/1.25 Arial,sans-serif;color:${C.tinta}"><a href="${utm(url)}" style="color:${C.tinta};text-decoration:none">${esc(titulo)}</a></h2>
  ${resumen ? `<p style="margin:0 0 10px;font:16px/1.55 Arial,sans-serif;color:${C.suave}">${esc(resumen)}</p>` : ''}
  <a href="${utm(url)}" style="font:700 15px/1 Arial,sans-serif;color:${C.mentaO}">Leer la noticia completa</a>
</td></tr>` : `
<tr><td style="padding:0 0 22px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    ${img ? `<td valign="top" width="128" style="padding:2px 14px 0 0"><a href="${utm(url)}"><img src="${SITE}${img}" width="128" alt="" style="display:block;width:128px;height:auto;border-radius:8px;border:0"></a></td>` : ''}
    <td valign="top">
      <p style="margin:0 0 4px;font:700 12px/1.4 Arial,sans-serif;color:${C.mentaO}">${esc(etiqueta)}</p>
      <h3 style="margin:0 0 6px;font:700 17px/1.3 Arial,sans-serif;color:${C.tinta}"><a href="${utm(url)}" style="color:${C.tinta};text-decoration:none">${esc(titulo)}</a></h3>
      ${resumen ? `<p style="margin:0;font:15px/1.5 Arial,sans-serif;color:${C.suave}">${esc(resumen)}</p>` : ''}
    </td>
  </tr></table>
</td></tr>`;
const fecha = (d) => new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' });

const principal = noticias[0] || pubs[0];
const secciones = [];
if (noticias.length) secciones.push(`<tr><td style="padding:8px 0 18px;font:700 13px/1 Arial,sans-serif;color:${C.suave};border-bottom:1px solid #cfd9dd">NOTICIAS</td></tr><tr><td style="height:20px"></td></tr>` + noticias.map((n, i) => bloque(n.imagen, n.titulo, n.resumen, `${SITE}/noticias/${n.slug}/`, `${n.categoria || 'Noticia'} · ${fecha(n.fecha)}`, i === 0)).join(''));
if (tesla.length) secciones.push(`<tr><td style="padding:8px 0 18px;font:700 13px/1 Arial,sans-serif;color:${C.suave};border-bottom:1px solid #cfd9dd">ACTUALIZACIONES DE TESLA</td></tr><tr><td style="height:20px"></td></tr>` + tesla.map((c) => bloque(null, c.texto, '', `${SITE}/guias/${TESLA}/`, `Actualizaciones de Tesla · ${fecha(c.fecha)}`)).join(''));
if (pubs.length) secciones.push(`<tr><td style="padding:8px 0 18px;font:700 13px/1 Arial,sans-serif;color:${C.suave};border-bottom:1px solid #cfd9dd">PUBLICACIONES</td></tr><tr><td style="height:20px"></td></tr>` + pubs.map((p) => bloque(p.imagen, p.titulo, p.resumen, `${SITE}/publicaciones/${p.slug}/`, p.categoria || 'Publicación')).join(''));
if (videos.length) secciones.push(`<tr><td style="padding:8px 0 18px;font:700 13px/1 Arial,sans-serif;color:${C.suave};border-bottom:1px solid #cfd9dd">VÍDEOS NUEVOS</td></tr><tr><td style="height:20px"></td></tr>` + videos.map((v) => bloque(null, v.titulo, '', `https://www.youtube.com/watch?v=${v.id}`, 'YouTube')).join(''));
if (guias.length) secciones.push(`<tr><td style="padding:8px 0 18px;font:700 13px/1 Arial,sans-serif;color:${C.suave};border-bottom:1px solid #cfd9dd">GUÍAS ACTUALIZADAS</td></tr><tr><td style="height:20px"></td></tr>` + guias.map((g) => bloque(null, g.titulo, '', `${SITE}/guias/${g.slug}/`, `Actualizada el ${fecha(g.actualizado)}`)).join(''));

const total = noticias.length + pubs.length + videos.length + tesla.length;
const asunto = principal ? principal.titulo.slice(0, 90) : 'Lo importante de la semana';
const previa = `${total} novedad${total === 1 ? '' : 'es'} del coche eléctrico en España`;
const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(asunto)}</title></head>
<body style="margin:0;background:${C.plata}">
<div style="display:none;max-height:0;overflow:hidden">${esc(previa)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.plata}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">
  <tr><td style="background:${C.noche};border-radius:16px 16px 0 0;padding:26px 20px">
    <a href="${utm(SITE)}" style="text-decoration:none"><img src="${SITE}/img/logo-email.png" width="170" alt="Iván Eléctrico" style="display:block;border:0;height:auto"></a>
    <p style="margin:14px 0 0;font:15px/1.5 Arial,sans-serif;color:#c9d6d9">Lo importante del coche eléctrico en España, del ${fecha(desde)} al ${fecha(ahora)}.</p>
  </td></tr>
  <tr><td style="background:#ffffff;padding:28px 20px 8px;border-radius:0 0 16px 16px">
    <p style="margin:0 0 22px;font:16px/1.6 Arial,sans-serif;color:${C.suave}">Hola. Esta semana hay ${total} novedad${total === 1 ? '' : 'es'} sobre el coche eléctrico en España${noticias.length ? `, y la más destacada es esta: ${esc(principal.titulo.charAt(0).toLowerCase() + principal.titulo.slice(1))}` : ''}. Aquí tienes el resumen, con enlace a cada artículo y sus fuentes.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${secciones.join('<tr><td style="height:12px"></td></tr>')}</table>
  </td></tr>
  <tr><td style="padding:22px 8px;font:13px/1.6 Arial,sans-serif;color:${C.suave};text-align:center">
    <a href="${utm(SITE + '/guias/')}" style="color:${C.mentaO}">Guías</a> · <a href="${utm(SITE + '/calculadora/')}" style="color:${C.mentaO}">Calculadora de ahorro</a> · <a href="https://www.youtube.com/@IvanElectrico" style="color:${C.mentaO}">YouTube</a><br>
    Recibes este correo porque te suscribiste en ivanelectrico.com. <a href="{{ unsubscribe }}" style="color:${C.suave}">Darte de baja</a><br>
    {{ mirror }}
  </td></tr>
</table></td></tr></table></body></html>`;

fs.mkdirSync('dist-boletin', { recursive: true });
fs.writeFileSync('dist-boletin/resumen.html', html.replace('{{ mirror }}', ''));
console.log(`Asunto: ${asunto}\nNoticias ${noticias.length} · publicaciones ${pubs.length} · vídeos ${videos.length} · guías ${guias.length} · tesla ${tesla.length} · desde ${desde.toISOString()}`);
if (DRY || !KEY) { console.log('DRY_RUN: no se envía.'); process.exit(0); }

const hoy = madrid.toISOString().slice(0, 10);
const camp = await brevo('/emailCampaigns', { method: 'POST', body: JSON.stringify({
  name: `${process.env.PRUEBA === '1' ? 'Prueba' : 'Resumen'} ${hoy} (${nombreDia})`, subject: (process.env.PRUEBA === '1' ? '[Prueba] ' : '') + asunto, previewText: previa, sender: REMITENTE, replyTo: RESPONDER,
  htmlContent: html.replace('{{ mirror }}', ''), recipients: { listIds: [LISTA] },
}) });
await brevo(`/emailCampaigns/${camp.id}/sendNow`, { method: 'POST' });
console.log('Enviada la campaña', camp.id);
