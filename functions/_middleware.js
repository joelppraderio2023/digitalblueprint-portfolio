// Cloudflare Pages: corre antes de cada pedido.
// 1) www.logicawebs.com.ar → logicawebs.com.ar (301), para que Google vea una sola dirección.
// 2) Las direcciones de prueba (*.pages.dev) no deben aparecer en Google: les ponemos noindex.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'www.logicawebs.com.ar') {
    url.hostname = 'logicawebs.com.ar';
    return Response.redirect(url.toString(), 301);
  }
  const res = await next();
  if (url.hostname.endsWith('.pages.dev')) {
    const r = new Response(res.body, res);
    r.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return r;
  }
  return res;
}
