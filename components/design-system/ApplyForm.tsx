"use client";

import { FormEvent, useId, useState } from "react";
import { PrincipalButton } from "./PrincipalButton";

export type ApplyType = "Speaker" | "Propuesta";
export type ApplyData = { tipo: ApplyType; nombre: string; correo: string; enlace: string; propuesta: string };

const TYPES: Record<ApplyType, { option: string; question: string; hint: string }> = {
  Speaker: { option: "Quiero ser speaker", question: "¿De qué te gustaría hablar?", hint: "El tema, y por qué lo viviste o lo conoces de cerca." },
  Propuesta: { option: "Tengo una propuesta", question: "Cuéntanos tu propuesta", hint: "Una marca, un lugar, una idea. Lo que tengas en mente." },
};

/** Formulario de postulación (va dentro de <Modal variant="dark">). Quien lo usa decide a dónde se envía. */
export function ApplyForm({
  onSubmit,
}: {
  /** Debe lanzar un Error si el envío falla. */
  onSubmit: (data: ApplyData) => Promise<void> | void;
}) {
  const [tipo, setTipo] = useState<ApplyType>("Speaker");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const group = useId();

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // trampa para bots: las personas no ven este campo
    const text = (name: string) => String(fd.get(name) ?? "");
    setLoading(true);
    setError("");
    try {
      await onSubmit({ tipo, nombre: text("nombre"), correo: text("correo"), enlace: text("enlace"), propuesta: text("propuesta") });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="shs-form" onSubmit={submit}>
      <div className="shs-choices" role="radiogroup" aria-label="Tipo de postulación">
        {(Object.keys(TYPES) as ApplyType[]).map((value) => (
          <label key={value} className="shs-choice">
            <input type="radio" name={group} checked={tipo === value} onChange={() => setTipo(value)} />
            <span>{TYPES[value].option}</span>
          </label>
        ))}
      </div>
      <label className="shs-field">
        Nombre
        <input name="nombre" required maxLength={120} autoComplete="name" />
      </label>
      <label className="shs-field">
        Correo
        <input name="correo" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className="shs-field">
        Instagram o LinkedIn (opcional)
        <input name="enlace" maxLength={300} placeholder="@tuusuario o el link de tu perfil" />
      </label>
      <label className="shs-field">
        {TYPES[tipo].question}
        <textarea name="propuesta" required rows={5} maxLength={1500} placeholder={TYPES[tipo].hint} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      <PrincipalButton type="submit" variant="light" glowColor="255,225,0" disabled={loading} style={{ alignSelf: "flex-start" }}>
        {loading ? "Enviando..." : "Enviar postulación"}
      </PrincipalButton>
      {error && <span role="alert" className="shs-form-error">{error}</span>}
    </form>
  );
}
