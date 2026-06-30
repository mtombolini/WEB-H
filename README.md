# Portafolio profesional — Maximiliano Tombolini

Sitio web personal para presentar el perfil de Maximiliano Tombolini como **Software Engineer, Full Stack Developer y Consultor Tecnológico**. Utiliza una dirección visual editorial, sobria y monocromática. El proyecto fue desarrollado exclusivamente con HTML, CSS y JavaScript puro, sin frameworks ni backend.

## Las 6 features / coins implementadas

| Coin | Feature | Cómo se demuestra |
|---|---|---|
| 1 | **Landing Page** | Hero profesional con propuesta de valor, dos CTA y panel visual animado. |
| 2 | **Navegación** | Navbar fija con siete links, scroll suave, sección activa y menú mobile. |
| 3 | **Diseño responsivo** | Grillas, cards, formulario y navegación se adaptan a desktop, tablet y celular mediante media queries. |
| 4 | **CSS dinámico** | Hover, transiciones, animación del hero, aparición al hacer scroll, feedback del formulario y estados de carga. |
| 5 | **Modo claro / oscuro** | Botón de tema que modifica toda la interfaz y guarda la preferencia en `localStorage`. |
| 6 | **Consumo de API pública** | Tarjeta “Builder quote” que consume `https://dummyjson.com/quotes/random`, permite cargar otro resultado y usa contenido local si la API falla. |

## Archivos

- `index.html`: estructura y contenido semántico del portafolio.
- `styles.css`: sistema visual, temas, estados dinámicos y media queries.
- `script.js`: navegación mobile, tema, animaciones, API y formulario.
- `README.md`: documentación y guía de entrega.

## Cómo ejecutar

1. Descarga o copia la carpeta completa.
2. Abre `index.html` con Chrome, Edge, Firefox o Safari.
3. La web funciona directamente, sin instalar dependencias ni iniciar un servidor.

> Se necesita conexión a internet para obtener la frase desde la API y cargar la fuente web. Si la API no responde, la tarjeta muestra automáticamente un insight local y el resto del sitio sigue funcionando.

## Cómo crear el ZIP de entrega

### macOS o Linux

Desde la carpeta que contiene `WEB-H`, ejecuta:

```bash
zip -r WEB-H-Maximiliano-Tombolini.zip WEB-H -x "WEB-H/.git/*" "WEB-H/.DS_Store"
```

### Windows

Haz clic derecho sobre la carpeta `WEB-H`, selecciona **Enviar a → Carpeta comprimida (zip)** y renombra el archivo como `WEB-H-Maximiliano-Tombolini.zip`.

Antes de entregar, confirma que el ZIP incluya los cuatro archivos requeridos en la misma carpeta.

## Guía breve para el video de YouTube

Duración sugerida: **2 a 3 minutos**.

1. **Landing Page:** abre `index.html`, presenta el hero, el título profesional y los CTA.
2. **Navegación:** usa los links de la navbar y muestra el scroll suave entre secciones.
3. **Responsive:** cambia el ancho del navegador; enseña la grilla adaptable y abre el menú mobile.
4. **CSS dinámico:** pasa el cursor por botones, cards y badges; muestra las apariciones al hacer scroll.
5. **Modo claro/oscuro:** presiona el botón circular de tema, recarga la página y comprueba que la elección permanece.
6. **API pública:** llega a “Builder quote” y presiona **Cargar nuevo insight** para mostrar otra frase.
7. **Formulario:** completa los campos, presiona **Preparar mensaje** y muestra el feedback visual.

## Personalización opcional

Los únicos datos editables pendientes son los enlaces personales de contacto dentro de `index.html`:

- `https://linkedin.com/in/tu-usuario`
- `https://github.com/tu-usuario`
- `maximiliano@email.com`

No es necesario modificarlos para demostrar las seis features técnicas.
