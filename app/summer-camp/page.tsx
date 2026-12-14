import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import { TextButton } from "@/components/design-system";
import { LegalFooter, License } from "../License";
import { HelpModal } from "../HelpModal";
import { Sidebar, type NavGroup } from "../Sidebar";
import "../showcase.css";
import "./summercamp.css";

const pageTitle = "Summer Camp 2026 · Catflow Design";
const pageDescription = "Colores, logo, tipografía, formas y slides para quienes presentan en el Summer Camp de forHuman, el 19 de diciembre.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: { title: pageTitle, description: pageDescription, url: "/summer-camp", siteName: "Catflow Design", locale: "es_PE", type: "website" },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription },
};

const title = Work_Sans({ subsets: ["latin"], weight: ["500", "800"], variable: "--sc-font-title" });

const NAVY = "#14224a";
const CREAM = "#f6f3e6";

/* [nombre, token, hex, para qué] — los tokens son los de la skill (plantilla/estilos.css). */
const COLORS = [
  ["Azul marino", "--navy", NAVY, "Todo el texto, bordes y sombras."],
  ["Arena", "--cream", CREAM, "Fondo principal y tarjetas."],
  ["Celeste", "--sky", "#9ed3f2", "Portada y cierre."],
  ["Limón", "--lemon", "#e8e52a", "Acentos y fondos puntuales. Nunca como letra sobre claro."],
  ["Lila", "--lilac", "#bdb8ff", "Manchas de esquina y cinta."],
  ["Rosado", "--pink", "#ff8fb8", "Etiquetas y dinámicas."],
  ["Naranja", "--coral", "#ff5b1f", "Separadores y manchas. Solo letra grande."],
  ["Mostaza", "--mustard", "#ffd91a", "Detalles, como el punto de la terminal."],
  ["Blanco", "--white", "#fdfcf7", "Blanco cálido para superficies pequeñas."],
];

function ratio(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(1);
}

const SHAPES: { name: string; use: string; art: React.ReactNode }[] = [
  { name: "Mancha superior", use: "Esquina de arriba a la derecha.", art: <svg width="160" viewBox="0 0 160 100" fill="#bdb8ff"><path d="M0 0H160V58C146 80 122 86 106 72C92 60 74 66 58 52C42 38 18 46 0 22Z" /></svg> },
  { name: "Mancha inferior", use: "Esquina de abajo a la izquierda.", art: <svg width="150" viewBox="0 0 140 90" fill="#e8e52a"><path d="M0 90V46C14 30 36 24 52 38C66 50 84 44 100 56C114 66 128 62 140 70V90Z" /></svg> },
  { name: "Mancha lateral", use: "Esquina de abajo a la derecha.", art: <svg width="100" viewBox="0 0 500 600" fill="#ff5b1f"><path d="M120 80C200 30 300 60 400 20L500 0V600H40C0 480 60 400 40 300C20 200 60 120 120 80Z" /></svg> },
  { name: "Sello", use: "Un dato o llamado corto.", art: <svg width="120" viewBox="0 0 200 200" fill="#e8e52a" stroke={NAVY} strokeWidth="3"><polygon strokeLinejoin="round" points="100,4 117,24 141,12 148,38 175,38 170,64 194,76 178,98 194,120 170,132 175,158 148,162 141,188 117,176 100,196 83,176 59,188 52,162 25,158 30,132 6,120 22,98 6,76 30,64 25,38 52,38 59,12 83,24" /></svg> },
  { name: "Subrayado", use: "Bajo un título.", art: <svg width="180" viewBox="0 0 600 20" fill="none" stroke={NAVY} strokeWidth="9" strokeLinecap="round"><path d="M4 12C80 5 160 16 260 10C360 5 470 14 596 7" /></svg> },
  { name: "Terminal", use: "Frases, agenda y código.", art: <div style={{ width: 160, border: `2px solid ${NAVY}`, borderRadius: 10, overflow: "hidden", boxShadow: `5px 5px 0 ${NAVY}`, background: CREAM }}><div style={{ display: "flex", gap: 5, padding: 8, background: NAVY }}>{["#ff5b1f", "#ffd91a", "#e8e52a"].map((c) => <i key={c} style={{ width: 8, height: 8, borderRadius: 8, background: c }} />)}</div><div style={{ height: 44 }} /></div> },
  { name: "Ticket con cinta", use: "Fotos, citas y dinámicas.", art: <div style={{ position: "relative" }}><div style={{ width: 120, height: 100, background: CREAM, border: `2px solid ${NAVY}`, clipPath: "polygon(0 0,100% 0,100% 94%,88% 98%,72% 93%,52% 98%,32% 93%,12% 98%,0 93%)" }} /><i style={{ position: "absolute", left: 35, top: -10, width: 50, height: 18, background: "#bdb8ff", border: `2px solid ${NAVY}`, transform: "rotate(-5deg)" }} /></div> },
  { name: "Chip", use: "Etiqueta de sección.", art: <span style={{ padding: "6px 18px", border: `2px solid ${NAVY}`, borderRadius: 99, background: "#ff8fb8", color: NAVY, font: "700 13px/1.4 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>Taller</span> },
];

/* Mismo orden que los slides de la plantilla. */
const SLIDES = ["Portada", "Frase gancho", "Ponente", "Índice", "Separador", "Lista", "Texto + imagen", "Imagen + texto", "Imagen completa", "Tabla", "Comparación", "3 pasos", "4 pasos", "Código", "Dato", "Cita", "Galería", "Dinámica", "Cierre"];

const NAV: NavGroup[] = [
  { items: [{ id: "overview", label: "Overview" }] },
  {
    title: "Foundations",
    about: "La marca del evento: de aquí sale todo lo demás.",
    items: [
      { id: "colors", label: "Colors", about: "Tokens, códigos y contraste" },
      { id: "logo", label: "Logo", about: "Claro y oscuro, en SVG y PNG" },
      { id: "typography", label: "Typography", about: "Títulos, texto y etiquetas" },
      { id: "shapes", label: "Shapes", about: "Manchas, sello, terminal y ticket" },
    ],
  },
  {
    title: "Templates",
    about: "Formatos listos para usar.",
    items: [{ id: "slides", label: "Slides 16:9", about: "19 slides para tu charla" }],
  },
  {
    title: "Legal",
    about: "De quién es todo esto y cómo se usa.",
    items: [{ id: "license", label: "Uso de marca y licencia", about: "Propiedad de forHuman" }],
  },
];

function Section({ id, group, title: heading, description, children }: { id: string; group: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} className="ds-section">
      <header className="ds-page-head">
        <span style={{ font: "600 13px/1 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.6 }}>{group}</span>
        <h1>{heading}</h1>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}

export default function SummerCampPage() {
  return (
    <div className={`ds-layout sc ${title.variable}`}>
      <Sidebar groups={NAV} />
      <main>
        <section id="overview" className="ds-section">
          <div className="ds-hero sc-hero">
            <svg className="sc-blob-top" viewBox="0 0 160 100" fill="#bdb8ff" aria-hidden="true"><path d="M0 0H160V58C146 80 122 86 106 72C92 60 74 66 58 52C42 38 18 46 0 22Z" /></svg>
            <svg className="sc-blob-side" viewBox="0 0 500 600" fill="#ff5b1f" aria-hidden="true"><path d="M120 80C200 30 300 60 400 20L500 0V600H40C0 480 60 400 40 300C20 200 60 120 120 80Z" /></svg>
            <svg className="sc-blob-bottom" viewBox="0 0 140 90" fill="#e8e52a" aria-hidden="true"><path d="M0 90V46C14 30 36 24 52 38C66 50 84 44 100 56C114 66 128 62 140 70V90Z" /></svg>
            <span className="ds-hero-kicker">Marca del evento · 19.12.2026</span>
            <h1>Summer Camp</h1>
            <p>Colores, logo, tipografía, formas y slides para quienes presentan en el Summer Camp.</p>
            {/* La misma foto pegada con cinta que usa la web del evento. */}
            <div className="ds-hero-art sc-polaroid">
              <i />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/summercamp/cat.png" alt="Gatito con sombrero y lentes de sol" width={400} height={480} />
            </div>
            <div className="ds-hero-actions">
              <HelpModal />
              <TextButton href="#slides" style={{ fontSize: 16, color: NAVY }}>Ver slides</TextButton>
            </div>
          </div>

              <div className="ds-palette">
            {COLORS.slice(0, 7).map(([, token, hex]) => (
              <a key={hex} href="#colors" className="ds-chip" style={{ background: hex, color: hex === NAVY ? CREAM : NAVY }}>
                {token}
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

        <Section id="colors" group="Foundations" title="Colors" description="El texto va en azul marino sobre los fondos claros, y en arena sobre azul marino.">
          <div className="sc-grid">
            {COLORS.map(([name, token, hex, use]) => {
              const ink = hex === NAVY ? CREAM : NAVY;
              return (
                <div key={hex} className="sc-card">
                  <div style={{ background: hex, color: ink, font: "800 34px/1 var(--sc-font-title), sans-serif" }}>Aa</div>
                  <div>
                    <strong>{name}</strong>
                    <code>{token}</code>
                    <code>{hex.toUpperCase()}</code>
                    <span>{use}</span>
                    <span>Contraste con {hex === NAVY ? "arena" : "azul marino"}: {ratio(hex, ink)}:1</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="logo" group="Foundations" title="Logo" description="Azul marino sobre fondos claros; arena y limón sobre azul marino.">
          <div className="sc-grid">
            {[["logo-navy", CREAM, "Fondo claro"], ["logo-cream", NAVY, "Fondo oscuro"]].map(([file, bg, label]) => (
              <div key={file} className="sc-card">
                <div style={{ background: bg }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/summercamp/${file}.svg`} alt="Logo Summer Camp" width={220} />
                </div>
                <div>
                  <strong>{label}</strong>
                  <span>
                    <a href={`/summercamp/${file}.svg`} download>SVG</a>
                    <a href={`/summercamp/${file}.png`} download>PNG</a>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="typography" group="Foundations" title="Typography" description="Tres fuentes, cada una con un solo trabajo.">
          <div className="sc-type">
            <span style={{ font: "800 56px/0.95 var(--sc-font-title), sans-serif", letterSpacing: "-0.055em", textTransform: "uppercase" }}>Tu idea no necesita oficina.</span>
            <small>Work Sans 800, mayúsculas. Títulos.</small>
          </div>
          <div className="sc-type">
            <span style={{ font: "500 24px/1.35 var(--sc-font-title), sans-serif" }}>Un día en la playa para aprender y crear.</span>
            <small>Work Sans 500. Texto.</small>
          </div>
          <div className="sc-type">
            <span style={{ font: "700 20px/1.3 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>Playa Azul · Asia</span>
            <small>Inconsolata 700, mayúsculas. Etiquetas y fechas.</small>
          </div>
          <div className="sc-type">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/summercamp/logo-navy.svg" alt="Summer Camp en Bagel Fat One" width={180} />
            <small>Bagel Fat One. Solo en el logo.</small>
          </div>
        </Section>

        <Section id="shapes" group="Foundations" title="Shapes" description="Los mismos recursos de la web del evento.">
          <div className="sc-grid">
            {SHAPES.map((s) => (
              <div key={s.name} className="sc-card">
                <div style={{ background: "#9ed3f2" }}>{s.art}</div>
                <div><strong>{s.name}</strong><span>{s.use}</span></div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="slides" group="Templates" title="Slides 16:9" description="19 variantes. Todas llevan el logo del Summer Camp, la fecha y for human arriba.">
          <div className="sc-slides">
            {SLIDES.map((name, i) => (
              <figure key={name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/summercamp/slides/${String(i + 1).padStart(2, "0")}.jpg`} alt={`Slide: ${name}`} width={960} height={540} loading="lazy" />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
        <Section id="license" group="Legal" title="Uso de marca y licencia" description="© 2026 forHuman. Todos los derechos reservados.">
          <License />
        </Section>
      </main>
    </div>
  );
}
