# Catflow Design

Repo de partida. Quien lo usa suele ser **no desarrolladora**: explica simple y sin jerga.

## Al usarlo en un proyecto nuevo
1. Copia `components/design-system/`, `public/beachball.svg`, `app/globals.css` y las fuentes de `app/layout.tsx` (ver README).
2. Instala `framer-motion` y `gsap`.
3. Usa SIEMPRE las variables (`var(--blue)`, etc.) y los componentes; no inventes colores ni fuentes nuevas sin preguntar.
4. Para otra marca, cambia las variables de `:root` o usa una clase de tema (ver `.theme-sessions`).

## Al modificar este repo
- Cada componente nuevo o cambio de token se refleja en `app/page.tsx` (muestra), en sus controles de `app/Stories.tsx` y en `docs/DESIGN-SYSTEM.md`.
- Corre `npm run typecheck` y `npm run build` antes de subir.
