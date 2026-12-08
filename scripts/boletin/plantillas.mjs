// Crea o actualiza en Brevo las plantillas del alta: confirmación (doble opt-in) y bienvenida.
const KEY = process.env.BREVO_API_KEY;
const SITE = 'https://ivanelectrico.com';
const sender = { name: 'Iván Eléctrico', email: 'boletin@ivanelectrico.com' };
const C = { noche: '#0E1F23', plata: '#E8EEF1', menta: '#16DCB8', mentaO: '#017366', tinta: '#0E1F23', suave: '#3d5257' };

async function brevo(ruta, opts = {}) {
  const r = await fetch(`https://api.brevo.com/v3${ruta}`, { ...opts, headers: { 'api-key': KEY, 'content-type': 'application/json', accept: 'application/json' } });
  const t = await r.text();
  if (!r.ok) throw new Error(`${ruta} ${r.status} ${t}`);
  return t ? JSON.parse(t) : {};
}

const marco = (previa, cuerpo) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:${C.plata}">
<div style="display:none;max-height:0;overflow:hidden">${previa}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.plata}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">
  <tr><td style="background:${C.noche};border-radius:16px 16px 0 0;padding:26px 24px">
    <img src="${SITE}/img/logo-email.png" width="170" alt="Iván Eléctrico" style="display:block;border:0;height:auto">
  </td></tr>
  <tr><td style="background:#ffffff;padding:30px 24px 32px;border-radius:0 0 16px 16px;font:16px/1.6 Arial,sans-serif;color:${C.suave}">${cuerpo}</td></tr>
  <tr><td style="padding:20px 8px;font:13px/1.6 Arial,sans-serif;color:${C.suave};text-align:center">Iván Eléctrico · Tesla y coche eléctrico en España · <a href="${SITE}" style="color:${C.mentaO}">ivanelectrico.com</a></td></tr>
</table></td></tr></table></body></html>`;

const h1 = (t) => `<h1 style="margin:0 0 14px;font:700 26px/1.2 Arial,sans-serif;color:${C.tinta}">${t}</h1>`;
const boton = (url, t) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0"><tr><td style="background:${C.menta};border-radius:12px"><a href="${url}" style="display:inline-block;padding:15px 28px;font:700 17px/1 Arial,sans-serif;color:${C.tinta};text-decoration:none">${t}</a></td></tr></table>`;
const lista = (items) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 18px">${items.map((i) => `<tr><td valign="top" style="padding:6px 10px 6px 0;color:${C.mentaO};font:700 16px/1.5 Arial,sans-serif">⚡</td><td style="padding:6px 0;font:16px/1.5 Arial,sans-serif;color:${C.suave}">${i}</td></tr>`).join('')}</table>`;

const confirmar = marco('Un clic y estás dentro.', `
  ${h1('Un clic y estás dentro')}
  <p style="margin:0 0 6px">Gracias por apuntarte al boletín de Iván Eléctrico. Solo falta confirmar que este correo es tuyo:</p>
  ${boton('{{ doubleoptin }}', 'Sí, quiero recibirlo')}
  <p style="margin:0 0 6px;color:${C.tinta};font-weight:700">Esto es lo que te llegará:</p>
  ${lista([
    'Las actualizaciones de Tesla de la semana y qué funciones llegan a España.',
    'Las noticias del coche eléctrico y Tesla en España, con su fuente.',
    'Los vídeos nuevos del canal, sin tener que buscarlos.',
    'Los cambios que te afectan: ayudas, FSD, precio de la recarga y nuevos Superchargers.',
  ])}
  <p style="margin:0">Un correo a la semana como mucho, sin publicidad, y te das de baja con un clic cuando quieras.</p>
  <p style="margin:18px 0 0;font-size:14px">¿No te has apuntado tú? Ignora este correo y no recibirás nada más.</p>`);

const bienvenida = marco('Ya estás dentro. Esto es lo que más se consulta.', `
  ${h1('¡Bienvenido a bordo!')}
  <p style="margin:0 0 14px">Ya estás suscrito. El primer resumen te llegará en el próximo envío. Mientras tanto, esto es lo que más se consulta en la web:</p>
  ${lista([
    `<a href="${SITE}/guias/actualizaciones-tesla/?utm_source=bienvenida&utm_medium=email" style="color:${C.tinta};font-weight:700">Actualizaciones de Tesla</a>. Qué trae la última versión y qué llega a España.`,
    `<a href="${SITE}/guias/fsd-espana/?utm_source=bienvenida&utm_medium=email" style="color:${C.tinta};font-weight:700">FSD en España: estado actualizado</a>. Qué falta para que llegue a tu Tesla.`,
    `<a href="${SITE}/guias/cuanto-cuesta-cargar-coche-electrico/?utm_source=bienvenida&utm_medium=email" style="color:${C.tinta};font-weight:700">Cuánto cuesta cargar un eléctrico</a>. En casa, en Supercharger y el dato real de 2,9 céntimos/km.`,
    `<a href="${SITE}/calculadora/?utm_source=bienvenida&utm_medium=email" style="color:${C.tinta};font-weight:700">Calculadora de ahorro</a>. Lo que ahorrarías tú con tus kilómetros.`,
  ])}
  ${boton('https://www.youtube.com/@IvanElectrico?sub_confirmation=1', 'Ver el canal en YouTube')}
  <p style="margin:0">¿Quieres proponer un tema o contar tu experiencia con tu eléctrico? Responde a este correo.</p>`);

const plantillas = [
  { templateName: 'Boletín · confirmar suscripción', subject: 'Confirma tu suscripción al boletín de Iván Eléctrico', htmlContent: confirmar, tag: 'optin' },
  { templateName: 'Boletín · bienvenida', subject: 'Bienvenido al boletín de Iván Eléctrico ⚡', htmlContent: bienvenida, tag: 'bienvenida' },
];

const existentes = (await brevo('/smtp/templates?limit=100')).templates || [];
for (const p of plantillas) {
  const body = { ...p, sender, replyTo: 'garciamayo.83@gmail.com', isActive: true };
  const ya = existentes.find((t) => t.name === p.templateName);
  if (ya) { await brevo(`/smtp/templates/${ya.id}`, { method: 'PUT', body: JSON.stringify(body) }); console.log('Actualizada', ya.id, p.templateName); }
  else { const r = await brevo('/smtp/templates', { method: 'POST', body: JSON.stringify(body) }); console.log('Creada', r.id, p.templateName); }
}
