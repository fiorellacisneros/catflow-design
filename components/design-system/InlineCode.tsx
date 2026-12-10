import { ReactNode } from "react";

/** Comando o nombre corto dentro de un párrafo, en una cajita gris: `flowmcp connect`. */
export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code
      style={{
        font: "500 0.85em/1 var(--font-mono), monospace",
        background: "var(--gray-100)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 6,
        padding: "2px 6px",
        color: "var(--black)",
      }}
    >
      {children}
    </code>
  );
}
