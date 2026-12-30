# Sitio web de Juan Camilo Osorio Oviedo

Este repositorio contiene el código fuente del sitio web con el CV de Juan Camilo Osorio Oviedo, diseñado para simular ventanas de terminal.

## ¿Cómo ver el sitio web?

En [osvo.com.co](https://osvo.com.co) (osvo.github.io redirige ahí). La versión en inglés está en [osvo.com.co/en](https://osvo.com.co/en/).

## Terminal interactiva

La primera ventana (`~`) incluye una línea de comandos. Presiona `/` desde cualquier parte de la página para enfocarla; `help` (o `cat help.txt`) muestra la ayuda.

Sigue las reglas de una terminal de Linux: las carpetas terminan en `/`, los archivos no, y se aceptan rutas relativas (`..`, `~/links`) y absolutas (`/home/osvo/links`). El prompt de cada ventana indica la carpeta de su título, y todos los comandos que se ven en las ventanas funcionan al escribirlos.

| Comando | Qué hace |
| --- | --- |
| `ls [carpeta]`, `tree [carpeta]` | lista el contenido |
| `cd <carpeta>` | entra en la carpeta y abre su ventana |
| `cat <archivo>` | imprime el contenido de una ventana (`cat education.md`) |
| `open <enlace>` | abre un enlace (`open github`, `open linkedin`…) |
| `whoami`, `fastfetch` | información sobre mí |
| `theme [nombre]`, `lang <es\|en>`, `motion [on\|off]` | paleta, idioma y fondo animado |
| `calc <expresión>` | calculadora (`calc sqrt(2)^2`, `calc sin(pi/6)`, `calc fact(5)`) |
| `email`, `history`, `clear` | contacto, historial y limpiar |

Atajos: `Tab` autocompleta, `↑`/`↓` recorren el historial y `Ctrl+L` limpia la pantalla.

## Estructura

- `index.html`: página en español.
- `en/index.html`: página en inglés. Tiene la misma estructura: al cambiar un contenido hay que editar las dos.
- `og.png`, `og-en.png`: vista previa al compartir el enlace (1200 × 630).
- `js/i18n.js`: cambia de idioma sin recargar, tomando los textos de la otra página.
- `js/main.js`: paletas de colores (la elegida se recuerda) y controles de ventana.
- `js/letter-glitch.js`: fondo animado (solo redibuja las celdas que cambian).
- `js/shell.js`: terminal interactiva.
- `js/typewriter.js`: efecto de escritura de los comandos (se desactiva con `prefers-reduced-motion`).

## Tecnologías utilizadas

Este proyecto fue construido utilizando únicamente tecnologías web estándar, sin dependencias:

- HTML
- CSS
- JavaScript
