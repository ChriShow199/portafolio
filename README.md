# Portafolios del equipo — ITESI

Portafolios web profesionales de tres estudiantes de **Ingeniería en Sistemas Computacionales** del **Instituto Tecnológico Superior de Irapuato (ITESI)**. Funcionan como carta de presentación técnica ante reclutadores y clientes.

🔗 **Sitio publicado:** https://chrishow199.github.io/portafolio/

| Integrante | Especialidad | Portafolio | GitHub |
| --- | --- | --- | --- |
| Carlos Muñiz | Desarrollador Backend | [/carlos/](https://chrishow199.github.io/portafolio/carlos/) | [@munix248-gif](https://github.com/munix248-gif) |
| Christopher Alejandro Rico Villafaña | Desarrollador Backend | [/christopher/](https://chrishow199.github.io/portafolio/christopher/) | [@ChriShow199](https://github.com/ChriShow199) |
| Leonardo Daniel Vázquez Vega | Desarrollador Full Stack | [/leonardo/](https://chrishow199.github.io/portafolio/leonardo/) | [@iLeoVaz23](https://github.com/iLeoVaz23) |

---

## Descripción del proyecto

El sitio tiene una **portada del equipo** con una tarjeta por integrante (foto, especialidad, tecnologías principales y botón **Ver portafolio**). Cada tarjeta abre el portafolio individual de esa persona, y cada portafolio tiene un enlace **← Equipo** para regresar.

Los tres portafolios comparten el mismo diseño (estilo urbano de atardecer), la misma hoja de estilos y el mismo JavaScript, y cada uno tiene su propio contenido.

Cada portafolio tiene estas secciones:

1. **Hero / presentación:** nombre completo, título profesional, propuesta de valor en máximo dos líneas y botones para **descargar el CV en PDF**, ir a **contacto** y abrir **GitHub**. El retrato alterna entre la foto y la imagen de perfil de GitHub con un efecto de escáner.
2. **Catálogo de proyectos:** de 3 a 4 proyectos reales o académicos por integrante. Cada tarjeta tiene título, captura, problema resuelto, etiquetas del stack, enlace al repositorio y a la demo cuando existe. Al menos un proyecto de cada integrante abre una **vista detallada (modal)** con arquitectura del sistema, retos técnicos superados y métricas o resultados.
3. **Stack tecnológico:** habilidades clasificadas por área (lenguajes, desarrollo web, bases de datos, infraestructura, hardware/IoT, herramientas, idiomas), **sin barras de porcentaje**.
4. **Trayectoria y formación:** formación en el ITESI, experiencia, certificaciones, concursos, eventos y proyectos institucionales.
5. **Contacto:** formulario con **validación del lado del cliente en JavaScript** y enlaces a correo electrónico, GitHub y CV.

### Proyectos incluidos

| Integrante | Proyectos | Con vista detallada |
| --- | --- | --- |
| Carlos | StockAPI, Punto de venta «La Pluma», CitaFácil, Bot de horarios ITESI | StockAPI, La Pluma |
| Christopher | Brazo robótico con Bluetooth, Casino Online, Monitor de recursos | Los tres |
| Leonardo | SGCPE (préstamo de equipos con QR), Workflow Designer, Casino Online, LaPapuComanda | Los cuatro |

---

## Capturas de pantalla

### Portada del equipo

| Escritorio | Móvil |
| --- | --- |
| ![Portada del equipo en escritorio con las tarjetas de Carlos, Christopher y Leonardo](docs/capturas/equipo-escritorio.webp) | ![Portada del equipo en móvil con las tarjetas apiladas](docs/capturas/equipo-movil.webp) |

### Portafolio de Carlos

| Escritorio | Móvil |
| --- | --- |
| ![Inicio del portafolio de Carlos en escritorio](docs/capturas/carlos-escritorio.webp) | ![Inicio del portafolio de Carlos en móvil](docs/capturas/carlos-movil.webp) |

| Catálogo de proyectos | Vista detallada (modal) |
| --- | --- |
| ![Tarjetas de proyectos de Carlos](docs/capturas/carlos-proyectos.webp) | ![Modal de StockAPI con problema, arquitectura, retos y resultados](docs/capturas/carlos-modal.webp) |

### Portafolio de Christopher

| Escritorio | Móvil |
| --- | --- |
| ![Inicio del portafolio de Christopher en escritorio](docs/capturas/christopher-escritorio.webp) | ![Inicio del portafolio de Christopher en móvil](docs/capturas/christopher-movil.webp) |

| Catálogo de proyectos | Vista detallada (modal) |
| --- | --- |
| ![Tarjetas de proyectos de Christopher](docs/capturas/christopher-proyectos.webp) | ![Modal del brazo robótico con el simulador, la arquitectura y los retos](docs/capturas/christopher-modal.webp) |

### Portafolio de Leonardo

| Escritorio | Móvil |
| --- | --- |
| ![Inicio del portafolio de Leonardo en escritorio](docs/capturas/leonardo-escritorio.webp) | ![Inicio del portafolio de Leonardo en móvil](docs/capturas/leonardo-movil.webp) |

| Catálogo de proyectos | Vista detallada (modal) |
| --- | --- |
| ![Tarjetas de proyectos de Leonardo](docs/capturas/leonardo-proyectos.webp) | ![Modal de SGCPE con arquitectura, retos y resultados](docs/capturas/leonardo-modal.webp) |

---

## Tecnologías empleadas

| Tecnología | Uso en el proyecto |
| --- | --- |
| **HTML5** | Estructura semántica: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer` y `dialog` para las vistas detalladas. |
| **CSS3** | Diseño *mobile-first* con variables (custom properties), Grid, Flexbox, `clamp()`, `aspect-ratio`, animaciones y media queries en 560, 768, 1024 y 1100 px. |
| **JavaScript (vanilla)** | Menú móvil, apertura y cierre de modales con `<dialog>`, validación del formulario, contador de caracteres y retrato animado. Sin librerías ni frameworks. |
| **SVG** | Silueta de la ciudad y palmeras del hero, favicons y avatar ilustrado. |
| **WebP** | Capturas de proyectos y retratos comprimidos (≈ 480 KB en total para 22 imágenes de proyectos). |
| **Google Fonts** | Anton (títulos) y Permanent Marker (detalles a mano). |
| **Git y GitHub** | Control de versiones con commits por funcionalidad (Conventional Commits). |
| **GitHub Pages** | Despliegue del sitio estático desde la rama `main`. |

---

## Requerimientos técnicos y de calidad

- **Diseño responsivo (mobile-first):** se probó en 390 px (móvil) y 1366 px (escritorio) sin desbordamiento horizontal. En la portada, las tarjetas pasan de una a dos y luego a tres columnas.
- **Accesibilidad:** etiquetas semánticas, enlace «Saltar al contenido», atributo `alt` descriptivo en todas las imágenes, `aria-expanded` en el menú, `aria-live` en los mensajes del formulario, foco visible y respeto a `prefers-reduced-motion`.
- **Rendimiento:** imágenes en WebP con `width`/`height` declarados, `srcset` con dos tamaños, `loading="lazy"` y `decoding="async"`; JavaScript con `defer`; una sola hoja de estilos y un solo script compartidos.
- **Formulario de contacto:** valida nombre (mínimo 2 caracteres), formato de correo y mensaje (de 20 a 2000 caracteres) y muestra los errores junto a cada campo. Al ser un sitio estático, abre el cliente de correo del visitante con el mensaje listo (`mailto:`).
- **SEO básico:** `title`, `meta description`, etiquetas Open Graph con imagen para compartir y favicon por página.
- **Control de versiones:** el historial muestra el desarrollo por etapas (estructura, hero, proyectos, modales, stack, trayectoria, contacto, documentación y la integración de cada integrante).

---

## Estructura de archivos

```
/
├── index.html                  Portada del equipo (una tarjeta por integrante)
├── carlos/
│   └── index.html              Portafolio de Carlos
├── christopher/
│   └── index.html              Portafolio de Christopher
├── leonardo/
│   └── index.html              Portafolio de Leonardo
├── css/
│   └── styles.css              Estilos compartidos (mobile-first)
├── js/
│   └── main.js                 Menú, modales, validación del formulario y retrato
├── assets/
│   └── img/
│       ├── proyectos/          Capturas de los proyectos (WebP, 2 tamaños)
│       ├── retratos/           Fotos, imágenes de GitHub y avatares
│       ├── favicon*.svg        Favicon de la portada y de cada integrante
│       └── og-*.jpg            Imágenes para compartir en redes
├── docs/
│   ├── CV_Muniz_Carlos.pdf
│   ├── CV_Rico_Villafana_Christopher.pdf
│   ├── CV_Vazquez_Vega_Leonardo_Daniel.pdf
│   └── capturas/               Capturas usadas en este README
└── README.md
```

---

## Ejecutar en local

No necesita instalación. Desde la raíz del repositorio, levanta un servidor estático y abre el navegador:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main` y carpeta `/ (root)`. El sitio queda en `https://chrishow199.github.io/portafolio/`.

## Agregar o cambiar la foto de un integrante

El retrato del inicio muestra primero la imagen de GitHub y, a los dos segundos, un escáner revela la foto. Las imágenes están en `assets/img/retratos/` y siguen el patrón `nombre-foto.webp` (foto cuadrada de al menos 460 × 460 px) y `nombre-github.webp`. Si un integrante no tiene foto, el retrato se queda con su imagen de perfil.
