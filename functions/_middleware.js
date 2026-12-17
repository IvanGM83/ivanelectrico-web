// Unifica el dominio: www.ivanelectrico.com -> ivanelectrico.com (301), para que Google no vea páginas duplicadas.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'www.ivanelectrico.com') {
    url.hostname = 'ivanelectrico.com';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
