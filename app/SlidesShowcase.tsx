/* Muestra de diapositivas. Medidas en px del lienzo 1920 × 1080 (ejemplo de Figma). */

const u = (px: number) => `${px / 19.2}cqw`;
const DATE = "2026";

const display = "var(--font-display)";
const body = "var(--font-body)";
const mono = "var(--font-mono), monospace";

function at(left: number, top: number, extra?: React.CSSProperties): React.CSSProperties {
  return { position: "absolute", left: u(left), top: u(top), ...extra };
}

function Img({ name, w, h, style }: { name: string; w: number; h: number; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/slides/${name}.svg`} alt="" style={{ width: u(w), height: u(h), flexShrink: 0, ...style }} />;
}

/* Cabecera fija: "for human" a la izquierda y la fecha a la derecha, en TODAS las diapositivas. */
function SlideHeader({ left, right }: { left: "white" | "black"; right: "white" | "black" }) {
  return (
    <>
      <Img name={left === "white" ? "logo-blanco" : "logo-negro"} w={181} h={33} style={at(64, 67)} />
      <span style={{ position: "absolute", right: u(64), top: u(64), font: `400 ${u(32)}/${u(40)} ${body}`, letterSpacing: u(-1.6), opacity: 0.72, color: right === "white" ? "var(--pure-white)" : "var(--pure-black)" }}>{DATE}</span>
    </>
  );
}

function Slide({ name, bg, header = ["white", "white"], children }: { name: string; bg: string; header?: ["white" | "black", "white" | "black"]; children: React.ReactNode }) {
  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ containerType: "inline-size", aspectRatio: "16 / 9", position: "relative", overflow: "hidden", borderRadius: 12, background: bg }}>
        {children}
        <SlideHeader left={header[0]} right={header[1]} />
      </div>
      <figcaption style={{ font: `600 13px/1 ${mono}`, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.6 }}>{name}</figcaption>
    </figure>
  );
}

function PhotoPlaceholder({ style }: { style: React.CSSProperties }) {
  return (
    <div style={{ position: "absolute", display: "grid", placeItems: "center", background: "var(--neutral-800)", color: "var(--neutral-500)", font: `600 ${u(32)}/1 ${mono}`, ...style }}>[FOTO]</div>
  );
}

const tag = (color: string): React.CSSProperties => ({ position: "absolute", right: u(64), top: u(184), font: `300 ${u(24)}/1.4 ${display}`, color });

export function SlidesShowcase() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: 24 }}>
      <Slide name="Cover" bg="var(--pure-black)">
        <PhotoPlaceholder style={{ left: u(1014), top: 0, width: u(906), height: u(1080) }} />
        <Img name="garabato-5" w={158} h={171} style={at(1230, 600)} />
        <div style={at(114, 400, { color: "var(--white)", whiteSpace: "nowrap" })}>
          <div style={{ font: `400 ${u(102)}/1.08 ${display}`, letterSpacing: u(-6.12) }}>Título de la</div>
          <div style={{ font: `700 ${u(208)}/0.85 ${display}`, letterSpacing: u(-12.48) }}>charla<br />aquí</div>
        </div>
        {/* #fefc07 es el color del pie en el Figma; no es un token */}
        <div style={at(123, 993, { width: u(1673), borderTop: "1px solid #fefc07", paddingTop: u(24), display: "flex", justifyContent: "space-between", font: `300 ${u(32)}/1 ${mono}`, color: "#fefc07" })}>
          {["CODEON 2026", "FINAL EDITION", "FINAL EDITION"].map((t, i) => (
            <span key={i} style={{ width: u(438), display: "flex", justifyContent: "space-between" }}><span>{t}</span><span>17.10</span></span>
          ))}
        </div>
      </Slide>

      <Slide name="Speaker" bg="var(--neutral-900)" header={["white", "black"]}>
        <PhotoPlaceholder style={{ left: 0, top: 0, width: u(847), height: u(1080) }} />
        <Img name="garabato-5" w={158} h={171} style={at(369, 259)} />
        <Img name="garabato-rayitos" w={77} h={98} style={at(450, 150)} />
        <Img name="garabato-3" w={74} h={95} style={at(150, 560)} />
        <span style={at(128, 740, { font: `500 ${u(300)}/1 ${display}`, letterSpacing: u(-15), color: "var(--yellow-soft)" })}>Ana</span>
        <div style={{ position: "absolute", right: 0, top: 0, width: u(1073), height: u(1080), background: "var(--yellow-soft)", color: "var(--pure-black)" }}>
          <div style={at(80, 592, { width: u(180), font: `400 ${u(24)}/1.3 ${mono}` })}>[HOST]<br />Nombre Apellido</div>
          <div style={at(308, 592, { width: u(685), font: `500 ${u(80)}/1 ${display}`, letterSpacing: u(-4) })}>Una frase de la persona que resume su charla...</div>
          <Img name="comillas" w={84} h={74} style={at(909, 926, { transform: "rotate(180deg)" })} />
        </div>
      </Slide>

      <Slide name="Hook" bg="var(--pure-black)">
        <div style={at(80, 420, { width: u(1645), color: "var(--yellow-soft)" })}>
          <div style={{ font: `600 ${u(120)}/0.98 ${display}`, letterSpacing: u(-6) }}>Una afirmación que haga pensar al público.</div>
          <div style={{ font: `300 ${u(80)}/1.2 ${display}`, letterSpacing: u(-2.4), marginTop: u(60) }}>¿Seguros?</div>
        </div>
      </Slide>

      <Slide name="Agenda" bg="var(--pure-black)">
        <div style={at(80, 389, { width: u(1760), color: "var(--yellow-soft)" })}>
          {["Mentalidad", "Posicionamiento", "Acción"].map((t, i) => (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: u(170), borderTop: i ? "1px solid var(--yellow-soft)" : "none" }}>
              <span style={{ font: `600 ${u(120)}/1 ${display}`, letterSpacing: u(-6) }}>{t}</span>
              <span style={{ font: `300 ${u(24)}/1.3 ${mono}` }}>[BLOQUE {i + 1}]</span>
            </div>
          ))}
        </div>
      </Slide>

      <Slide name="Section" bg="var(--yellow-soft)" header={["black", "black"]}>
        <span style={{ position: "absolute", right: u(64), top: u(180), font: `500 ${u(48)}/1 ${mono}`, color: "var(--pure-black)" }}>[BLOQUE 01]</span>
        <div style={at(80, 720, { color: "var(--pure-black)" })}>
          <div style={{ font: `500 ${u(180)}/1 ${display}`, letterSpacing: u(-9) }}>Mentalidad</div>
          <div style={{ font: `500 ${u(80)}/1.2 ${display}`, letterSpacing: u(-4) }}>Cambia cómo te ves</div>
        </div>
      </Slide>

      <Slide name="Content" bg="var(--pure-black)">
        <span style={tag("var(--yellow-soft)")}>[MENTALIDAD]</span>
        <div style={at(120, 220, { font: `600 ${u(120)}/1.1 ${display}`, letterSpacing: u(-6), color: "var(--yellow-soft)" })}>Título de la idea</div>
        <div style={at(120, 543, { width: u(1285) })}>
          {["Primer punto, corto y directo", "Segundo punto", "Tercer punto"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: u(16), padding: `${u(24)} 0`, borderBottom: "1px solid rgba(255,255,255,0.7)", font: `400 ${u(48)}/1.2 ${body}`, color: "var(--pure-white)" }}>
              <Img name="asterisco" w={41} h={36} />{t}
            </div>
          ))}
        </div>
      </Slide>

      <Slide name="Summary" bg="var(--yellow-soft)" header={["black", "black"]}>
        <span style={tag("var(--pure-black)")}>[Resumen]</span>
        <div style={at(64, 250, { color: "var(--pure-black)", whiteSpace: "nowrap" })}>
          <div style={{ font: `300 ${u(56)}/1.4 ${display}` }}>Recuerda:</div>
          {["MENTALIDAD", "POSICIONAMIENTO", "ACCIÓN"].map((t) => (
            <div key={t} style={{ font: `600 ${u(120)}/1.38 ${display}`, letterSpacing: u(-6.6) }}>{t} <span style={{ fontSize: u(48), letterSpacing: u(-2) }}>— idea clave del bloque.</span></div>
          ))}
        </div>
      </Slide>
    </div>
  );
}
