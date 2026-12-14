// Paso de construcción en Vercel (buildCommand en vercel.json):
// 1. Pone al día la huella (?v=) de cada módulo JS que piden las páginas: el navegador guarda los módulos
//    sin volver a preguntar, así que la URL tiene que cambiar cada vez que cambia el archivo.
// 2. Mete en cada página que muestra productos el catálogo vigente de Supabase, para que la primera vista
//    ya traiga los precios del día. Si Supabase no responde, las páginas quedan con el catálogo que traen.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { catalogoVigente } from '../api/_catalogo.js';

const huellas = new Map();
const huella = async (ruta) => {
  if (!huellas.has(ruta)) huellas.set(ruta, createHash('md5').update(await readFile('.' + ruta)).digest('hex').slice(0, 10));
  return huellas.get(ruta);
};

const paginas = (await readdir('.')).filter((f) => f.endsWith('.html'));
const { origen, ...catalogo } = await catalogoVigente();
if (origen !== 'supabase') console.log('Supabase no respondió: las páginas quedan con el catálogo guardado.');

const bloque = /(<script id="datos" type="application\/json">)([\s\S]*?)(<\/script>)/;
const generado = Date.now();
for (const archivo of paginas) {
  let html = await readFile(archivo, 'utf8');

  const rutas = [...new Set([...html.matchAll(/(\/js\/[\w/.-]+\.js)\?v=[0-9a-f]+/g)].map((m) => m[1]))];
  for (const ruta of rutas) {
    const v = await huella(ruta);
    html = html.replaceAll(new RegExp(`${ruta.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\?v=[0-9a-f]+`, 'g'), `${ruta}?v=${v}`);
  }

  const m = html.match(bloque);
  const datos = m && JSON.parse(m[2]);
  if (origen === 'supabase' && datos?.catalogo) {
    const texto = JSON.stringify({ ...datos, catalogo, generado }).replace(/</g, '\\u003c');
    html = html.replace(bloque, (_, abre, __, cierra) => abre + texto + cierra);
    console.log(`${archivo}: ${catalogo.productos.length} productos de Supabase`);
  }
  await writeFile(archivo, html);
}
console.log(`Huellas al día: ${huellas.size} módulos`);
