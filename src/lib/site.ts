export const SITE = {
  // URL del formulario de Brevo (sibforms). Vacía = el bloque muestra el canal de YouTube en su lugar.
  newsletter: 'https://5d7849bf.sibforms.com/v2/serve/MUIFAFLqtPzgISOC5Q8xABQHeFa9S99mD3rQbKT1Xu8ePQ72j80RG3aQVLv9q_wUS1h9a4Ik4Ku_IvKjfLcnPjV9z3ABO-hd_FjogLJHrN8cgHeRoQwP5YTuVD54vK4SsAaABRkGhGO-yZEw_SKguhu9qkIdVsLGq1TxSENMtxlpnQXHl9zieV4C7k805oA5UoeJDZIU6F-SlhG1WQ==',
  nombre: 'Iván Eléctrico',
  url: 'https://ivanelectrico.com',
  descripcion: 'Tesla y coche eléctrico en España con datos reales: experiencias, consejos, ayudas y noticias de movilidad eléctrica y conducción autónoma.',
  email: 'garciamayo.83@gmail.com',
  referidoTesla: 'https://ts.la/ivn362321',
  redes: {
    youtube: 'https://www.youtube.com/@IvanElectrico',
    tiktok: 'https://www.tiktok.com/@ivanelectrico_ev',
    instagram: 'https://www.instagram.com/ivanelectrico_ve/',
    x: 'https://x.com/Ivan_Electrico',
  },
  voltregist: {
    web: 'https://voltregist.com',
    ios: 'https://apps.apple.com/es/app/id6805916085',
    android: 'https://play.google.com/store/apps/details?id=com.ivanelectrico.voltregist',
  },
};

export const fmtCorta = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Madrid' });

export const fmtFecha = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
