// Carrito guardado en el navegador (localStorage). Cada cambio dispara el evento "carrito" en window.
const CLAVE = 'nuwa-carrito';

const leer = () => {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
};

let items = leer();

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* modo privado: queda en memoria */ }
  window.dispatchEvent(new CustomEvent('carrito', { detail: items }));
}

// Otra pestaña cambió el carrito
window.addEventListener('storage', (e) => {
  if (e.key !== CLAVE) return;
  items = leer();
  window.dispatchEvent(new CustomEvent('carrito', { detail: items }));
});

/** Un mismo producto con otras opciones (tamaño, aroma) es otra línea del pedido. */
export const claveDe = (id, opciones = {}) =>
  `${id}|${Object.entries(opciones).map(([k, v]) => `${k}=${v}`).join('&')}`;

export const obtenerItems = () => items;

/** Unidades de una línea del pedido (0 si no está). */
export const cantidadDe = (clave) => items.find((i) => i.clave === clave)?.cantidad ?? 0;

/** Unidades de un producto sumando todas sus opciones. */
export const cantidadProducto = (id) => items.reduce((s, i) => s + (i.id === id ? i.cantidad : 0), 0);

/** Agrega un producto. opciones: { Tamaño: '473 ml', Aroma: 'Lavanda' }. precio: unitario o null. */
export function agregar({ id, nombre, imagen = null, precio = null, opciones = {} }, cantidad = 1) {
  const clave = claveDe(id, opciones);
  const existente = items.find((i) => i.clave === clave);
  if (existente) existente.cantidad = Math.min(existente.cantidad + cantidad, 99);
  else items.push({ clave, id, nombre, imagen, precio, opciones, cantidad: Math.min(cantidad, 99) });
  guardar();
}

export function cambiarCantidad(clave, cantidad) {
  if (cantidad <= 0) return quitar(clave);
  const item = items.find((i) => i.clave === clave);
  if (!item) return;
  item.cantidad = Math.min(cantidad, 99);
  guardar();
}

export function quitar(clave) {
  items = items.filter((i) => i.clave !== clave);
  guardar();
}

export const contar = () => items.reduce((suma, i) => suma + i.cantidad, 0);

/** Total de los productos con precio conocido y si hay alguno por confirmar. */
export const totales = () => ({
  total: items.reduce((suma, i) => suma + (i.precio ?? 0) * i.cantidad, 0),
  pendientes: items.some((i) => i.precio == null),
});

/** Pone al día los precios del pedido con el catálogo vigente (por si cambió un precio o un descuento). */
export function actualizarPrecios({ productos }) {
  let cambio = false;
  for (const item of items) {
    const p = productos.find((x) => x.id === item.id);
    if (!p) continue;
    const variante = (p.opciones || []).flatMap((o) =>
      o.valores.filter((v) => v.precio != null && item.opciones?.[o.nombre] === v.etiqueta))[0];
    const precio = variante?.precio ?? p.precio ?? null;
    if (precio !== item.precio) {
      item.precio = precio;
      cambio = true;
    }
  }
  if (cambio) guardar();
}
