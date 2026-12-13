// Catálogo: filtros por categoría (kits incluidos) y "para niños", búsqueda y miga "Productos / Categoría".
import { obtenerCatalogo } from '../servicios/api.js';
import { clonar, nombreCategoria, destacadosPrimero } from './util.js';
import { tarjetaProducto } from './tarjetas.js';
import { observarReveal } from './ui.js';

const $ = (id) => document.getElementById(id);
const rejilla = $('rejilla');
const filtros = $('filtros');
const buscador = $('buscador');

const { productos, categorias } = await obtenerCatalogo();
const estado = { categoria: new URLSearchParams(location.search).get('categoria') || 'todas', texto: '' };

const opciones = [
  { id: 'todas', nombre: 'Todo', total: productos.length },
  ...categorias.map((c) => ({ ...c, total: productos.filter((p) => p.categoria === c.id).length })),
  { id: 'ninos', nombre: 'Para niños', total: productos.filter((p) => p.ninos).length },
];
for (const op of opciones) {
  const b = clonar('plantilla-filtro', { nombre: op.nombre, total: op.total });
  b.dataset.filtro = op.id;
  b.addEventListener('click', () => elegir(op.id));
  filtros.append(b);
}

function elegir(id) {
  estado.categoria = id;
  pintar();
  history.replaceState(null, '', id === 'todas' ? location.pathname : `?categoria=${id}`);
}

document.querySelector('[data-ir-todas]').addEventListener('click', (e) => {
  e.preventDefault();
  elegir('todas');
});
buscador.addEventListener('input', () => { estado.texto = buscador.value.trim(); pintar(); });

const normalizar = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const titulo = (id) => (id === 'todas' ? 'Todos los productos' : id === 'ninos' ? 'Para niños' : nombreCategoria(categorias, id));

function pintar() {
  filtros.querySelectorAll('[data-filtro]').forEach((b) => {
    const activo = b.dataset.filtro === estado.categoria;
    b.setAttribute('aria-pressed', String(activo));
    if (activo) b.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
  const texto = normalizar(estado.texto);
  const lista = destacadosPrimero(productos).filter((p) => {
    if (estado.categoria === 'ninos' && !p.ninos) return false;
    if (!['todas', 'ninos'].includes(estado.categoria) && p.categoria !== estado.categoria) return false;
    if (!texto) return true;
    const variantes = (p.opciones || []).flatMap((o) => o.valores.map((v) => v.etiqueta));
    const contenido = (p.kit?.contenido || []).map((c) => c.nombre);
    return normalizar([p.nombre, p.marca, p.descripcion, p.kit ? 'kit' : '', ...variantes, ...contenido].join(' ')).includes(texto);
  });
  rejilla.replaceChildren(...lista.map((p, i) => tarjetaProducto(p, categorias, i)));
  $('titulo-cat').textContent = titulo(estado.categoria);
  $('miga-cat').textContent = estado.categoria === 'todas' ? '' : titulo(estado.categoria);
  $('miga-sep').hidden = estado.categoria === 'todas';
  $('contador').textContent = `${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}`;
  $('vacio').hidden = lista.length > 0;
  document.title = `${titulo(estado.categoria)} · Nuwa`;
  observarReveal(rejilla);
}
pintar();
