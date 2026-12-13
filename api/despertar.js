// Llamada diaria del cron de Vercel (ver vercel.json): una lectura del catálogo para que
// Supabase no pause el proyecto por inactividad (el plan gratuito lo pausa tras una semana sin uso).
import { catalogoVigente } from './_catalogo.js';

export default async function handler(req, res) {
  const { origen, productos } = await catalogoVigente();
  res.setHeader('Cache-Control', 'no-store');
  return res.status(origen === 'supabase' ? 200 : 503).json({ origen, productos: productos.length });
}
