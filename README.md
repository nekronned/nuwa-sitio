# Sitio web Nuwa

Sitio estático (HTML + Tailwind) con funciones de servidor en Vercel.

## Estructura
```
index.html, productos.html, producto.html, disruptores.html,
nosotras.html, preguntas.html, contacto.html, 404.html   ← una vista por archivo
assets/css/entrada.css    ← fuente de Tailwind
assets/css/estilos.css    ← CSS compilado (no editar a mano)
assets/img/{marca,sellos,recursos,fotos,productos}
data/productos.js         ← catálogo (desde la ficha de productos)
data/config.js            ← WhatsApp, horario, redes, despacho (completar PENDIENTE)
api/                      ← servidor (funciones de Vercel): productos, config, contacto
js/servicios/api.js       ← acceso a datos desde el navegador
js/servicios/carrito.js   ← carrito guardado en el navegador (localStorage)
js/logica/*.js            ← comportamiento de cada vista
scripts/servidor-local.js ← servidor de desarrollo
tailwind.config.cjs       ← colores y tipografías del manual de marca
```

## Desarrollo
```
npm install
npm run css:watch          # recompila Tailwind al guardar
node scripts/servidor-local.js   # http://localhost:3000
```
Las clases de Tailwind van dentro de las etiquetas HTML. Cuando el JS cambia un estado
solo agrega una clase (`is-revealed`, `is-scrolled`, `menu-abierto`, `carrito-abierto`) y los estilos
de ese estado están escritos en el HTML con las variantes `revealed:`, `scrolled:` y `menu-open:`.

## Estilo Nuwa
- Modo claro u oscuro según el dispositivo: los colores son variables CSS en `assets/css/entrada.css`
  (`--c-terracota`, `--c-marfil`…). `bosque` y `hueso` son los bloques verdes y su texto, que no se invierten.
- Navegación en una barra lateral a la izquierda (arriba en celular). Muestra las secciones de la página
  marcadas con `data-seccion` y el cambio de página usa View Transitions del navegador.
- Animaciones solo con `opacity` y `transform`, sin bucles infinitos salvo el sello giratorio de la portada.
- Formas de piedra: `rounded-piedra`, `rounded-piedra-2`, `rounded-piedra-3` (en `tailwind.config.cjs`).
- Fotos recortadas con la silueta de piedras apiladas: `[clip-path:url(#forma-piedras)]`.
- Botón principal: una piedra verde sube como agua al pasar el cursor y la flecha gira dentro de un círculo marfil.
- Títulos al estilo del key visual: una palabra en Climate Crisis y el resto en Montserrat espaciada.

## Productos
`data/productos.js` tiene precios en pesos colombianos y `opciones` para variantes
(tamaño con su propio precio, aroma). Un producto sin `imagenes` muestra «Foto pronto».

## Carrito
Los productos se agregan desde las tarjetas o la ficha (con tamaño, aroma y cantidad). El panel del carrito
arma el pedido con total estimado y abre WhatsApp con el mensaje escrito (`js/logica/carrito.js`).
