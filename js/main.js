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

