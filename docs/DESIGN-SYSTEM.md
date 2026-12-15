# Catflow Design

## Marca Catflow
Gatito con lentes de sol, estilo garabato en negro y blanco. `public/catflow-asomado.svg` (asomado, icono del menú; `app/icon.svg` es la copia para la pestaña) y `public/catflow-recostado.svg` (echado, para portadas oscuras). No reemplaza al logo de for human.

**Solo uso interno.** Son calcos de dibujos de terceros: no usarlos en webs, presentaciones, redes ni materiales públicos sin permiso de su autor.

## Atomic design
La portada (Overview) tiene un encabezado, los colores de marca y el índice por niveles. El sidebar se pliega a una barra con la marca (el gatito con lentes), un icono por grupo y el acceso a Claude. Se ve **una sección a la vez** (la dirección `#buttons`, `#cards`… se puede compartir).

| Grupo | Páginas |
|---|---|
| — | Overview |
| Foundations | Colors · Typography · Radius · Themes · Motion |
| Atoms | Buttons · Links (`TextButton`, `StrikeLink`, `EmailCopy`) · Inputs (`Input`, `Select`, `SubscribeInput`) · Code (`InlineCode`, `CodeBlock`) · Tags · Highlights · Images (`GlitchImage`) · Loaders (`Loader`, `Skeleton`) |
| Molecules | Headers & stats (`Header`, `DataStat`) · Cards (`LearningCard`, `PromoCard`, `IconCard`, `CardPricing`) · Tabs & steps (`Tabs`, `Steps`, `Note`) · Compare (`CompareTable`) · FAQ (`Faq`) |
| Organisms | Modals (`Modal`, `ApplyForm`) · Footer (`SiteFooter`) |
| Templates | Slides 16:9 |

Para agregar un componente: ponlo en la página que le corresponde en `app/page.tsx`; una página nueva también va en `NAV`.

### Panel de propiedades
En cada página de componente hay un panel tipo Storybook (sin instalar Storybook): vista previa, propiedades que se pueden cambiar o apagar, botón **Reiniciar** y el código resultante. Al crear o cambiar un componente, actualiza sus controles en `app/Stories.tsx`.

## Logos
Vienen de https://team.forhuman.studio/ y están en `public/brand/` (SVG).

| Archivo | Cuándo |
|---|---|
| `forhuman-wordmark-negro.svg` | Logo horizontal sobre blanco o fondos claros |
| `forhuman-wordmark-blanco.svg` | Logo horizontal sobre negro, fondos oscuros o fotos |
| `forhuman-mark-negro.svg` | Símbolo (h en círculo) sobre blanco o claro |
| `forhuman-mark-blanco.svg` | Símbolo sobre oscuro |

Úsalos tal cual: sin estirar, rotar ni cambiar el color. Para diapositivas hay copias con medidas del Figma en `public/slides/logo-*.svg`. Si necesitas PNG, WEBP o JPG, están en esa misma web.

## Color tokens
En la muestra, **haz clic en un color para copiar su hexadecimal** (`#RRGGBB`): aparece "Copiado" (Work Sans light) sobre el color durante 1,6 s. El hex se lee del color real en pantalla, así que siempre coincide con la variable. Componente: `app/Swatch.tsx`.

Tres niveles, todos en `app/globals.css`. Los componentes usan **semantic** o **button tokens**, nunca primitives.

### 1. Primitives
| Escala | Tokens |
|---|---|
| Neutral | `--neutral-0 / 50 / 100 / 200 / 300 / 500 / 600 / 700 / 800 / 900 / 1000` |
| Blue | `--blue-100 #DEE3FB` · `--blue-400 #5B69D1` · `--blue-600 #012EDC` · `--blue-800 #01239F` |
| Yellow | `--yellow-200 #FDF48B` · `--yellow-400 #FFE100` · `--yellow-500 #FFBE00` |

### 2. Semantic
| Grupo | Tokens |
|---|---|
| Base | `--black` texto/fondos oscuros · `--white` fondo de página · `--pure-black`, `--pure-white` |
| Brand | `--blue` principal · `--blue-light` tags · `--blue-hover` · `--blue-active` |
| Presentations | `--yellow` y `--lime` (los habituales) · `--yellow-soft` fondos y títulos |
| Gray | `--gray-800/600/500/300/100` · bordes `--border-subtle`, `--border-dark` |

En web, evita negro y blanco puros en texto y fondo. Las presentaciones sí usan `--pure-black` y `--pure-white`.

### 3. Button tokens
Patrón: `--button-{variant}-{bg|text}[-hover|-active|-disabled]`

| Variant | default | hover | active | disabled (fondo / texto) |
|---|---|---|---|---|
| primary | blue-600 | blue-400 | blue-800 | blue-100 / blue-400 |
| dark | neutral-900 | neutral-800 | neutral-1000 | neutral-300 / neutral-600 |
| light | neutral-50 | neutral-200 | neutral-300 | neutral-100 / neutral-500 |
| outline | transparente | blanco 10 % | blanco 20 % | transparente / neutral-500 |
| text button (color) | blue-600 | blue-400 | blue-800 | — |

Focus (teclado): borde de 2px `--button-focus-ring`. En `.theme-sessions`, primary pasa a negro automáticamente.

**Tema oscuro** (`data-theme="dark"` en `<html>` o en un contenedor): `--background` negro, `--foreground` blanco, `--surface #161616`, `--border-subtle` blanco 14 %, y el acento `--accent` pasa de azul a `--lime`. Usa los alias `--background/--foreground/--surface/--accent` en vez de `--black/--white` para que se adapte.

**Resaltado de texto:** `<span className="shs-ios-select-lime">frase</span>` (fondo lima suave, barras laterales y dos puntos, estilo selección de iOS).

**Tema Sessions** (`.theme-sessions`): amarillo `#FFE100`, amarillo suave `#FDF48B`, y el azul se vuelve negro.

## Typography
| Uso | Fuente | Variable | Receta |
|---|---|---|---|
| Títulos | Manrope 400 | `--font-display` | `letter-spacing: -0.03em`, line-height 1.05–1.1 |
| Texto | Work Sans 300/400/500/600 | `--font-body` | ver la escala de abajo |
| Etiquetas / fechas | Inconsolata 600 | `--font-mono` | 13px, MAYÚSCULAS, `letter-spacing: 0.1em` |
| Acentos a mano | Reenie Beanie | `--font-accent` | 22–52px, rotado −3° a −6°, en azul o amarillo |

### Títulos
Manrope 400, `letter-spacing: -0.03em`.

| Clase | Variable | Tamaño (px) | Interlineado | Para |
|---|---|---|---|---|
| `.shs-h1` | `--text-h1` | 40–64 | 1.05 | Título de portada. Uno por página. |
| `.shs-h2` | `--text-h2` | 32–48 | 1.1 | Título de sección. |
| `.shs-h3` | `--text-h3` | 26–32 | 1.15 | Subsección. |
| `.shs-h4` | `--text-h4` | 22–28 | 1.15 | Título de tarjeta o modal. |
| `.shs-h5` | `--text-h5` | 20–24 | 1.2 | Tarjeta pequeña. |
| `.shs-h6` | `--text-h6` | 18 | 1.25 | Título de lista o grupo. |

### Texto (párrafos)
Work Sans 300; en `xs` y `xxs` sube a 400 para que se lea.

| Clase | Variable | Tamaño (px) | Interlineado | Para |
|---|---|---|---|---|
| `.shs-text-lg` | `--text-lg` | 18–24 | 1.35 | Entradilla bajo un título. |
| `.shs-text-md` | `--text-md` | 18 | 1.5 | Párrafo destacado o de lectura larga. |
| `.shs-text-sm` | `--text-sm` | 16 | 1.5 | Párrafo normal. El de siempre. |
| `.shs-text-xs` | `--text-xs` | 14 | 1.45 | Notas, ayudas y tarjetas compactas. |
| `.shs-text-xxs` | `--text-xxs` | 12 | 1.4 | Letra pequeña. Nunca para párrafos largos. |

El tamaño es visual: la etiqueta HTML sigue el orden de la página (`<h2 className="shs-h4">` es válido).

## Radius
`--radius-sm 4px` (tags) · `--radius-md 16px` (tarjetas) · `--radius-full 999px` (botones). Tarjetas de foto: 24px.

## Motion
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

## Components
- **PrincipalButton** — `variant`: `primary` (azul), `dark`, `light`, `outline`. Estados: default, hover, active, focus, disabled. Al pasar el mouse: aparece un punto amarillo, la flecha se esconde, un haz de luz sigue el cursor (GSAP). `withArrow`, `glowColor`, `glowBlend`, `loopAnimation` (`off | mobile | tablet | desktop`, orbita sola en táctil). Escala 0.97 al presionar.
- **TextButton** — enlace azul con subrayado que crece y flecha que se mueve 4px.
- **Tag** — `primary` (azul claro) o `inverse` (translúcido sobre oscuro).
- **Header** — kicker opcional + título + subtítulo; `align: center | left`. **DataStat** — cifra grande + etiqueta.
- **LearningCard** (antes `CardAprendizaje`, que sigue funcionando) — número grande, etiqueta, título, texto, foto opcional (`media`).
- **CardPricing** — `blue | dark`, precio, precio tachado, CTA y lista de beneficios.
- **PromoCard** — `yellow | dark | blue | light | outline`, con nota manuscrita y enlace.
- **Loader**, **Skeleton**, **DuotoneFilter**.

## Slides
Presentaciones de forHuman. Lienzo **1920 × 1080** (16:9). Muestras en la sección "Slides 16:9" de la página (`app/SlidesShowcase.tsx`).

### Regla fija: cabecera
**Todas** las diapositivas llevan arriba **for human** (izquierda) y la **fecha** (derecha). Sin excepciones, incluida la portada.

| Elemento | Posición | Estilo |
|---|---|---|
| Logo for human | x 64, y 67 · 181 × 33 | blanco sobre oscuro o foto, negro sobre amarillo |
| Fecha | derecha con margen 64, y 64 | Work Sans 400 32px, tracking -1.6, opacidad 72 %. En el ejemplo es el año (`2026`) |

Sobre diapositivas de dos mitades, cada lado de la cabecera toma el color que contrasta con su fondo.

### Cover (portada)
- Fondo `--pure-black`. Foto a la derecha: x 1014, 906 × 1080, con garabatos amarillos.
- Título a la izquierda (x 114), en dos tamaños: la entrada en Manrope 400 102px y las **palabras clave** en Manrope 700 208px, interlineado apretado. Color `--white`.
- Línea fina en y 993 y debajo el pie: nombre del evento y día (`CODEON 2026 · 17.10`) repetido en 3 grupos, Inconsolata 300 32px, color `#FEFC07`.
- El ejemplo de Figma pone arriba `sessions.forhuman.studio` e insignia IAF; la regla fija los reemplaza por for human y la fecha.

### Speaker (quién dicta la charla)
Una diapositiva por persona, partida en dos:

| Mitad | Contenido |
|---|---|
| Izquierda (847px) | Foto a sangre con garabatos amarillos y el **nombre corto** gigante abajo (Manrope 500 300px, `--yellow-soft`) |
| Derecha (1073px, fondo `--yellow-soft`) | `[HOST]` + nombre completo (Inconsolata 24px, columna de 180px) · una **frase de la persona** (Manrope 500 80px) · comillas grandes abajo a la derecha |

A 300px el nombre corto cabe con unas 3–4 letras; si es más largo, baja el tamaño hasta que no pase de la mitad izquierda.

Para presentarla: nombre corto para recordarla, nombre completo como dato y una sola frase suya. Sin lista de cargos. Si hay dos ponentes, van una tras otra.

### Resto de diapositivas
| Tipo | Fondo | Qué lleva |
|---|---|---|
| Hook | negro | Frase provocadora 120px + pregunta corta 80px |
| Reveal | frase anterior desenfocada | Vidrio roto y círculo `--yellow` con la respuesta |
| Agenda | negro | Un bloque por fila, 120px, con `[BLOQUE n]` |
| Section | `--yellow-soft` | Nombre del bloque 180px + subtítulo 80px |
| Content | negro | Título 120px y máximo 3 puntos con asterisco `--lime` |
| Summary | `--yellow-soft` | Una línea por bloque: palabra + idea |
| Activity | `--yellow-soft` | "AHORA USTEDES" + frases para completar |
| Group photo | `--yellow-soft` | Pregunta grande con una palabra subrayada |
| Follow us | negro | Redes, QR y fotos |

**Orden:** Cover → Hook → Reveal → Speakers → Agenda → (Section + Content) por bloque → Summary → Activity → Group photo → Follow us.

Colores: `--pure-black`, `--yellow-soft`, y `--yellow` / `--lime` para acentos. Fuentes: Manrope (títulos), Work Sans (listas y fecha), Inconsolata (etiquetas).
Medidas completas y plantillas de Figma: [`.claude/skills/presentaciones-forhuman/SKILL.md`](../.claude/skills/presentaciones-forhuman/SKILL.md).

## De Human Sessions
Portados de [forhuman-sessions](https://github.com/fiorellacisneros/forhuman-sessions) y pasados a los tokens.

### Modal
```tsx
<Modal open={open} onClose={() => setOpen(false)} variant="dark" kicker="[Postula]" title="¿Tienes algo que contar?" subtitle="…">
  {/* contenido */}
</Modal>
```
| Variant | Fondo | Para |
|---|---|---|
| `light` | `--white` | listas e información (p. ej. redes de ponentes) |
| `dark` | `--black`, texto `--yellow-soft` | formularios |
| `success` | `--yellow-soft` | confirmación o agradecimiento |

#### Modal de postulación (`dark` + `ApplyForm`)
```tsx
<Modal open={open} onClose={close} variant="dark" kicker="[Postula]" title="¿Tienes algo que contar?" subtitle="…">
  <ApplyForm onSubmit={async (data) => { /* enviar; lanzar Error si falla */ }} />
</Modal>
```
| Parte | Regla |
|---|---|
| Kicker | corto, entre corchetes, `--gray-300` |
| Título y texto | qué se pide y qué pasa después, `--yellow-soft` |
| Opciones | píldoras “Quiero ser speaker” / “Tengo una propuesta”; la elegida va rellena y cambia la última pregunta |
| Campos | Nombre, Correo, Instagram o LinkedIn (opcional), texto largo; etiqueta arriba, borde amarillo suave, más fuerte al enfocar |
| Botón | uno solo, `light`; al enviar dice “Enviando...” |
| Error | texto `--error-on-dark` bajo el botón |
| Éxito | la ventana pasa a `success` (“Gracias totales” subrayado) con botón “Volver al sitio” |

`ApplyForm` **no guarda nada por sí solo**: `onSubmit` recibe `{ tipo, nombre, correo, enlace, propuesta }`. Trae un campo trampa contra bots. `inline` dibuja el modal dentro de la página (solo para documentar).

Se cierra con ✕, Esc o clic fuera. Fondo oscurecido y desenfocado. Entra con `shs-app-window` (0.32s) y sale en 0.22s. Una sola acción principal por modal.

### GlitchImage
`<GlitchImage src="…" alt="…" />`. Al pasar el mouse o tocar, 3–6 franjas se desplazan en 6 cuadros de 60ms. Sin zoom ni filtros; se desactiva con `prefers-reduced-motion`. Para fotos de personas; no abusar.

### IconCard
`icon` (`zap | layers | shield | link | globe`), `kicker`, `title`, `text`, `linkLabel`, `href`. Sube 8px al pasar el mouse. Los enlaces externos abren en otra pestaña.

### Faq
`<Faq items={[{ q, a }]} />`. Las filas entran una tras otra, las no señaladas bajan a 30 %, la pregunta abierta se mueve 10px y el + gira a ×. Solo una abierta a la vez.

### SiteFooter y EmailCopy
`<SiteFooter />` acepta `columns`, `email`, `logo` y `children` (p. ej. suscripción). El contenido baja a su sitio al hacer scroll, los enlaces (`StrikeLink`) se tachan en `--lime` y cierra con el logo a todo lo ancho (`public/logo-forhuman-footer.svg`). `EmailCopy` muestra un sobre al pasar el mouse y copia el correo al hacer clic.

La parte de servidor (guardar suscripciones y postulaciones) no se portó. Para poner la suscripción en el footer: `<SiteFooter><SubscribeInput onSubscribe={…} /></SiteFooter>`.

### Input y Select
```tsx
<Input label="Nombre" placeholder="Peter Parker" />
<Select label="¿Qué quieres crear?" options={["Presentación", "Web"]} value={valor} onChange={setValor} />
```
Píldora de 44px con fondo `--input-bg`; al enfocar, borde `--blue` y halo `--blue-light`. `Select` reemplaza al desplegable del sistema: la opción elegida va en `--blue-light` con ✓; se maneja con flechas, Enter y Esc. Sin `label` visible, pasa `aria-label` (`Input`) o `ariaLabel` (`Select`). No usar el `<select>` nativo.

### SubscribeInput
`<SubscribeInput onSubscribe={async (email) => …} />`. Píldora `--input-bg` con el botón `dark` dentro, para fondos oscuros. Mientras se escribe muestra un icono `--success` / `--error`. Estados: vacío, escribiendo, foco (borde lima), enviando (`...`), listo y error. **No guarda nada por sí solo:** `onSubscribe` debe enviar el correo y lanzar un error si falla. Props: `label`, `placeholder`, `buttonLabel`, `successText`.

### StrikeLink
`<StrikeLink href="…">Instagram</StrikeLink>`. Manrope 22px blanco; al pasar el mouse o enfocar, una línea `--lime` de 2px lo tacha de izquierda a derecha (0.25s). Solo sobre fondo oscuro. Los enlaces externos abren en otra pestaña.

## De flowmcp
Salieron de la landing de flowmcp (forhuman-lab): una guía de instalación por pasos y la historia del problema. Se pasaron a los tokens y sin texto propio de ese proyecto, para reutilizarlos en cualquier guía.

### InlineCode y CodeBlock
```tsx
<p>Escribe <InlineCode>flowmcp connect acme</InlineCode> y presiona Enter.</p>
<CodeBlock>npm install -g @forhuman/flowmcp</CodeBlock>
```
`InlineCode` es una cajita gris (`--gray-100`, borde `--border-subtle`) que hereda el tamaño del párrafo. `CodeBlock` muestra un comando en Inconsolata 13px dentro de una caja gris con botón **Copiar** (`dark`); al copiar, el botón pasa a `--yellow` y dice “Copiado ✓” 1,6 s. Copia exactamente el texto que se ve, así que escribe solo lo que se pueda pegar tal cual (sin `//` comentarios ni `$`). Props: `copyLabel`, `copiedLabel`, `ariaLabel` para otro idioma.

### Tabs
```tsx
<Tabs items={[{ id: "cursor", label: "Cursor", icon: <Logo /> }]} value={app} onChange={setApp} ariaLabel="Elige tu app" />
```
Píldoras dentro de una barra `--gray-100`. **Animación:** una píldora `--pure-white` con sombra suave se desliza hasta la pestaña elegida (0,35 s, curva `--ease-standard`, solo `transform`, ancho y alto) y el texto activo pasa a negrita y negro (0,2 s). Es la misma animación del selector forHuman / Summer Camp del menú lateral. La primera vez se pinta ya en su sitio, sin deslizar; con "reducir movimiento" activado en el sistema, no se anima. Si cambia el ancho de la barra, la píldora se reajusta sola. Clases: `.shs-tabs`, `.shs-tabs-pill`, `.shs-tab`; si haces tus propias pestañas, copia esas tres y la misma transición. Úsalas para elegir **una** opción que cambia el contenido de abajo; no para navegar entre páginas. Con 5 pestañas o menos cabe en una fila; si no, baja a la siguiente.

### Steps
```tsx
<Steps items={[
  { title: "Instala la herramienta.", body: "Abre la Terminal y pega esto.", code: "npm install -g …" },
  { title: "Pruébalo.", body: "…", code: "…", note: "Si falla, corre esto para ver por qué." },
]} />
```
Una tarjeta por paso con círculo numerado (`--blue`) y una línea `--blue-light` que las une. Cada paso lleva título, texto corto (qué hacer y por qué), una línea fina y el comando con **Copiar**; `note` es una ayuda más suave debajo. Entran una tras otra (0.05s de diferencia). Reglas: un solo comando por paso, el título es una orden (“Instala…”, “Conecta…”), y 5 pasos como máximo. Al cambiar de pestaña, vuelve a montar `Steps` con una `key` para que reanime.

### Note
`<Note label="¿Qué es un MCP?">Es un complemento…</Note>`. Línea fina arriba, pregunta en negrita y respuesta. Cierra una sección para aclarar un término; una por sección.

### CompareTable
```tsx
<CompareTable
  heading="Un día con 2 clientes"
  beforeLabel="Sin flowmcp"
  afterLabel="Con flowmcp"
  rows={[{ kicker: "9:00", title: "Empiezas con el cliente A", before: "…", after: "…" }]}
/>
```
Cuenta un problema como historia: cada fila es un momento (`kicker` azul + `title`) y dos columnas, **antes** en gris y **después** en negro. Líneas finas entre filas y encabezado en `--gray-100`. Tres filas es lo ideal. Cuenta los hechos tal cual y no inventes cifras. En pantallas angostas las columnas se apilan.

## Rules
- Los componentes usan estilos en línea con `var(--…)`: no hay colores sueltos. Si necesitas un color nuevo, agrégalo como variable en `:root`.
- Prefijo `shs-` en clases heredadas de superHuman School; se mantiene para no romper proyectos existentes.
- Botones en móvil: 16px (regla en `globals.css`).
