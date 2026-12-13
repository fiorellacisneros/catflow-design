---
name: presentaciones-forhuman
description: Crea presentaciones (ppt, slides, diapositivas, deck) de forHuman / Human Sessions con el estilo del ejemplo de Figma. Úsala siempre que pidan una presentación, salvo las del Summer Camp (esas van con presentaciones-summercamp).
---

# Presentaciones forHuman

## Referencia (manda sobre este texto)
Figma `PPT---Example`, fileKey `CkiRmHCbPujcDA83W9riLo`, página `0:1` (33 diapositivas).
https://www.figma.com/design/CkiRmHCbPujcDA83W9riLo/PPT---Example?node-id=1-60

Antes de crear, abre con las herramientas de Figma la plantilla de cada tipo que vayas a usar. Si no tienes acceso, avisa; no inventes diseños, logos ni ilustraciones.

## Antes de empezar, pregunta
1. Formato de entrega: PowerPoint, Google Slides o Figma.
2. Título, fecha, nombre del evento, año y ponentes.
3. Contenido por bloques.
4. Fotos (portada, ponentes). No uses las del ejemplo en una presentación nueva sin confirmar.

## Base
- Lienzo 1920 × 1080 (16:9). En PowerPoint (13.333 × 7.5 in), puntos = px ÷ 2.
- **Regla fija (de la dueña): TODAS las diapositivas, incluida la portada, llevan arriba el logo "for human" y la fecha.** Logo (181 × 33) en x64 y67; fecha a la derecha (margen 64, y64), Work Sans 400 32px, tracking -1.6, opacidad 72 %. En el ejemplo la fecha es el año.
- Etiqueta de sección entre corchetes, arriba a la derecha (margen 64, y184): Manrope 300 24px, p. ej. `[POSICIONAMIENTO]`.
- Texto siempre alineado a la izquierda, con mucho aire.

## Colores
`--yellow` (`#FFBE00`) y `--lime` (`#FFE100`) son los amarillos que se usan habitualmente en presentaciones (indicado por la dueña). `--yellow-soft` es el que domina fondos y títulos en este ejemplo.

| Uso | Valor |
|---|---|
| Asterisco y garabatos | `#FFE100` (`--lime`) |
| Fondo oscuro | `#000000` (`--pure-black`) |
| Fondo claro y títulos sobre negro | `#FDF48B` (`--yellow-soft`) |
| Texto sobre amarillo | `#000000` |
| Texto de listas sobre negro | `#FFFFFF` |
| Círculo "Spoiler" | `#FFBE00` (`--yellow`) |
| Fondo detrás de la foto del ponente | `#1C1C1C` |
| Pie de portada (solo ahí) | `#FEFC07` (no está en el design system) |

## Fuentes
Manrope (títulos y frases), Work Sans (listas y año), Inconsolata (índice, números de bloque, host, pie de portada).

## Tipos de diapositiva
Tracking en px. "Nodo" = plantilla en Figma.

| Tipo | Nodo | Fondo | Composición |
|---|---|---|---|
| Portada | `1:60` | negro | Foto a la derecha (x1014, 906 × 1080) con garabatos amarillos. Arriba: logo for human y fecha (regla fija; el Figma muestra URL de Sessions e insignia IAF, no usarlas salvo que lo pidan). Título en x114, centrado vertical algo bajo: primera línea Manrope 400 102px (tracking -6.12) y palabras clave Manrope 700 208px (tracking -12.48, interlineado 0.75). Marcas finas en ambos costados. Línea en y993 y pie (y1017) Inconsolata 300 semiexpandida 32px: evento y fecha repetidos en 3 grupos. |
| Frase gancho | `1:30` | negro | x80 y422. Frase Manrope 600 120px (tracking -6, interlineado ~0.8–0.98) y debajo (gap 74) pregunta Manrope 300 80px. Amarillo suave. |
| Revelación | `1:40` | frase anterior desenfocada | Blur 16px, vidrio roto y círculo `#FFBE00` (610px) girado -25°: "Spoiler!" 59px + respuesta Manrope 500 49px, centrado, negro. El ejemplo usa Aeonik Bold en "Spoiler!". |
| Ponente (presenta a quien dicta la charla; una por persona) | `1:535` (`1:356`) | mitad foto, mitad amarillo | Foto izquierda 847px con garabatos y nombre corto Manrope 500 300px amarillo abajo. Derecha 1073px, padding 80: `[HOST] Nombre` Inconsolata 24px (columna 180px) + cita Manrope 500 80px (tracking -4, interlineado 1) y comillas grandes abajo a la derecha. |
| Índice | `1:13` | negro | Filas con línea amarilla de 2px, 56px de aire, ancho 1760. Nombre Manrope 600 120px; a la derecha `[BLOQUE n]` + subtítulo Inconsolata 300 24px. |
| Separador de bloque | `1:715` | amarillo | Abajo a la izquierda (x80): nombre Manrope 500 180px (tracking -9), gap 48, subtítulo 80px (tracking -4). `[BLOQUE 0n]` Inconsolata 500 48px arriba a la derecha. |
| Contenido (puntos) | `1:147` | negro | Título x120 y235, Manrope 600 120px amarillo (tracking -6, interlineado 1.1, ancho máx. 1415–1495). Lista en y543: asterisco amarillo (41 × 36) + Work Sans 400 48px blanco, gap 16, padding vertical 24, línea blanca 70 % de 1px bajo cada punto. Máximo 3 puntos. |
| Contenido (sublista) | `1:232` | negro | Igual, un solo asterisco con frase de entrada y viñetas (sangría 72px), sin líneas. |
| Resumen | `1:114` | amarillo | "Recuerda:" Manrope 300 56px; luego una línea por bloque: PALABRA Manrope 600 120px + "— explicación" 48px, interlineado 1.38. |
| Dinámica | `1:124` | amarillo | "AHORA USTEDES" Manrope 300 56px (y413) y frases para completar Manrope 600 100px (tracking -5, interlineado 1.2). |
| Foto grupal | `1:134` | amarillo | Pregunta Manrope 600 142px con una palabra subrayada a mano; imagen divertida abajo a la derecha. |
| Síguenos (marca) | `1:1371` | negro | Foto en blanco y negro, QR, bloque amarillo con redes y "Síguenos" vertical a la derecha. |
| Síguenos (ponentes) | `1:1542` | negro | Dos fichas: foto cuadrada + tarjeta blanca con nombre y redes, flechas a mano. |

Ponente: el nombre corto a 300px cabe con unas 3–4 letras; si es más largo, reduce el tamaño para que no pase de los 847px de la foto.

## Orden de la charla
Portada → frase gancho → revelación → ponentes → índice → por cada bloque: separador + diapositivas de contenido → resumen → dinámica → foto grupal → síguenos.

## Logos e ilustraciones
En `assets/` (descargados del Figma). Úsalos tal cual, sin redibujarlos. Los SVG se estiran (`preserveAspectRatio="none"`): respeta su proporción de ancho × alto en px. PowerPoint o Slides pueden necesitar convertirlos a PNG.

| Archivo | Tamaño | Uso |
|---|---|---|
| `adorno-superior.svg` | 105 × 172 | Está en el separador del Figma pero queda fuera del área visible; no usar sin confirmar |
| `asterisco.svg` | 41 × 36 | Viñeta de contenido |
| `comillas.svg` | 84 × 74 | Cita del ponente (girada 180°) |
| `flecha-roja-1.svg` | 131 × 130 | Síguenos ponentes (estilo por confirmar) |
| `flecha-roja-2.svg` | 106 × 173 | Síguenos ponentes (estilo por confirmar) |
| `garabato-3.svg` | 74 × 95 | Foto del ponente |
| `garabato-4.svg` | 560 × 841 | Foto del ponente (grupo de detalles pequeños) |
| `garabato-5.svg` | 158 × 171 | Foto del ponente (estrella) |
| `garabato-destello-1.svg` | 19 × 19 | Foto del ponente |
| `garabato-punto.svg` | 10 × 11 | Foto del ponente |
| `garabato-rayitos.svg` | 77 × 98 | Foto del ponente |
| `icono-instagram.svg` | 43 × 43 | Síguenos |
| `icono-linkedin.svg` | 41 × 41 | Síguenos |
| `logo-blanco.svg` | 181 × 33 | Cabecera sobre fondo oscuro |
| `logo-negro.svg` | 181 × 33 | Cabecera sobre amarillo |
| `portada-insignia-iaf.svg` | 138 × 49 | Portada, arriba derecha |
| `portada-marca-derecha.svg` | 32 × 68 | Portada, costado derecho (girada 180°) |
| `portada-marca-izquierda.svg` | 32 × 68 | Portada, costado izquierdo |
| `portada-url-sessions.svg` | 481 × 32 | Portada, arriba izquierda |
| `rayitos-foto.svg` | 66 × 70 | Foto grupal |
| `subrayado-a-mano.svg` | 413 × 17 | Foto grupal, bajo una palabra |
| `vidrio-roto-mascara.svg` | 1702 × 1494 | Máscara del vidrio roto |
| `vidrio-roto.png` | 2000 × 2000 | Revelación |

No incluidos: fotos de personas, foto de portada (sus garabatos vienen pegados en la imagen), QR y la imagen de la rana de la foto grupal (es de terceros). Pídelos a quien presenta.

## Pendiente de confirmar con la dueña
- Las dos diapositivas "Síguenos" usan Gilroy, dicen 2025 y tienen flechas rojas, distinto del resto. Hasta confirmar, pregunta cuál estilo usar.

## Antes de entregar
Compara cada diapositiva con su plantilla, revisa que nada se corte y corrige ortografía.
