# Guía del design system

## Colores
`--black #0D0D0D` texto/fondos oscuros · `--white #F7F7F7` fondo de página · `--blue #012EDC` principal · `--blue-light #DEE3FB` fondos de tags · `--blue-hover #5B69D1` · `--yellow #FFBE00` acento.
Neutros: `--gray-800/600/500/300/100`. Bordes: `--border-subtle`, `--border-dark`.
Evita negro y blanco puros en texto y fondo (`--pure-black/white` solo para tarjetas sobre `--white`).

**Tema Sessions** (`.theme-sessions`): amarillo `#FFE100`, amarillo suave `#FDF48B`, y el azul se vuelve negro.

## Tipografías
| Uso | Fuente | Variable | Receta |
|---|---|---|---|
| Títulos | Manrope 400 | `--font-display` | `letter-spacing: -0.03em`, line-height 1.05–1.1, `clamp(32px, 7.5vw, 64px)` |
| Texto | Work Sans 300/400/500/600 | `--font-body` | cuerpo 300, 16–24px, line-height 1.3–1.4 |
| Etiquetas / fechas | Inconsolata 600 | `--font-mono` | 13px, MAYÚSCULAS, `letter-spacing: 0.1em` |
| Acentos a mano | Reenie Beanie | `--font-accent` | 22–52px, rotado −3° a −6°, en azul o amarillo |

## Radios
`--radius-sm 4px` (tags) · `--radius-md 16px` (tarjetas) · `--radius-full 999px` (botones). Tarjetas de foto: 24px.

## Movimiento
- Easing de entrada: `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`. Salida: `--ease-in`. Cambios de estado: `--ease-standard`.
- Duraciones: hover 0.25–0.4s, ventanas 0.32s abrir / 0.22s cerrar.
- Siempre respetar `prefers-reduced-motion` (ya está en `globals.css`).

| Animación | Cómo |
|---|---|
| Ventana/modal | clase `shs-app-window` (abre) y `shs-app-window-closing` (cierra) |
| Loader | `<Loader />` (usa `shs-spin`) |
| Skeleton | `<Skeleton height={56} />` (usa `shs-shimmer`) |
| Carrusel infinito | duplicar contenido, `animation: shs-marquee 20s linear infinite` en la pista, clase `shs-marquee-wrap` en el contenedor para pausar en hover |
| Punto "en vivo" | `animation: shs-pulse-dot 1.6s ease-in-out infinite` |
| Resaltado iOS | clase `shs-ios-select` sobre un `<span>` |
| Tarjeta de foto con hover | clases `shs-spk-card` + `shs-spk-info` |

## Componentes
- **PrincipalButton** — `variant`: `primary` (azul), `dark`, `light`, `outline`. Al pasar el mouse: aparece un punto amarillo, la flecha se esconde, un haz de luz sigue el cursor (GSAP). `withArrow`, `glowColor`, `glowBlend`, `loopAnimation` (`off | mobile | tablet | desktop`, orbita sola en táctil). Escala 0.97 al presionar.
- **TextButton** — enlace azul con subrayado que crece y flecha que se mueve 4px.
- **Tag** — `primary` (azul claro) o `inverse` (translúcido sobre oscuro).
- **Header** — kicker opcional + título + subtítulo; `align: center | left`. **DataStat** — cifra grande + etiqueta.
- **CardAprendizaje** — número grande, etiqueta, título, texto, foto opcional (`media`).
- **CardPricing** — `blue | dark`, precio, precio tachado, CTA y lista de beneficios.
- **PromoCard** — `yellow | dark | blue | light | outline`, con nota manuscrita y enlace.
- **Loader**, **Skeleton**, **DuotoneFilter**.

## Reglas
- Los componentes usan estilos en línea con `var(--…)`: no hay colores sueltos. Si necesitas un color nuevo, agrégalo como variable en `:root`.
- Prefijo `shs-` en clases heredadas de superHuman School; se mantiene para no romper proyectos existentes.
- Botones en móvil: 16px (regla en `globals.css`).
