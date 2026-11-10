# forHuman Design System

Punto de partida para proyectos nuevos de forHuman: colores, tipografías, botones, tarjetas y animaciones ya listos. Sale de los sitios de superHuman School y Human Sessions.

Corre `npm install && npm run dev` y abre `/` para ver todo en una página de muestra.

## Qué incluye

| Qué | Dónde |
|---|---|
| Colores, radios, easing, tema Sessions | `app/globals.css` (`:root` y `.theme-sessions`) |
| Tipografías (Manrope, Work Sans, Inconsolata, Reenie Beanie) | `app/layout.tsx` |
| Animaciones (ventana, loader, skeleton, marquee, pulso, brillo del botón) | `app/globals.css` y `components/design-system/` |
| Botones: `PrincipalButton`, `TextButton` | `components/design-system/` |
| `Tag`, `Header`, `DataStat`, `CardAprendizaje`, `CardPricing`, `PromoCard`, `Loader`, `Skeleton` | `components/design-system/` |
| Fotos en duotono azul con grano | `DuotoneFilter` + clase `.shs-duotone` |

Detalle de cada pieza: [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

## Cómo arrancar un proyecto nuevo

1. Crea el proyecto (Ship Studio o `npx create-next-app`, con Tailwind 4).
2. Instala lo que usan los componentes: `npm i framer-motion gsap`.
3. Copia a tu proyecto:
   - `components/design-system/` completa
   - `public/beachball.svg` (lo usa `Loader`)
   - el contenido de `app/globals.css` (o pégalo después de `@import "tailwindcss"`)
   - las fuentes y `<DuotoneFilter />` de `app/layout.tsx`
4. Importa: `import { PrincipalButton, Tag } from "@/components/design-system"`.

Si usas Claude Code, dile: *"Copia el design system de ~/ShipStudio/forhuman-design-system a este proyecto"*. `CLAUDE.md` le explica las reglas.

## Cambiar de marca

Todo usa variables CSS (`var(--blue)`, `var(--yellow)`…). Para otra paleta basta cambiarlas en `:root`, o envolver una sección en una clase tipo `.theme-sessions` que las redefina. Los componentes se adaptan solos.
