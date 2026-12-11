/* =========================================================
   Portafolio · Christopher Alejandro Rico Villafaña
   ========================================================= */

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const abierto = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(abierto));
});

menu.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Año del pie de página ---------- */
document.getElementById('anio').textContent = new Date().getFullYear();

/* ---------- Modales de detalle de proyecto ---------- */
document.querySelectorAll('[data-open]').forEach((boton) => {
  const modal = document.getElementById(boton.dataset.open);
  if (!modal) return;
  boton.addEventListener('click', () => modal.showModal());
});

document.querySelectorAll('dialog.modal').forEach((modal) => {
  modal.querySelector('[data-close]').addEventListener('click', () => modal.close());
  // Cerrar al hacer clic fuera del contenido
  modal.addEventListener('click', (evento) => {
    if (evento.target === modal) modal.close();
  });
});

/* ---------- Retrato: del boceto de GitHub a la foto ---------- */
const retrato = document.getElementById('retrato');
const marco = retrato.querySelector('.portrait__frame');
const foto = retrato.querySelector('.portrait__photo');
const pista = retrato.querySelector('.portrait__hint');
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function mostrarFoto(conFoto) {
  retrato.classList.toggle('is-photo', conFoto);
  retrato.classList.toggle('is-sketch-again', !conFoto);
  marco.setAttribute('aria-pressed', String(!conFoto));
  pista.textContent = conFoto ? 'Toca para ver el boceto' : 'Toca para ver la foto';
}

function iniciarRetrato() {
  // Después de "dibujar" el boceto, el escáner revela la foto
  setTimeout(() => mostrarFoto(true), sinMovimiento ? 0 : 2000);
  marco.addEventListener('click', () => mostrarFoto(!retrato.classList.contains('is-photo')));
}

function sinFoto() {
  // Si todavía no hay foto en assets/img/perfil.webp, se queda el boceto
  foto.remove();
  retrato.classList.add('no-photo');
  marco.disabled = true;
  marco.removeAttribute('aria-label');
}

if (foto.complete) {
  foto.naturalWidth ? iniciarRetrato() : sinFoto();
} else {
  foto.addEventListener('load', iniciarRetrato, { once: true });
  foto.addEventListener('error', sinFoto, { once: true });
}
