import { PrincipalButton, TextButton } from "@/components/design-system";
import { Stories } from "./Stories";
import { SlidesShowcase } from "./SlidesShowcase";
import { Sidebar, type NavGroup } from "./Sidebar";
import { LegalFooter, License } from "./License";
import { HelpModal } from "./HelpModal";
import { Swatch } from "./Swatch";
import "./showcase.css";

const PRIMITIVES = [
  { title: "Neutral", tokens: ["neutral-0", "neutral-50", "neutral-100", "neutral-150", "neutral-200", "neutral-300", "neutral-500", "neutral-600", "neutral-700", "neutral-800", "neutral-900", "neutral-1000"] },
  { title: "Blue", tokens: ["blue-100", "blue-400", "blue-600", "blue-800"] },
  { title: "Yellow · presentations", tokens: ["yellow-200", "yellow-400", "yellow-500"] },
  { title: "Feedback", tokens: ["green-600", "red-600"] },
];

const SEMANTIC = [
  { title: "Base", tokens: ["black", "white", "pure-black", "pure-white"] },
  { title: "Brand", tokens: ["blue", "blue-light", "blue-hover", "blue-active"] },
  { title: "Presentations", tokens: ["yellow", "lime", "yellow-soft"] },
  { title: "Inputs & states", tokens: ["input-bg", "input-text", "success", "error"] },
  { title: "Gray", tokens: ["gray-800", "gray-600", "gray-500", "gray-300", "gray-100"] },
];

/* [nombre, tamaño · interlineado, para qué] — los tamaños viven en app/globals.css */
const HEADINGS = [
  ["h1", "40–64px · 1.05", "Título de portada. Uno por página."],
  ["h2", "32–48px · 1.1", "Título de sección."],
  ["h3", "26–32px · 1.15", "Subsección."],
  ["h4", "22–28px · 1.15", "Título de tarjeta o modal."],
  ["h5", "20–24px · 1.2", "Tarjeta pequeña."],
  ["h6", "18px · 1.25", "Título de lista o grupo."],
];

const TEXT_SIZES = [
  ["lg", "18–24px · 1.35", "Entradilla bajo un título."],
  ["md", "18px · 1.5", "Párrafo destacado o de lectura larga."],
  ["sm", "16px · 1.5", "Párrafo normal. El de siempre."],
  ["xs", "14px · 1.45", "Notas, ayudas y tarjetas compactas."],
  ["xxs", "12px · 1.4", "Letra pequeña. Nunca para párrafos largos."],
];

const VARIANTS = ["primary", "dark", "light", "outline"] as const;
const STATES = ["default", "hover", "active", "focus", "disabled"] as const;

function Swatches({ groups }: { groups: { title: string; tokens: string[] }[] }) {
  return groups.map((group) => (
    <div key={group.title} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <span style={label}>{group.title}</span>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 12 }}>
        {group.tokens.map((t) => (
          <Swatch key={t} token={t} />
        ))}
      </div>
    </div>
  ));
}

const LOGOS = [
  { file: "forhuman-wordmark-negro", name: "Logo horizontal · negro", bg: "var(--pure-white)", wide: true },
  { file: "forhuman-wordmark-blanco", name: "Logo horizontal · blanco", bg: "var(--black)", wide: true },
  { file: "forhuman-mark-negro", name: "Símbolo · negro", bg: "var(--pure-white)", wide: false },
  { file: "forhuman-mark-blanco", name: "Símbolo · blanco", bg: "var(--black)", wide: false },
];

const label = { font: "600 13px/1 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase" as const };

const NAV: NavGroup[] = [
  { items: [{ id: "overview", label: "Overview" }] },
  {
    title: "Foundations",
    about: "Lo básico: de aquí sale todo lo demás.",
    items: [
      { id: "logos", label: "Logos", about: "Logo y símbolo de for human" },
      { id: "colors", label: "Colors", about: "Primitivos y su uso" },
      { id: "typography", label: "Typography", about: "Títulos h1–h6 y párrafos" },
      { id: "radius", label: "Radius", about: "Esquinas redondeadas" },
      { id: "themes", label: "Themes", about: "Claro y oscuro" },
      { id: "motion", label: "Motion", about: "Animaciones base" },
    ],
  },
  {
    title: "Atoms",
    about: "Las piezas más pequeñas.",
    items: [
      { id: "buttons", label: "Buttons", about: "Cuatro variantes y estados" },
      { id: "links", label: "Links", about: "Flecha, tachado y copiar correo" },
      { id: "inputs", label: "Inputs", about: "Campo, lista y suscripción" },
      { id: "code", label: "Code", about: "Comando en línea y con Copiar" },
      { id: "tags", label: "Tags", about: "Etiquetas de estado" },
      { id: "highlights", label: "Highlights", about: "Texto resaltado" },
      { id: "images", label: "Images", about: "Foto con efecto glitch" },
      { id: "loaders", label: "Loaders", about: "Mientras algo carga" },
    ],
  },
  {
    title: "Molecules",
    about: "Piezas combinadas.",
    items: [
      { id: "headers", label: "Headers & stats", about: "Encabezados y cifras" },
      { id: "cards", label: "Cards", about: "Módulo, promo, icono y precio" },
      { id: "steps", label: "Tabs & steps", about: "Pestañas, pasos y nota" },
      { id: "compare", label: "Compare", about: "Sin y con, fila por fila" },
      { id: "faq", label: "FAQ", about: "Preguntas que se abren" },
    ],
  },
  {
    title: "Organisms",
    about: "Secciones completas.",
    items: [
      { id: "modals", label: "Modals", about: "Postulación, gracias y lista" },
      { id: "footer", label: "Footer", about: "Enlaces, correo y logo" },
    ],
  },
  {
    title: "Templates",
    about: "Formatos listos para usar.",
    items: [
      { id: "slides", label: "Slides 16:9", about: "Presentaciones forHuman" },
    ],
  },
  {
    title: "Legal",
    about: "De quién es todo esto y cómo se usa.",
    items: [{ id: "license", label: "Uso de marca y licencia", about: "Propiedad de forHuman" }],
  },
];

function TypeScale({ rows, prefix, sample }: { rows: string[][]; prefix: string; sample: string }) {
  return (
    <div>
      {rows.map(([name, size, use]) => (
        <div key={name} className="ds-type-row">
          <div className="ds-type-meta">
            <code>.{prefix}{name}</code>
            <span>{size}</span>
            <small>{use}</small>
          </div>
          <p className={prefix + name}>{sample}</p>
        </div>
      ))}
    </div>
  );
}

function Section({ id, group, title, description, children }: { id: string; group?: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} className="ds-section">
      <header className="ds-page-head">
        {group && <span style={{ ...label, opacity: 0.6 }}>{group}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}

/* Colores de marca en la portada: fondo y color del texto encima. */
const BRAND = [["blue", "white"], ["yellow", "black"], ["lime", "black"], ["yellow-soft", "black"], ["black", "white"], ["pure-white", "black"]];

/* Portada: qué es, los colores de un vistazo y el índice por niveles. */
function Overview() {
  return (
    <section id="overview" className="ds-section">
      <div className="ds-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ds-hero-art" src="/catflow-recostado.svg" alt="Gatito de Catflow echado con lentes de sol" width={320} height={218} />
        <span className="ds-hero-kicker">forHuman · v0.1</span>
        <h1>Catflow Design</h1>
        <p>Colores, tipografías, componentes y presentaciones listos para empezar un proyecto nuevo.</p>
        <div className="ds-hero-actions">
          <HelpModal />
          <TextButton href="#colors" style={{ fontSize: 16 }}>Ver colores</TextButton>
        </div>
      </div>

      <div className="ds-palette">
        {BRAND.map(([bg, text]) => (
          <a key={bg} href="#colors" className="ds-chip" style={{ background: `var(--${bg})`, color: `var(--${text})` }}>
            --{bg}
          </a>
        ))}
      </div>

      {NAV.filter((g) => g.title).map((g, i) => (
        <div key={g.title} className="ds-level">
          <header>
            <span>0{i + 1}</span>
            <h2>{g.title}</h2>
            <p>{g.about}</p>
          </header>
          <div className="ds-tiles">
            {g.items.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="ds-tile">
                <strong>{item.label}</strong>
                <small>{item.about}</small>
              </a>
            ))}
          </div>
        </div>
      ))}

      <LegalFooter />
    </section>
  );
}

export default function Page() {
  return (
    <div className="ds-layout">
      <Sidebar groups={NAV} />
      <main>
        <Overview />

        <Section id="logos" group="Foundations" title="Logos" description="El logo horizontal y el símbolo de for human, en negro y en blanco.">
          <div className="ds-logo-grid">
            {LOGOS.map((l) => (
              <figure key={l.file} className={"ds-logo-card" + (l.wide ? " is-wide" : "")}>
                <div className="ds-logo-stage" style={{ background: l.bg }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/brand/${l.file}.svg`} alt={l.name} />
                </div>
                <figcaption>
                  <strong>{l.name}</strong>
                  <a href={`/brand/${l.file}.svg`} download>Descargar SVG</a>
                </figcaption>
              </figure>
            ))}
          </div>
          <ul className="ds-rules">
            <li>Negro sobre fondo blanco o claro; blanco sobre fondo negro, oscuro o fotos.</li>
            <li>Úsalo tal cual: no lo estires, no lo rotes y no le cambies el color.</li>
            <li>El símbolo (la &quot;h&quot; en círculo) va donde no cabe el logo horizontal: avatares, íconos, pestañas.</li>
          </ul>
        </Section>

        <Section id="colors" group="Foundations" title="Colors" description="Primitives son los colores crudos; semantic dice para qué se usa cada uno. Haz clic en un color para copiar su hexadecimal.">
          <Swatches groups={PRIMITIVES.map((g) => ({ ...g, title: `Primitives · ${g.title}` }))} />
          <Swatches groups={SEMANTIC.map((g) => ({ ...g, title: `Semantic · ${g.title}` }))} />
        </Section>

        <Section id="typography" group="Foundations" title="Typography" description="Títulos y texto, cada uno con sus tamaños.">
          <div className="ds-block">
            <h2 className="shs-h4">Títulos</h2>
            <span style={label}>Manrope 400</span>
            <TypeScale rows={HEADINGS} prefix="shs-" sample="Construye sin código" />
          </div>
          <div className="ds-block">
            <h2 className="shs-h4">Texto (párrafos)</h2>
            <span style={label}>Work Sans 300 · en xs y xxs, 400</span>
            <TypeScale rows={TEXT_SIZES} prefix="shs-text-" sample="Aprende a crear sitios profesionales con tus propias manos." />
          </div>
          <div className="ds-block">
            <h2 className="shs-h4">Detalles</h2>
            <div><span style={label}>Inconsolata · etiquetas y fechas</span><div style={{ font: "600 16px/1 var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 10 }}>Vie 16 oct · 6:15 pm</div></div>
            <div><span style={label}>Reenie Beanie · acentos a mano</span><div style={{ font: "400 44px/1 var(--font-accent)", color: "var(--blue)", transform: "rotate(-3deg)", transformOrigin: "left" }}>¡y sumando!</div></div>
          </div>
        </Section>

        <Section id="radius" group="Foundations" title="Radius" description="Qué tan redondeadas son las esquinas.">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            {[["radius-sm", "4px · tags"], ["radius-md", "16px · cards"], ["radius-full", "999px · buttons"]].map(([t, use]) => (
              <div key={t} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ width: 120, height: 80, background: "var(--blue-light)", border: "1px solid var(--blue)", borderRadius: `var(--${t})` }} />
                <span style={{ font: "400 13px/1.4 var(--font-mono), monospace" }}>--{t}<br />{use}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="themes" group="Foundations" title="Themes" description="El tema oscuro cambia los colores solo.">
          <div data-theme="dark" style={{ background: "var(--background)", color: "var(--foreground)", borderRadius: 16, padding: 32, display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ font: "400 32px/1.3 var(--font-display)" }}>Esto es <span className="shs-ios-select-lime">only HUMAN</span></span>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border-subtle)", borderRadius: 16, padding: 20, font: "300 16px/1.4 var(--font-body)" }}>
              Tarjeta con <strong style={{ color: "var(--accent)" }}>acento lima</strong>.
            </div>
          </div>
        </Section>

        <Section id="motion" group="Foundations" title="Motion" description="Animaciones de base.">
          <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 32, borderRadius: 16, overflow: "hidden", background: "var(--black)", color: "var(--white)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
              <div className="shs-app-window" style={{ padding: "20px 28px", borderRadius: 16, background: "var(--white)", color: "var(--black)" }}>Ventana (shs-app-window)</div>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#35c759", animation: "shs-pulse-dot 1.6s ease-in-out infinite" }} />
            </div>
            <div style={{ overflow: "hidden" }} className="shs-marquee-wrap">
              <div className="shs-marquee-track" style={{ display: "flex", gap: 48, width: "max-content", animation: "shs-marquee 20s linear infinite", font: "400 40px/1 var(--font-display)" }}>
                {Array.from({ length: 2 }).flatMap((_, k) => ["by HUMAN", "only HUMAN", "by HUMAN", "only HUMAN"].map((t, i) => <span key={`${k}-${i}`}>{t} ✦</span>))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="buttons" group="Atoms" title="Buttons" description="Cuatro variantes con todos sus estados.">
          <Stories id="buttons" />
          <h3 style={{ ...label, margin: 0 }}>Todos los estados</h3>
          {VARIANTS.map((v) => (
            <div key={v} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={label}>{v}</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 24, borderRadius: 16, background: v === "outline" ? "var(--black)" : "var(--pure-white)", color: v === "outline" ? "var(--white)" : undefined }}>
                {STATES.map((state) => (
                  <div key={state} style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                    <PrincipalButton variant={v} data-state={state} disabled={state === "disabled"}>Button</PrincipalButton>
                    <span style={{ ...label, opacity: 0.6 }}>{state}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section id="links" group="Atoms" title="Links" description="Tres formas de enlazar.">
          <Stories id="links" />
        </Section>

        <Section id="inputs" group="Atoms" title="Inputs" description="Campos en píldora y lista desplegable. La suscripción es una demo: no envía nada.">
          <Stories id="inputs" />
        </Section>

        <Section id="code" group="Atoms" title="Code" description="Un comando dentro de un párrafo o en su propia caja, con botón para copiarlo.">
          <Stories id="code" />
        </Section>

        <Section id="tags" group="Atoms" title="Tags" description="Etiquetas cortas de estado.">
          <Stories id="tags" />
        </Section>

        <Section id="highlights" group="Atoms" title="Highlights" description="Resaltados de texto, estilo selección de iPhone.">
          <Stories id="highlights" />
        </Section>

        <Section id="images" group="Atoms" title="Images" description="Efecto glitch: pasa el mouse o toca la foto.">
          <Stories id="images" />
        </Section>

        <Section id="loaders" group="Atoms" title="Loaders" description="Mientras algo carga.">
          <Stories id="loaders" />
        </Section>

        <Section id="headers" group="Molecules" title="Headers & stats" description="Encabezados de sección y cifras.">
          <Stories id="headers" />
        </Section>

        <Section id="cards" group="Molecules" title="Cards" description="Para módulos, promociones, enlaces y precios.">
          <Stories id="cards" />
        </Section>

        <Section id="steps" group="Molecules" title="Tabs & steps" description="Elige una opción y sigue la guía paso a paso. La píldora de Tabs se desliza hasta la pestaña activa, igual que el selector del menú. Usa Tabs + Steps juntos para un setup por herramienta.">
          <Stories id="steps" />
        </Section>

        <Section id="compare" group="Molecules" title="Compare" description="Cuenta un problema en filas: qué pasa sin tu producto y qué pasa con él.">
          <Stories id="compare" />
        </Section>

        <Section id="faq" group="Molecules" title="FAQ" description="Preguntas que se abren de una en una.">
          <Stories id="faq" />
        </Section>

        <Section id="modals" group="Organisms" title="Modals" description="Ventanas emergentes en tres estilos.">
          <Stories id="modals" />
        </Section>

        <Section id="footer" group="Organisms" title="Footer" description="Baja despacio y pasa el mouse por los enlaces.">
          <Stories id="footer" />
        </Section>

        <Section id="slides" group="Templates" title="Slides 16:9" description="Todas llevan for human y la fecha arriba.">
          <SlidesShowcase />
        </Section>
        <Section id="license" group="Legal" title="Uso de marca y licencia" description="© 2026 forHuman. Todos los derechos reservados.">
          <License />
        </Section>
      </main>
    </div>
  );
}
