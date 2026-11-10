import {
  PrincipalButton, TextButton, Tag, Header, DataStat, CardAprendizaje,
  CardPricing, PromoCard, Loader, Skeleton,
} from "@/components/design-system";

const COLORS = [
  { name: "black", value: "#0D0D0D", use: "Texto y fondos oscuros" },
  { name: "white", value: "#F7F7F7", use: "Fondo de página" },
  { name: "yellow", value: "#FFBE00", use: "Acento, precios, detalles" },
  { name: "blue", value: "#012EDC", use: "Color principal" },
  { name: "blue-light", value: "#DEE3FB", use: "Fondos de tags" },
  { name: "blue-hover", value: "#5B69D1", use: "Hover del azul" },
  { name: "gray-800", value: "#262626", use: "Neutro oscuro" },
  { name: "gray-600", value: "#595959", use: "Neutro medio" },
  { name: "gray-500", value: "#919191", use: "Texto secundario" },
  { name: "gray-300", value: "#CCCCCC", use: "Bordes" },
  { name: "gray-100", value: "#F4F4F4", use: "Fondos suaves" },
];

const label = { font: "600 13px/1 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase" as const };

function Section({ title, children, dark }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <section style={{ padding: "64px clamp(16px, 5vw, 64px)", background: dark ? "var(--black)" : undefined, color: dark ? "var(--white)" : undefined }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
        <span style={{ ...label, opacity: 0.6 }}>[{title}]</span>
        {children}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main>
      <Section title="forHuman Design System">
        <Header align="left" kicker="v0.1" title="Un punto de partida, no una hoja en blanco." subtitle="Colores, tipografías, botones, tarjetas y animaciones listos para copiar a un proyecto nuevo." />
      </Section>

      <Section title="Colores">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
          {COLORS.map((c) => (
            <div key={c.name} style={{ borderRadius: 16, overflow: "hidden", boxShadow: "inset 0 0 0 1px var(--border-subtle)" }}>
              <div style={{ height: 88, background: `var(--${c.name})` }} />
              <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 4, background: "var(--pure-white)" }}>
                <span style={{ font: "600 14px/1 'Work Sans',sans-serif" }}>--{c.name}</span>
                <span style={{ font: "400 13px/1 var(--font-mono), monospace" }}>{c.value}</span>
                <span style={{ font: "300 13px/1.3 'Work Sans',sans-serif", color: "var(--gray-600)" }}>{c.use}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tipografías">
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div><span style={label}>Manrope · títulos</span><div style={{ font: "400 clamp(36px, 7vw, 64px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }}>Construye sin código.</div></div>
          <div><span style={label}>Work Sans · texto (300 / 400 / 500 / 600)</span><div style={{ font: "300 24px/1.3 var(--font-body)" }}>Aprende a crear sitios profesionales con tus propias manos.</div></div>
          <div><span style={label}>Inconsolata · etiquetas y fechas</span><div style={{ font: "600 16px/1 var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Vie 16 oct · 6:15 pm</div></div>
          <div><span style={label}>Reenie Beanie · acentos a mano</span><div style={{ font: "400 44px/1 var(--font-accent)", color: "var(--blue)", transform: "rotate(-3deg)", transformOrigin: "left" }}>¡y sumando!</div></div>
        </div>
      </Section>

      <Section title="Botones">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <PrincipalButton variant="primary">Primary</PrincipalButton>
          <PrincipalButton variant="dark">Dark</PrincipalButton>
          <PrincipalButton variant="light" style={{ boxShadow: "inset 0 0 0 1px var(--border-subtle)" }}>Light</PrincipalButton>
          <PrincipalButton variant="primary" withArrow={false}>Sin flecha</PrincipalButton>
          <TextButton href="#">Botón de texto</TextButton>
        </div>
        <div style={{ background: "var(--black)", padding: 24, borderRadius: 16 }}>
          <PrincipalButton variant="outline">Outline (sobre fondo oscuro)</PrincipalButton>
        </div>
      </Section>

      <Section title="Tags, encabezados y cifras">
        <div style={{ display: "flex", gap: 12 }}><Tag>Disponible</Tag><Tag variant="inverse" style={{ background: "var(--black)" }}>Inverse</Tag></div>
        <div style={{ display: "flex", gap: 64, flexWrap: "wrap" }}><DataStat value="+200" label="Builders graduados" /><DataStat value="100%" label="Estudiantes practicando" /></div>
      </Section>

      <Section title="Tarjetas">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
          <CardAprendizaje />
          <PromoCard variant="yellow" />
          <PromoCard variant="dark" />
          <PromoCard variant="outline" />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}><CardPricing /><CardPricing variant="dark" /></div>
      </Section>

      <Section title="Animaciones" dark>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}><Loader /><span style={label}>Loader</span></div>
          <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 12 }}><Skeleton height={56} /><span style={label}>Skeleton</span></div>
          <div className="shs-app-window" style={{ padding: "20px 28px", borderRadius: 16, background: "var(--white)", color: "var(--black)" }}>Ventana (shs-app-window)</div>
          <span className="shs-ios-select" style={{ font: "400 28px/1.2 var(--font-display)" }}>resaltado iOS</span>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#35c759", animation: "shs-pulse-dot 1.6s ease-in-out infinite" }} />
        </div>
        <div style={{ overflow: "hidden" }} className="shs-marquee-wrap">
          <div className="shs-marquee-track" style={{ display: "flex", gap: 48, width: "max-content", animation: "shs-marquee 20s linear infinite", font: "400 40px/1 var(--font-display)" }}>
            {Array.from({ length: 2 }).flatMap((_, k) => ["by HUMAN", "only HUMAN", "by HUMAN", "only HUMAN"].map((t, i) => <span key={`${k}-${i}`}>{t} ✦</span>))}
          </div>
        </div>
      </Section>
    </main>
  );
}
