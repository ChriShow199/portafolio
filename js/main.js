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

/* ---------- Formulario de contacto con validación ---------- */
const form = document.getElementById('form-contacto');
const estado = document.getElementById('form-estado');
const CORREO_DESTINO = 'christo_rivi@hotmail.com';
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reglas = {
  nombre: (v) => {
    if (!v) return 'Escribe tu nombre.';
    if (v.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    return '';
  },
  correo: (v) => {
    if (!v) return 'Escribe tu correo electrónico.';
    if (!REGEX_CORREO.test(v)) return 'Revisa el formato del correo (ejemplo: nombre@dominio.com).';
    return '';
  },
  mensaje: (v) => {
    if (!v) return 'Escribe tu mensaje.';
    if (v.length < 20) return `El mensaje debe tener al menos 20 caracteres (llevas ${v.length}).`;
    return '';
  },
};

function validarCampo(nombre) {
  const campo = form.elements[nombre];
  const error = reglas[nombre](campo.value.trim());
  campo.setAttribute('aria-invalid', error ? 'true' : 'false');
  document.getElementById(`${nombre}-error`).textContent = error;
  return !error;
}

Object.keys(reglas).forEach((nombre) => {
  const campo = form.elements[nombre];
  // Valida al salir del campo y, si ya tenía error, mientras se corrige
  campo.addEventListener('blur', () => validarCampo(nombre));
  campo.addEventListener('input', () => {
    if (campo.getAttribute('aria-invalid') === 'true') validarCampo(nombre);
  });
});

const mensaje = form.elements.mensaje;
const contador = document.getElementById('mensaje-contador');
mensaje.addEventListener('input', () => {
  contador.textContent = `${mensaje.value.length} / ${mensaje.maxLength}`;
});

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const resultados = Object.keys(reglas).map(validarCampo);
  if (resultados.includes(false)) {
    estado.className = 'form__status is-error';
    estado.textContent = 'Revisa los campos marcados.';
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  // Sitio estático: el mensaje se abre en el cliente de correo del visitante
  const datos = new FormData(form);
  const asunto = datos.get('asunto').trim() || `Contacto desde el portafolio — ${datos.get('nombre').trim()}`;
  const cuerpo = `${datos.get('mensaje').trim()}\n\n${datos.get('nombre').trim()}\n${datos.get('correo').trim()}`;
  window.location.href = `mailto:${CORREO_DESTINO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  estado.className = 'form__status is-ok';
  estado.textContent = '¡Listo! Se abrió tu correo con el mensaje. Solo falta enviarlo.';
  form.reset();
  contador.textContent = `0 / ${mensaje.maxLength}`;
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
