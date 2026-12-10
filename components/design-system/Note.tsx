import { ReactNode } from "react";

/** Nota al pie de una sección: una línea fina arriba y una pregunta en negrita seguida de la respuesta. */
export function Note({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <p
      style={{
        margin: 0,
        paddingTop: 20,
        borderTop: "1px solid var(--border-subtle)",
        font: "400 14px/1.6 var(--font-body), sans-serif",
        color: "var(--gray-600)",
        maxWidth: 760,
      }}
    >
      {label && <strong style={{ color: "var(--black)", fontWeight: 600 }}>{label} </strong>}
      {children}
    </p>
  );
}
