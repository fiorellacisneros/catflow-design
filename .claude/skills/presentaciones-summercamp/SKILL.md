---
name: presentaciones-summercamp
description: Crea presentaciones (ppt, slides, diapositivas, deck) para el Summer Camp de forHuman, con el estilo de summercamp.forhuman.studio. Úsala siempre que la presentación sea para el Summer Camp (talk, taller o actividad del evento).
---

# Presentaciones Summer Camp

Sábado 19 de diciembre de 2026 · Playa Azul, Asia. El estilo es el de la web del evento, **no** el de las presentaciones de forHuman (esa es la skill `presentaciones-forhuman`).

Quien pide la presentación puede no saber programar: explica simple y sin jerga.

## Cómo trabajar
1. **Pregunta antes de empezar** (lo que no te hayan dado): título de la charla o taller, nombre y rol de quien presenta, usuario en redes, cuánto dura, los puntos que quiere contar y sus imágenes (foto, capturas, QR).
2. **Propón el orden** de las láminas en una lista corta, indicando qué variante usa cada una, y espera el visto bueno.
3. **Crea la carpeta** `presentaciones/<nombre-de-la-charla>/` en la raíz del repo y copia ahí `plantilla/` y `assets/` de esta skill, una al lado de la otra (la plantilla busca `../assets/`). Nunca edites la plantilla original.
4. En la copia de `plantilla.html` (renómbrala), **deja solo las láminas que necesitas**, duplica las que se repiten y cambia los textos y las imágenes. Todo el texto de ejemplo debe desaparecer.
5. **Exporta y revisa:** `sh .claude/skills/presentaciones-summercamp/exportar.sh presentaciones/<carpeta>/plantilla/<archivo>.html`. Abre **cada PNG** y corrige lo que se corte, se encime o quede de ejemplo. Vuelve a exportar hasta que esté limpio.
6. **Entrega** el PDF y el HTML. Para presentar: abre el HTML en el navegador, `f` para pantalla completa y flechas para avanzar.

Si piden PowerPoint, Google Slides o Figma: usa las mismas medidas, colores y variantes; lo más fiel es insertar los PNG como láminas (avisa que así el texto no se edita).

`exportar.sh` usa Google Chrome en Mac. En otra computadora: `CHROME="ruta/a/chrome" sh exportar.sh archivo.html`.

## Variantes (`data-tipo`)
Vista de todas: `vista-previa.jpg`.

| # | Variante | Úsala para | Límite |
|---|---|---|---|
| 1 | `portada` | Abrir | La fecha no cambia; para el nombre de la charla usa `frase-gancho` después |
| 2 | `frase-gancho` | Una frase y una pregunta | 2 líneas de título, ~18 letras cada una |
| 3 | `ponente` | Presentar a quien habla | Título de 2 líneas |
| 4 | `indice` | Agenda | 4 filas |
| 5 | `separador` | Empezar un bloque | 2 líneas |
| 6 | `lista` | Ideas numeradas | 3 puntos de una línea |
| 7 | `texto-imagen` | Explicar con imagen a la derecha | ~40 palabras |
| 8 | `imagen-texto` | Imagen a la izquierda con puntos | 3 puntos cortos |
| 9 | `imagen-completa` | Captura o foto grande | 1 frase |
| 10 | `tabla` | Datos en filas y columnas | 4 filas, 3 columnas |
| 11 | `comparacion` | Antes/después, A vs. B | 2 tarjetas, 3 puntos |
| 12 | `pasos-3` | Paso a paso | 3 tarjetas |
| 13 | `pasos-4` | Proceso | 4 tarjetas, texto muy corto |
| 14 | `codigo` | Comandos o código | 6 líneas |
| 15 | `dato` | Un número grande | 1 número, 2 líneas |
| 16 | `cita` | Una frase de alguien | ~15 palabras |
| 17 | `galeria` | Tres ejemplos | 3 imágenes |
| 18 | `dinamica` | Que participe el público | 3 frases |
| 19 | `cierre` | Despedida con QR | |

Si el contenido no cabe, **divídelo en dos láminas**. No achiques la letra por debajo de 32px.

## Imágenes
Reemplaza el `<span>` dentro de `.photo` por `<img src="../imagenes/nombre.jpg" alt="descripción">` y guarda los archivos en `presentaciones/<carpeta>/imagenes/`. La imagen se recorta para llenar el espacio. Usa solo imágenes de quien presenta o con permiso; no inventes capturas, logos ni fotos de personas.

## Reglas de estilo
- Lienzo 1920 × 1080. Todas las láminas llevan el logo Summer Camp arriba a la izquierda, y la fecha con el logo forHuman a la derecha.
- **Un solo color de fondo por lámina**: celeste `#9ED3F2`, arena `#F6F3E6`, lila `#BDB8FF`, rosado `#FF8FB8`, naranja `#FF5B1F` o limón `#E8E52A`. Alterna y repite mucho el arena.
- **Texto siempre azul marino `#14224A`** (o crema sobre azul marino). Pasa AA en todos los fondos. La única excepción es el título limón de la portada, que funciona como logotipo.
- Work Sans 800 en mayúsculas para títulos, Work Sans 500 para texto, Inconsolata para etiquetas. Bagel Fat One solo en el logo.
- Recursos, los mismos de la web: manchas en las esquinas, ventana de terminal, ticket con cinta, sello de estrella, chips, subrayado a mano, líneas finas y grano. **No agregues otros** (soles grandes, olas, emojis o degradados).
- Máximo una idea por lámina.

## Archivos
| Archivo | Qué es |
|---|---|
| `plantilla/plantilla.html` | Las 19 variantes |
| `plantilla/estilos.css` | Colores, tipografías y componentes |
| `plantilla/presentar.js` | Flechas y pantalla completa |
| `exportar.sh` | HTML → PDF y PNG |
| `assets/logo-navy.svg` / `.png` | Logo para fondos claros |
| `assets/logo-cream.svg` / `.png` | Logo para fondos oscuros |
| `assets/forhuman-navy.svg` / `-cream.svg` | Logo forHuman |
| `assets/fonts/` | Fuentes (SIL Open Font License) |
