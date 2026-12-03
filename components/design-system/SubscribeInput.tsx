"use client";

import { FormEvent, useId, useState } from "react";
import { PrincipalButton } from "./PrincipalButton";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Input de correo en píldora con botón dentro. Quien lo usa decide a dónde se envía (onSubscribe). */
export function SubscribeInput({
  onSubscribe,
  label = "Recibe novedades de nuestros próximos cursos, eventos, etc.",
  placeholder = "peter@parker.com",
  buttonLabel = "Enviar",
  successText = "¡Listo! Ya estás suscrito.",
}: {
  /** Debe lanzar un Error si el envío falla. */
  onSubscribe: (email: string) => Promise<void> | void;
  label?: string;
  placeholder?: string;
  buttonLabel?: string;
  successText?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const id = useId();
  const valid = EMAIL_RE.test(email);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await onSubscribe(email);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal");
      setStatus("error");
    }
  };

  return (
    <div className="shs-subscribe">
      <label htmlFor={id}>{label}</label>
      {status === "done" ? (
        <strong role="status">{successText}</strong>
      ) : (
        <form onSubmit={submit}>
          <input id={id} type="email" required placeholder={placeholder} value={email} onChange={(e) => setEmail(e.target.value)} />
          {email && (
            <span className="shs-subscribe-check" data-valid={valid} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d={valid ? "M9 12l2.25 2.25L15 10.5" : "M12 7.5v5M12 15.5v.01"} />
              </svg>
            </span>
          )}
          <PrincipalButton type="submit" variant="dark" glowColor="224,216,72" withArrow={false} disabled={status === "loading"} style={{ flexShrink: 0, padding: "11px 20px", fontSize: 15 }}>
            {status === "loading" ? "..." : buttonLabel}
          </PrincipalButton>
        </form>
      )}
      {status === "error" && <span role="alert">{error}</span>}
    </div>
  );
}
