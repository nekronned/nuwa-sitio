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
