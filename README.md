# Catflow Design

El design system de forHuman para proyectos nuevos: colores, tipografías, botones, tarjetas y animaciones ya listos. Sale de los sitios de superHuman School y Human Sessions.

Corre `npm install && npm run dev` y abre `/` para ver todo en una página de muestra.

## Skills para Claude Code

| Quieres | Skill |
|---|---|
| Una presentación | `presentaciones-forhuman` |
| Una presentación para el Summer Camp | `presentaciones-summercamp` |
| Una web | `web-forhuman` |

Están en `.claude/skills/` y funcionan al abrir Claude Code en esta carpeta. La página de muestra las explica en el botón **Pruébalo con Claude**

### Presentaciones del Summer Camp

Para quienes dan una charla o taller:

1. Descarga este repo y abre Claude Code en la carpeta.
2. Escribe: *"Arma mi presentación del Summer Camp sobre ___"*.
3. Responde las preguntas (tema, tu nombre, tus puntos e imágenes).
4. Recibes un PDF y un HTML para presentar (flechas para avanzar, `f` para pantalla completa).

Las 19 variantes de lámina (texto con imagen, tabla, comparación, pasos, código, etc.) se ven en [`vista-previa.jpg`](.claude/skills/presentaciones-summercamp/vista-previa.jpg).

## Qué incluye

| Qué | Dónde |
|---|---|
| Colores, radios, easing, tema Sessions | `app/globals.css` (`:root` y `.theme-sessions`) |
| Tipografías (Manrope, Work Sans, Inconsolata, Reenie Beanie) | `app/layout.tsx` |
| Animaciones (ventana, loader, skeleton, marquee, pulso, brillo del botón) | `app/globals.css` y `components/design-system/` |
| Botones: `PrincipalButton`, `TextButton` | `components/design-system/` |
| `Tag`, `Header`, `DataStat`, `CardAprendizaje`, `CardPricing`, `PromoCard`, `Loader`, `Skeleton`, `Input`, `Select`, `Modal`, `ApplyForm`, `GlitchImage`, `IconCard`, `Faq`, `EmailCopy`, `SiteFooter`, `InlineCode`, `CodeBlock`, `Tabs`, `Steps`, `Note`, `CompareTable` | `components/design-system/` |
| Fotos en duotono azul con grano | `DuotoneFilter` + clase `.shs-duotone` |

Detalle de cada pieza: [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

## Cómo arrancar un proyecto nuevo

1. Crea el proyecto (Ship Studio o `npx create-next-app`, con Tailwind 4).
2. Instala lo que usan los componentes: `npm i framer-motion gsap`.
3. Copia a tu proyecto:
   - `components/design-system/` completa
   - `public/beachball.svg` (lo usa `Loader`)
   - `public/logo-forhuman-footer.svg` (lo usa `SiteFooter`)
   - el contenido de `app/globals.css` (o pégalo después de `@import "tailwindcss"`)
   - las fuentes y `<DuotoneFilter />` de `app/layout.tsx`
4. Importa: `import { PrincipalButton, Tag } from "@/components/design-system"`.

Si usas Claude Code, dile: *"Copia el design system de ~/ShipStudio/forhuman-design-system a este proyecto"*. `CLAUDE.md` le explica las reglas.

## Cambiar de marca

Todo usa variables CSS (`var(--blue)`, `var(--yellow)`…). Para otra paleta basta cambiarlas en `:root`, o envolver una sección en una clase tipo `.theme-sessions` que las redefina. Los componentes se adaptan solos.
