# Portafolios del equipo — Carlos Muñiz, Christopher Rico y Leonardo Vázquez

Portafolios web profesionales de **Carlos Muñiz**, **Christopher Alejandro Rico Villafaña** y **Leonardo Daniel Vázquez Vega**, estudiantes de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico Superior de Irapuato (ITESI).

Sitio estático (HTML, CSS y JavaScript sin frameworks) publicado con GitHub Pages:

| Página | URL |
| --- | --- |
| Portada del equipo | https://chrishow199.github.io/portafolio/ |
| Carlos Muñiz | https://chrishow199.github.io/portafolio/carlos/ |
| Christopher Rico | https://chrishow199.github.io/portafolio/christopher/ |
| Leonardo Vázquez | https://chrishow199.github.io/portafolio/leonardo/ |

La portada muestra una tarjeta por integrante; al elegir una se abre el portafolio de esa persona. Cada portafolio tiene un enlace **← Equipo** para regresar.

## Capturas

Portada del equipo:

| Escritorio | Móvil |
| --- | --- |
| ![Portada del equipo en escritorio con las tarjetas de Carlos, Christopher y Leonardo](docs/capturas/equipo-escritorio.webp) | ![Portada del equipo en móvil](docs/capturas/equipo-movil.webp) |

Portafolio de Christopher:

| Escritorio | Móvil |
| --- | --- |
| ![Inicio del portafolio de Christopher en escritorio](docs/capturas/escritorio.webp) | ![Inicio del portafolio de Christopher en móvil](docs/capturas/movil.webp) |

Vista detallada (modal) del proyecto del brazo robótico:

![Modal con la arquitectura, los retos y los resultados del brazo robótico](docs/capturas/modal-proyecto.webp)

## Secciones de cada portafolio

1. **Hero**: nombre, especialidad, propuesta de valor y llamados a la acción (CV en PDF, contacto y GitHub).
2. **Proyectos**: tarjetas con captura, problema resuelto, stack y repositorios, más una vista detallada (modal) con arquitectura, retos técnicos y resultados.
3. **Stack tecnológico**: habilidades agrupadas por área, sin barras de porcentaje.
4. **Trayectoria y formación**: experiencia, formación en el ITESI, proyectos institucionales y actividades.
5. **Contacto**: formulario con validación del lado del cliente (abre el correo del visitante con `mailto:`) y enlaces profesionales.

## Tecnologías

- HTML5 semántico (`header`, `main`, `section`, `article`, `footer`, `dialog`).
- CSS3 mobile-first con variables, Grid y Flexbox; respeta `prefers-reduced-motion`.
- JavaScript sin dependencias: menú móvil, modales con `<dialog>`, validación del formulario y retrato animado. Un solo archivo sirve para todas las páginas.
- Imágenes en WebP con `srcset` y carga diferida (`loading="lazy"`).
- GitHub Pages para el despliegue.

## Estructura

```
/
├── index.html              Portada del equipo (una tarjeta por integrante)
├── carlos/
│   └── index.html          Portafolio de Carlos
├── christopher/
│   └── index.html          Portafolio de Christopher
├── leonardo/
│   └── index.html          Portafolio de Leonardo
├── css/
│   └── styles.css          Estilos compartidos (mobile-first)
├── js/
│   └── main.js             Menú, modales, validación del formulario y retrato
├── assets/
│   └── img/
│       ├── proyectos/      Capturas de los proyectos (WebP, 640 y 1280 px)
│       └── retratos/       Fotos e imágenes de GitHub de cada integrante
├── docs/
│   ├── CV_Muniz_Carlos.pdf
│   ├── CV_Rico_Villafana_Christopher.pdf
│   ├── CV_Vazquez_Vega_Leonardo_Daniel.pdf
│   └── capturas/           Capturas usadas en este README
└── README.md
```

## Foto de perfil

El retrato del inicio de cada portafolio primero muestra la imagen de perfil de GitHub y, después de dos segundos, un escáner revela la fotografía. Al tocar el retrato se alterna entre las dos. Las imágenes están en `assets/img/retratos/` (`*-github.webp`, `*-boceto.webp` o `*-avatar.svg` y `*-foto.webp`). Carlos todavía no tiene foto: si se agrega `assets/img/retratos/carlos-foto.webp`, el efecto se activa solo.

## Ejecutar en local

No necesita instalación. Levanta un servidor estático en la raíz del repositorio:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar en GitHub Pages

En **Settings → Pages** del repositorio, elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.
