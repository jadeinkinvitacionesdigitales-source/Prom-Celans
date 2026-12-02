const entrada = document.querySelector('#entrada');
const video = document.querySelector('#video');
const invitacion = document.querySelector('#invitacion');
const abrir = document.querySelector('#abrir');
const titulo = invitacion.querySelector('h1');

if (!location.hash && !new URLSearchParams(location.search).has('tarjeta')) {
  entrada.hidden = false;
  invitacion.hidden = true;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.play().catch(() => {});
  }
}

abrir.addEventListener('click', () => {
  video.pause();
  entrada.hidden = true;
  invitacion.hidden = false;
  window.scrollTo(0, 0);
  titulo.tabIndex = -1;
  titulo.focus({ preventScroll: true });
});

const contador = document.querySelector('#contador');
const valores = [...contador.querySelectorAll('[data-unidad]')];
const evento = Date.parse(document.querySelector('.fecha').dateTime);
let intervalo;

function actualizar() {
  const segundos = Math.max(0, Math.ceil((evento - Date.now()) / 1000));
  if (segundos === 0) {
    clearInterval(intervalo);
    contador.hidden = true;
    document.querySelector('#estado').hidden = false;
    return;
  }
  const unidades = [
    Math.floor(segundos / 86400),
    Math.floor(segundos / 3600) % 24,
    Math.floor(segundos / 60) % 60,
    segundos % 60
  ];
  valores.forEach((elemento, i) => {
    elemento.textContent = String(unidades[i]).padStart(2, '0');
  });
}

intervalo = setInterval(actualizar, 1000);
actualizar();
