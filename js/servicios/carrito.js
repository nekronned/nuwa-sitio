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

const claveDe = (id, opciones) =>
  `${id}|${Object.entries(opciones).map(([k, v]) => `${k}=${v}`).join('&')}`;

export const obtenerItems = () => items;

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
