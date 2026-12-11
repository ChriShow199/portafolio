# Portafolio — Christopher Alejandro Rico Villafaña

Portafolio web profesional de **Christopher Alejandro Rico Villafaña**, desarrollador backend y estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico Superior de Irapuato (ITESI).

Sitio estático (HTML, CSS y JavaScript sin frameworks) publicado con GitHub Pages: **https://chrishow199.github.io/portafolio/**

## Capturas

| Escritorio | Móvil |
| --- | --- |
| ![Vista de escritorio del inicio del portafolio](docs/capturas/escritorio.webp) | ![Vista móvil del inicio del portafolio](docs/capturas/movil.webp) |

Vista detallada (modal) del proyecto del brazo robótico:

![Modal con la arquitectura, los retos y los resultados del brazo robótico](docs/capturas/modal-proyecto.webp)

## Secciones

1. **Hero**: nombre, especialidad, propuesta de valor y llamados a la acción (CV en PDF, contacto y GitHub).
2. **Proyectos**: brazo robótico con Bluetooth, Casino Online y monitor de recursos. Cada tarjeta tiene captura, problema resuelto, stack y repositorios, y una vista detallada (modal) con arquitectura, retos técnicos y resultados.
3. **Stack tecnológico**: habilidades agrupadas por área (lenguajes, web, bases de datos, infraestructura, hardware, herramientas e idiomas), sin barras de porcentaje.
4. **Trayectoria y formación**: experiencia, formación en el ITESI, proyectos institucionales, concursos y actividades.
5. **Contacto**: formulario con validación del lado del cliente (abre el correo del visitante con `mailto:`) y enlaces a correo, GitHub y CV.

## Tecnologías

- HTML5 semántico (`header`, `main`, `section`, `article`, `footer`, `dialog`).
- CSS3 mobile-first con variables, Grid y Flexbox; respeta `prefers-reduced-motion`.
- JavaScript sin dependencias: menú móvil, modales con `<dialog>`, validación del formulario y retrato animado.
- Imágenes en WebP con `srcset` y carga diferida (`loading="lazy"`).
- GitHub Pages para el despliegue.

Diseño basado en el portafolio de mi compañero de equipo Leonardo Vázquez ([@iLeoVaz23](https://github.com/iLeoVaz23)), con el mismo estilo visual y mi propio contenido.

## Estructura

```
/
├── index.html          Página principal
├── css/
│   └── styles.css      Estilos (mobile-first)
├── js/
│   └── main.js         Menú, modales, validación del formulario y retrato
├── assets/
│   └── img/            Favicon, monograma, imagen para compartir y capturas de proyectos (WebP)
├── docs/
│   ├── CV_Rico_Villafana_Christopher.pdf
│   └── capturas/       Capturas usadas en este README
└── README.md
```

## Foto de perfil

El retrato del inicio muestra un monograma. Para activar el efecto de escáner que revela una fotografía, guarda una foto cuadrada de al menos 460 × 460 px como `assets/img/perfil.webp`. Si el archivo no existe, se queda solo el monograma.

## Ejecutar en local

No necesita instalación. Abre `index.html` en el navegador o levanta un servidor estático:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar en GitHub Pages

1. En **Settings → Pages**, elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.
2. El sitio queda en `https://chrishow199.github.io/portafolio/`.
