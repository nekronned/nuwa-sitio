// Acceso a datos. El catálogo y la configuración vienen dentro de la página (<script id="datos">),
// así los productos se pintan sin esperar a la red. Si no están, se piden a /api y,
// como último recurso (sitio abierto sin servidor), se leen los módulos de /data.

const embebidos = (() => {
  try {
    return JSON.parse(document.getElementById('datos')?.textContent || 'null');
  } catch {
    return null;
  }
})();

async function pedir(url) {
  const r = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${url} respondió ${r.status}`);
  return r.json();
}

async function datosLocales() {
  const [{ productos, categorias, sellos }, { config }] = await Promise.all([
    import('/data/productos.js'),
    import('/data/config.js'),
  ]);
  return { productos, categorias, sellos, config };
}

let catalogoCache;
export async function obtenerCatalogo() {
  if (embebidos?.catalogo) return embebidos.catalogo;
  if (catalogoCache) return catalogoCache;
  try {
    catalogoCache = await pedir('/api/productos');
  } catch {
    const { productos, categorias, sellos } = await datosLocales();
    catalogoCache = { productos, categorias, sellos };
  }
  return catalogoCache;
}

export async function obtenerProducto(id) {
  const { productos, categorias, sellos } = await obtenerCatalogo();
  const producto = productos.find((p) => p.id === id);
  return producto ? { producto, categorias, sellos } : null;
}

let configCache;
export async function obtenerConfig() {
  if (embebidos?.config) return embebidos.config;
  configCache ||= pedir('/api/config').catch(async () => (await datosLocales()).config);
  return configCache;
}

export async function enviarContacto(datos) {
  const r = await fetch('/api/contacto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  return { status: r.status, ...(await r.json().catch(() => ({}))) };
}
