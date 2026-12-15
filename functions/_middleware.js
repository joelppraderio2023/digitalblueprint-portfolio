// Cloudflare Pages: corre antes de cada pedido.
// www.logicawebs.com.ar → logicawebs.com.ar (301), para que Google vea una sola dirección.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'www.logicawebs.com.ar') {
    url.hostname = 'logicawebs.com.ar';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
