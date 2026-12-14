// Servidor local para desarrollo: sirve los HTML con URLs limpias y ejecuta /api/*.
// Uso: node scripts/servidor-local.js  ->  http://localhost:3000
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { brotliCompressSync, constants } from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml' };

// Como en Vercel: cabeceras de vercel.json (con has/missing por query), ETag con respuesta 304 y compresión.
const reglas = (JSON.parse(await readFile(path.join(raiz, 'vercel.json'), 'utf8')).headers || [])
  .map((r) => ({ ...r, patron: new RegExp(`^${r.source.replace(/\(\.\*\)/g, '(.*)')}$`) }));
function cabeceras(url) {
  const fuera = { 'Cache-Control': 'public, max-age=0, must-revalidate' };
  for (const r of reglas) {
    if (!r.patron.test(url.pathname)) continue;
    if (r.has?.some((c) => c.type === 'query' && !url.searchParams.has(c.key))) continue;
    if (r.missing?.some((c) => c.type === 'query' && url.searchParams.has(c.key))) continue;
    for (const h of r.headers) fuera[h.key] = h.value;
  }
  return fuera;
}
const comprimidos = new Map();

async function api(req, res, url) {
  const archivo = path.join(raiz, 'api', `${url.pathname.slice(5)}.js`);
  const { default: handler } = await import(pathToFileURL(archivo).href);
  let cuerpo = '';
  for await (const parte of req) cuerpo += parte;
  req.query = Object.fromEntries(url.searchParams);
  req.body = cuerpo ? JSON.parse(cuerpo) : {};
  res.status = (c) => ((res.statusCode = c), res);
  // Como en Vercel: s-maxage y stale-while-revalidate son para su red; el navegador recibe max-age=0
  const poner = res.setHeader.bind(res);
  res.setHeader = (k, v) => poner(k, k.toLowerCase() === 'cache-control' && /s-maxage/.test(v) ? 'public, max-age=0, must-revalidate' : v);
  res.json = (d) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(d)); };
  return handler(req, res);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname.startsWith('/api/')) {
      // RETARDO_API=ms simula la ida y vuelta a la función de Vercel en las pruebas de velocidad
      if (process.env.RETARDO_API) await new Promise((r) => setTimeout(r, Number(process.env.RETARDO_API)));
      return await api(req, res, url);
    }
    let ruta = path.join(raiz, decodeURIComponent(url.pathname));
    if (!ruta.startsWith(raiz)) throw new Error('fuera');
    if (url.pathname === '/') ruta = path.join(raiz, 'index.html');
    else if (!path.extname(ruta)) ruta += '.html';
    await stat(ruta);
    const tipo = tipos[path.extname(ruta)] || 'application/octet-stream';
    const cuerpo = await readFile(ruta);
    const etag = `"${createHash('md5').update(cuerpo).digest('hex')}"`;
    res.setHeader('Content-Type', tipo);
    for (const [k, v] of Object.entries(cabeceras(url))) res.setHeader(k, v);
    res.setHeader('ETag', etag);
    if (req.headers['if-none-match'] === etag) {
      res.statusCode = 304;
      return res.end();
    }
    if (/text|javascript|json|svg/.test(tipo) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
      if (!comprimidos.has(etag)) comprimidos.set(etag, brotliCompressSync(cuerpo, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }));
      res.setHeader('Content-Encoding', 'br');
      res.setHeader('Vary', 'Accept-Encoding');
      return res.end(comprimidos.get(etag));
    }
    res.end(cuerpo);
  } catch {
    res.statusCode = 404;
    res.setHeader('Content-Type', tipos['.html']);
    res.end(await readFile(path.join(raiz, '404.html')));
  }
}).listen(process.env.PORT || 3000, () => console.log('Nuwa en http://localhost:' + (process.env.PORT || 3000)));
