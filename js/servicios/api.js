// Acceso a datos.
// El catálogo se edita en Supabase y llega por /api/productos. Para no hacer esperar a nadie, cada página
// trae una copia dentro (<script id="datos">) y este navegador guarda la última versión que recibió.
// Se usa la más reciente que esté a mano: la de /api si llega en un instante, la guardada o la de la página.

const embebidos = (() => {
  try {
    return JSON.parse(document.getElementById('datos')?.textContent || 'null');
  } catch {
    return null;
  }
})();

const CLAVE_CACHE = 'nuwa-catalogo';
const ESPERA_MAXIMA = 250; // ms que se espera al catálogo en vivo antes de pintar con la copia
const VIGENCIA = 5 * 60 * 1000; // una copia recibida hace menos de esto se usa sin esperar (vienes navegando el sitio)

function leerCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE_CACHE));
    return Array.isArray(c?.productos) ? c : null;
  } catch {
    return null;
  }
}

function guardarCache(catalogo) {
  try { localStorage.setItem(CLAVE_CACHE, JSON.stringify(catalogo)); } catch { /* modo privado */ }
}

async function datosLocales() {
  const [{ productos, categorias, sellos }, { config }] = await Promise.all([
    import('/data/productos.js'),
    import('/data/config.js'),
  ]);
  return { productos, categorias, sellos, config };
}

let enVivo;
/**
 * Catálogo en vivo desde Supabase (vía /api/productos). Se pide una sola vez por página: las páginas
 * de productos lo empiezan a pedir desde el <head> (link rel="preload"). null si no hay red o
 * si el servidor tuvo que usar su copia de respaldo.
 */
export function catalogoEnVivo() {
  enVivo ||= fetch('/api/productos')
    .then((r) => (r.ok ? r.json() : null))
    .then((c) => {
      if (c?.origen !== 'supabase') return null;
      if ((c.leido || 0) >= (leerCache()?.leido || 0)) guardarCache({ ...c, recibido: Date.now() });
      return c;
    })
    .catch(() => null);
  return enVivo;
}

const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));

let catalogo;
/** El catálogo más reciente que esté a mano; todos los módulos de la página reciben el mismo. */
export function obtenerCatalogo() {
  catalogo ||= (async () => {
    const guardado = leerCache();
    // Si este navegador recibió el catálogo hace un momento (por ejemplo, venías del portafolio), se pinta de
    // una vez con esa copia; el catálogo en vivo igual se pide y queda guardado para la próxima página.
    const reciente = guardado && Date.now() - (guardado.recibido || 0) < VIGENCIA;
    const vivo = reciente ? (catalogoEnVivo(), null) : await Promise.race([catalogoEnVivo(), esperar(ESPERA_MAXIMA)]);
    const copia = embebidos?.catalogo && { ...embebidos.catalogo, leido: embebidos.generado || 0 };
    const candidatos = [vivo, guardado, copia].filter(Boolean);
    if (candidatos.length) return candidatos.reduce((a, b) => ((b.leido || 0) > (a.leido || 0) ? b : a));
    // Sin copia a mano (página abierta sin datos): se espera al servidor o se leen los módulos de /data
    return (await catalogoEnVivo()) || (await datosLocales());
  })();
  return catalogo;
}

export async function obtenerProducto(id) {
  const { productos, categorias, sellos } = await obtenerCatalogo();
  const producto = productos.find((p) => p.id === id);
  return producto ? { producto, categorias, sellos } : null;
}

const pedir = async (url) => {
  const r = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${url} respondió ${r.status}`);
  return r.json();
};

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
