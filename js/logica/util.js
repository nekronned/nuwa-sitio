// Utilidades compartidas: plantillas <template>, formato y enlaces de WhatsApp.

/** Clona un <template> por id y rellena los nodos con data-campo. */
export function clonar(idPlantilla, datos = {}) {
  const t = document.getElementById(idPlantilla);
  const nodo = t.content.firstElementChild.cloneNode(true);
  rellenar(nodo, datos);
  return nodo;
}

/** Rellena [data-campo], [data-href], [data-src] y [data-alt] dentro de un nodo. */
export function rellenar(raiz, datos) {
  const todos = [raiz, ...raiz.querySelectorAll('[data-campo],[data-href],[data-src],[data-alt]')];
  for (const el of todos) {
    if (el.dataset.campo && datos[el.dataset.campo] != null) el.textContent = datos[el.dataset.campo];
    if (el.dataset.href && datos[el.dataset.href] != null) el.href = datos[el.dataset.href];
    if (el.dataset.src && datos[el.dataset.src] != null) el.src = datos[el.dataset.src];
    if (el.dataset.alt && datos[el.dataset.alt] != null) el.alt = datos[el.dataset.alt];
  }
}

const pesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

export const formatoPrecio = (precio) => (precio == null ? 'Consultar precio' : pesos.format(precio));

/** Precio en partes para mostrarlo con formalidad: etiqueta ("Precio" o "Desde"), valor y si lleva "COP". */
export function precioPartes(p) {
  const precios = (p.opciones || []).flatMap((o) => o.valores.map((v) => v.precio)).filter((x) => x != null);
  if (precios.length > 1 && new Set(precios).size > 1) return { etiqueta: 'Desde', valor: pesos.format(Math.min(...precios)), moneda: true };
  if (p.precio == null) return { etiqueta: 'Precio', valor: 'A consultar', moneda: false };
  return { etiqueta: 'Precio', valor: pesos.format(p.precio), moneda: true };
}

export const enlaceWhatsapp = (config, texto) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`;

export const nombreCategoria = (categorias, id) => categorias.find((c) => c.id === id)?.nombre ?? '';

/** Lista en español: "a, b y c". */
export const enumerar = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}` : xs[0] ?? '');

/** Nombre con el que el producto entra al pedido (los kits llevan "Kit" adelante). */
export const nombrePedido = (p) => (p.kit ? `Kit ${p.nombre}` : p.nombre);

/** Opciones fijas que acompañan al producto en el pedido: el contenido de un kit. */
export const opcionesFijas = (p) =>
  p.kit ? { Incluye: enumerar(p.kit.contenido.map((c) => c.nombre.toLowerCase())) } : {};

/** Versión liviana (600 px) de una foto de producto, para tarjetas, carrito y miniaturas. */
export const miniatura = (src) => (src ? src.replace(/\.webp$/, '-600.webp') : src);

/**
 * Descuento del producto o de la variante elegida. precioRegular es el precio antes del descuento:
 * basta con ponerlo en el catálogo para que salgan el porcentaje y el lugar de destacado.
 */
export function rebaja(p, valor) {
  const [antes, ahora] = valor?.precio != null ? [valor.precioRegular, valor.precio] : [p.precioRegular, p.precio];
  const porcentaje = antes > ahora && ahora > 0 ? Math.round((1 - ahora / antes) * 100) : 0;
  return { antes: porcentaje ? antes : null, porcentaje };
}

/** El mayor descuento entre el producto y sus variantes. */
export const mayorDescuento = (p) =>
  Math.max(rebaja(p).porcentaje, ...(p.opciones || []).flatMap((o) => o.valores.map((v) => rebaja(p, v).porcentaje)));

/** "-10 %" para mostrar junto al precio. */
export const textoDescuento = (porcentaje) => (porcentaje ? `-${porcentaje}\u00a0%` : '');

/** Los productos en descuento van primero (destacados); el resto conserva su orden. */
export const destacadosPrimero = (lista) => [
  ...lista.filter((p) => mayorDescuento(p) > 0),
  ...lista.filter((p) => !mayorDescuento(p)),
];
