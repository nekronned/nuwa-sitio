// Catálogo vigente: se lee de Supabase, donde se editan precios y descuentos.
// Si Supabase no responde (o no está configurado) se usa la copia de data/productos.js.
//
// En Supabase cada producto guarda su precio normal y el porcentaje de descuento.
// Aquí se pasa al formato que usa el sitio: precio = lo que se paga, precioRegular = precio antes del descuento.
import { productos as productosRespaldo, categorias as categoriasRespaldo, sellos } from '../data/productos.js';

const URL_SUPABASE = process.env.SUPABASE_URL;
const CLAVE = process.env.SUPABASE_PUBLISHABLE_KEY; // clave pública: solo permite leer

/** Precio con el descuento aplicado, redondeado a la centena (igual que la columna precio_final). */
export const conDescuento = (precio, descuento) =>
  precio == null ? null : descuento ? Math.round((precio * (100 - descuento)) / 10000) * 100 : precio;

const porOrden = (a, b) => (a.orden ?? 0) - (b.orden ?? 0);

/** Convierte las filas de Supabase en el catálogo del sitio. */
export function armarCatalogo(filasCategorias, filasProductos) {
  const categorias = [...filasCategorias].sort(porOrden).map(({ id, nombre, icono }) => ({ id, nombre, icono }));

  const productos = [...filasProductos].sort(porOrden).map((f) => {
    const descuento = f.descuento || 0;
    const p = {
      id: f.id,
      nombre: f.nombre,
      marca: f.marca ?? '',
      categoria: f.categoria,
      ninos: Boolean(f.ninos),
      precio: conDescuento(f.precio, descuento),
      ...(descuento && f.precio != null ? { precioRegular: f.precio } : {}),
      descripcion: f.descripcion ?? '',
      caracteristicas: f.caracteristicas || [],
      opciones: null,
      sellos: f.sellos || [],
      imagenes: f.imagenes || [],
      color: f.color || 'verde',
    };

    // Variantes (tamaño, aroma, sabor): un grupo por opción, en el orden de la tabla
    const grupos = new Map();
    for (const v of [...(f.variantes || [])].filter((v) => v.visible !== false).sort(porOrden)) {
      const valor = { etiqueta: v.etiqueta };
      if (v.precio != null) {
        valor.precio = conDescuento(v.precio, descuento);
        if (descuento) valor.precioRegular = v.precio;
      }
      if (!grupos.has(v.grupo)) grupos.set(v.grupo, []);
      grupos.get(v.grupo).push(valor);
    }
    if (grupos.size) p.opciones = [...grupos].map(([nombre, valores]) => ({ nombre, valores }));

    if (f.categoria === 'kits' || f.kit_contenido?.length) {
      p.kit = {
        contenido: [...(f.kit_contenido || [])].sort(porOrden).map(({ nombre, precio, categoria }) => ({ nombre, precio, categoria })),
      };
    }
    return p;
  });

  return { productos, categorias, sellos };
}

async function leer(ruta) {
  const r = await fetch(`${URL_SUPABASE}/rest/v1/${ruta}`, {
    headers: { apikey: CLAVE },
    signal: AbortSignal.timeout(4000),
  });
  if (!r.ok) throw new Error(`Supabase respondió ${r.status} en ${ruta.split('?')[0]}`);
  return r.json();
}

/**
 * Catálogo vigente con su origen ('supabase' o 'respaldo') y la hora en que se leyó (leido, en ms).
 * Solo se ven los productos y variantes marcados como visibles (lo filtra Supabase).
 */
export async function catalogoVigente() {
  if (URL_SUPABASE && CLAVE) {
    try {
      const [categorias, productos] = await Promise.all([
        leer('categorias?select=id,nombre,icono,orden'),
        leer('productos?select=*,variantes(grupo,etiqueta,precio,orden,visible),kit_contenido(nombre,precio,categoria,orden)'),
      ]);
      return { ...armarCatalogo(categorias, productos), origen: 'supabase', leido: Date.now() };
    } catch (e) {
      console.error('No se pudo leer Supabase:', e.message);
    }
  }
  return { productos: productosRespaldo, categorias: categoriasRespaldo, sellos, origen: 'respaldo', leido: 0 };
}
