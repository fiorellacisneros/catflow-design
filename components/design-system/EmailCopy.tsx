"use client";

import { useState } from "react";

/** Correo grande: al pasar el mouse entra un sobre; al hacer clic se copia y rueda a "¡Copiado!". */
export function EmailCopy({ email = "hola@forhuman.studio", compact = false }: { email?: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const size = compact ? 22 : 36;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" className="shs-email" data-compact={compact || undefined} data-copied={copied || undefined} onClick={copy} aria-label={`Copiar ${email}`}>
      <span className="shs-email-icon">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {copied ? <path d="M5 12.5 10 17.5 19 7" /> : <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.5 7l8.5 6 8.5-6" />}
        </svg>
      </span>
      <span className="shs-email-roll">
        <span>{email}</span>
        <span aria-live="polite">{copied ? "¡Copiado!" : ""}</span>
      </span>
    </button>
  );
}
