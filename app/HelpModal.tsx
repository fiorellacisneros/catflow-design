"use client";

import { useState } from "react";
import { Modal, PrincipalButton } from "@/components/design-system";

const GUIDES = [
  {
    question: "¿Quieres hacer una presentación?",
    skill: "presentaciones-forhuman",
    prompt: "Usa la skill presentaciones-forhuman para crear una presentación sobre [tema], el [fecha], con [ponentes].",
  },
  {
    question: "¿Quieres hacer una web?",
    skill: "web-forhuman",
    prompt: "Usa la skill web-forhuman para crear una web de [qué es] dirigida a [quién].",
  },
];

export function HelpModal({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (skill: string, prompt: string) =>
    navigator.clipboard.writeText(prompt).then(
      () => setCopied(skill),
      () => setCopied(null) // sin permiso de portapapeles: la frase se puede seleccionar a mano
    );

  return (
    <>
      {compact ? (
        <button type="button" className="ds-rail-button ds-rail-claude" title="Pruébalo con Claude" aria-label="Pruébalo con Claude" onClick={() => setOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
          </svg>
        </button>
      ) : (
        <PrincipalButton variant="primary" withArrow={false} className="ds-help-button" onClick={() => setOpen(true)}>
          Pruébalo con Claude
        </PrincipalButton>
      )}
      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setCopied(null);
        }}
        title="¿Qué quieres crear?"
        subtitle="Abre Claude Code en la carpeta del proyecto Catflow Design, copia una frase y completa lo que está entre corchetes."
      >
          {GUIDES.map((g) => (
            <div key={g.skill} className="ds-guide">
              <h3>{g.question}</h3>
              <span>Usa la skill <code>{g.skill}</code></span>
              <blockquote>{g.prompt}</blockquote>
              <button type="button" className="ds-copy" onClick={() => copy(g.skill, g.prompt)}>
                {copied === g.skill ? "¡Copiado!" : "Copiar frase"}
              </button>
            </div>
          ))}
      </Modal>
    </>
  );
}
