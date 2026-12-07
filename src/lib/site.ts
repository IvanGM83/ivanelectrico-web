export const SITE = {
  // URL del formulario de Brevo (sibforms). Vacía = el bloque muestra el canal de YouTube en su lugar.
  newsletter: '',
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

export const fmtFecha = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
