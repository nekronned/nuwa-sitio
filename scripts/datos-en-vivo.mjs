// Paso de construcción en Vercel (buildCommand en vercel.json): mete en cada página que muestra
// productos el catálogo vigente de Supabase, para que la primera vista ya traiga los precios del día.
// Si Supabase no responde, las páginas quedan con el catálogo que ya traen y la publicación sigue.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { catalogoVigente } from '../api/_catalogo.js';

const { origen, ...catalogo } = await catalogoVigente();
if (origen !== 'supabase') {
  console.log('Supabase no respondió: las páginas quedan con el catálogo guardado.');
  process.exit(0);
}

const bloque = /(<script id="datos" type="application\/json">)([\s\S]*?)(<\/script>)/;
const generado = Date.now();
for (const archivo of (await readdir('.')).filter((f) => f.endsWith('.html'))) {
  const html = await readFile(archivo, 'utf8');
  const m = html.match(bloque);
  if (!m) continue;
  const datos = JSON.parse(m[2]);
  if (!datos.catalogo) continue; // páginas que solo llevan los datos de contacto
  const texto = JSON.stringify({ ...datos, catalogo, generado }).replace(/</g, '\\u003c');
  await writeFile(archivo, html.replace(bloque, (_, abre, __, cierra) => abre + texto + cierra));
  console.log(`${archivo}: ${catalogo.productos.length} productos de Supabase`);
}
