// Formulario de contacto: arma el mensaje y lo abre en WhatsApp (o en el correo).
import { obtenerConfig } from '../servicios/api.js';
import { enlaceWhatsapp } from './util.js';

const form = document.getElementById('form-contacto');
const enlaceCorreo = document.getElementById('form-correo');

const errores = {
  nombre: 'Cuéntanos tu nombre.',
  mensaje: 'Escribe un mensaje un poco más largo.',
};

function validar() {
  let ok = true;
  for (const campo of Object.keys(errores)) {
    const input = form.elements[campo];
    const valido = input.value.trim().length >= Number(input.minLength || 1);
    form.querySelector(`[data-error="${campo}"]`).textContent = valido ? '' : errores[campo];
    input.setAttribute('aria-invalid', String(!valido));
    if (!valido && ok) input.focus();
    ok = ok && valido;
  }
  return ok;
}

function texto() {
  const d = Object.fromEntries(new FormData(form));
  return `Hola Nuwa, soy ${d.nombre.trim()}.\nTema: ${d.tema}\n\n${d.mensaje.trim()}`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validar()) return;
  const config = await obtenerConfig();
  window.open(enlaceWhatsapp(config, texto()), '_blank', 'noopener');
});

enlaceCorreo.addEventListener('click', async (e) => {
  e.preventDefault();
  if (!validar()) return;
  const config = await obtenerConfig();
  const tema = new FormData(form).get('tema');
  location.href = `mailto:${config.correo}?subject=${encodeURIComponent(`Nuwa · ${tema}`)}&body=${encodeURIComponent(texto())}`;
});

form.addEventListener('input', (e) => {
  const campo = e.target.name;
  if (errores[campo] && e.target.getAttribute('aria-invalid') === 'true') validar();
});
