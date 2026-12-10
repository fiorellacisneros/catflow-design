"use client";

import { useState } from "react";

/** Un comando en una caja gris con botón para copiarlo. El botón dice “Copiado ✓” 1,6 s. */
export function CodeBlock({
  children,
  copyLabel = "Copiar",
  copiedLabel = "Copiado ✓",
  ariaLabel = "Copiar comando",
}: {
  /** Texto que se muestra y que se copia. */
  children: string;
  copyLabel?: string;
  copiedLabel?: string;
  ariaLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(children).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "var(--gray-100)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 12,
        padding: "10px 10px 10px 16px",
      }}
    >
      <code
        style={{
          flex: 1,
          minWidth: 0,
          font: "400 13px/1.5 var(--font-mono), monospace",
          color: "var(--black)",
          overflowWrap: "anywhere",
          whiteSpace: "pre-wrap",
        }}
      >
        {children}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={ariaLabel}
        style={{
          flexShrink: 0,
          border: 0,
          borderRadius: 8,
          padding: "8px 14px",
          background: copied ? "var(--yellow)" : "var(--button-dark-bg)",
          color: copied ? "var(--black)" : "var(--button-dark-text)",
          font: "600 12px/1 var(--font-body), sans-serif",
          cursor: "pointer",
          transition: "background 0.2s var(--ease-standard), color 0.2s var(--ease-standard)",
        }}
      >
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}
