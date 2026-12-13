// GET /api/productos            -> catálogo completo (desde Supabase, con respaldo local)
// GET /api/productos?id=...     -> un producto
// GET /api/productos?categoria=manos&ninos=1 -> filtrado
import { catalogoVigente } from './_catalogo.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Método no permitido' });
  }
  const { productos, categorias, sellos, origen, leido } = await catalogoVigente();

  // Vercel guarda la respuesta 20 s en su red y luego la renueva en segundo plano:
  // un cambio en Supabase se ve en el sitio en menos de un minuto. Si se usó el respaldo, se reintenta pronto.
  res.setHeader('Cache-Control', origen === 'supabase' ? 'public, s-maxage=20, stale-while-revalidate=86400' : 'public, s-maxage=5');

  const { id, categoria, ninos } = req.query || {};
  if (id) {
    const producto = productos.find((p) => p.id === id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    return res.status(200).json({ producto, sellos, categorias, origen, leido });
  }

  let lista = productos;
  if (categoria) lista = lista.filter((p) => p.categoria === categoria);
  if (ninos === '1') lista = lista.filter((p) => p.ninos);
  return res.status(200).json({ productos: lista, categorias, sellos, origen, leido });
}
