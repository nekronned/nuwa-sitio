// Etiqueta de ejemplo: al tocar un ingrediente subrayado se explica qué es.
document.querySelectorAll('[data-lectura]').forEach((raiz) => {
  const caja = raiz.querySelector('[data-lectura-caja]');
  const familia = raiz.querySelector('[data-lectura-familia]');
  const nota = raiz.querySelector('[data-lectura-nota]');
  const botones = raiz.querySelectorAll('[data-ingrediente]');
  botones.forEach((b) =>
    b.addEventListener('click', () => {
      botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      familia.textContent = b.dataset.familia;
      nota.textContent = b.dataset.nota;
      caja.classList.remove('animate-aparecer');
      void caja.offsetWidth; // reinicia la animación
      caja.classList.add('animate-aparecer');
    })
  );
});
