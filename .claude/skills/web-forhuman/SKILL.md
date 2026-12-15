---
name: web-forhuman
description: Crea webs, landings y páginas de forHuman con el design system Catflow Design (colores, tipografías, botones, tarjetas, animaciones). Úsala cuando pidan hacer una web o sección con la marca. Para diapositivas usa presentaciones-forhuman.
---

# Web con Catflow Design

Quien la usa suele ser no desarrolladora: explica simple y sin jerga.

El repo del design system es `~/ShipStudio/forhuman-design-system`. Lee `docs/DESIGN-SYSTEM.md` antes de empezar.

## Antes de empezar, pregunta
Qué página es, para quién, qué debe lograr y qué textos e imágenes hay.

## Proyecto nuevo (Next.js con Tailwind 4)
1. Copia `components/design-system/`, `public/beachball.svg`, `app/globals.css` y las fuentes y `<DuotoneFilter />` de `app/layout.tsx`.
2. Instala `framer-motion` y `gsap`.
3. Importa desde `@/components/design-system`.

## Reglas
- Usa los componentes existentes antes de crear otros.
- Usa colores semantic o button tokens; nunca primitives ni códigos sueltos. No inventes colores ni fuentes sin preguntar.
- Fuentes: Manrope (títulos), Work Sans (texto), Inconsolata (etiquetas), Reenie Beanie (acentos).
- Logos: `public/brand/forhuman-wordmark-negro|blanco.svg` (horizontal) y `forhuman-mark-negro|blanco.svg` (símbolo). Negro sobre blanco o claro, blanco sobre negro u oscuro. No los estires ni les cambies el color.
- Tamaños: títulos `.shs-h1`…`.shs-h6`; párrafos `.shs-text-lg|md|sm|xs|xxs` (`sm` es el normal). No inventes otros.
- En web evita negro y blanco puros en texto y fondo.
- Nombres en inglés para componentes, variantes y tokens.
- Respeta `prefers-reduced-motion` y revisa la página en celular.
- Organiza con atomic design: atoms, molecules, organisms, templates.

## Antes de entregar
Corre `npm run typecheck` y `npm run build`, y mira la página en pantalla grande y en celular.
