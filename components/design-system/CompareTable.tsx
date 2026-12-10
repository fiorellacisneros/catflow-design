import { ReactNode } from "react";

export type CompareRow = {
  /** Etiqueta pequeña azul, p. ej. una hora. */
  kicker?: string;
  title: ReactNode;
  /** Cómo es sin tu producto. */
  before: ReactNode;
  /** Cómo es con tu producto. */
  after: ReactNode;
};

const head = { font: "600 12px/1 var(--font-mono), monospace", letterSpacing: "0.1em", textTransform: "uppercase" as const };

/** Historia en filas: qué pasa en cada momento sin el producto y con el producto. Líneas finas entre filas. */
export function CompareTable({
  heading,
  beforeLabel = "Antes",
  afterLabel = "Ahora",
  rows,
}: {
  /** Título de la primera columna, p. ej. “Un día con 2 clientes”. */
  heading: string;
  beforeLabel?: string;
  afterLabel?: string;
  rows: CompareRow[];
}) {
  return (
    <div style={{ background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", overflow: "hidden", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: "14px 24px", background: "var(--gray-100)", borderBottom: "1px solid var(--border-subtle)" }}>
        <span style={{ ...head, flex: "1 1 150px", color: "var(--gray-500)" }}>{heading}</span>
        <span style={{ ...head, flex: "1 1 190px", color: "var(--gray-500)" }}>{beforeLabel}</span>
        <span style={{ ...head, flex: "1 1 190px", color: "var(--blue)" }}>{afterLabel}</span>
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: "24px 24px", borderTop: i === 0 ? "none" : "1px solid var(--border-subtle)" }}>
          <div style={{ flex: "1 1 150px", display: "flex", flexDirection: "column", gap: 6 }}>
            {row.kicker && <span style={{ font: "600 13px/1 var(--font-mono), monospace", color: "var(--blue)" }}>{row.kicker}</span>}
            <span style={{ font: "400 18px/1.3 var(--font-display), sans-serif", letterSpacing: "-0.01em" }}>{row.title}</span>
          </div>
          <p style={{ flex: "1 1 190px", margin: 0, font: "400 14px/1.6 var(--font-body), sans-serif", color: "var(--gray-600)" }}>{row.before}</p>
          <p style={{ flex: "1 1 190px", margin: 0, font: "400 14px/1.6 var(--font-body), sans-serif", color: "var(--black)" }}>{row.after}</p>
        </div>
      ))}
    </div>
  );
}
