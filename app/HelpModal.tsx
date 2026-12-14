"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Modal, PrincipalButton } from "@/components/design-system";

const GUIDES = [
  {
    question: "¿Quieres hacer una presentación?",
    skill: "presentaciones-forhuman",
    prompt: "Usa la skill presentaciones-forhuman para crear una presentación sobre [tema], el [fecha], con [ponentes].",
  },
  {
    question: "¿Vas a dar una charla en el Summer Camp?",
    camp: true,
    skill: "presentaciones-summercamp",
    prompt: "Usa la skill presentaciones-summercamp para crear mi presentación sobre [tema]. Soy [nombre] y quiero contar [puntos].",
  },
  {
    question: "¿Quieres hacer una web?",
    skill: "web-forhuman",
    prompt: "Usa la skill web-forhuman para crear una web de [qué es] dirigida a [quién].",
  },
];

const REPO = "https://github.com/fiorellacisneros/catflow-design";
const CLONE = `git clone ${REPO}.git`;

export function HelpModal({ compact = false }: { compact?: boolean }) {
  // En /summer-camp solo se muestran las guías del evento; en el resto, las de forHuman.
  const isCamp = usePathname() === "/summer-camp";
  const guides = GUIDES.filter((g) => Boolean(g.camp) === isCamp);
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
          <div className="ds-guide">
            <h3>Primero: descarga el proyecto</h3>
            <span>
              Las skills vienen dentro del repo <a href={REPO} target="_blank" rel="noreferrer">catflow-design en GitHub</a>. Es privado: pide acceso al equipo.
            </span>
            <blockquote><code>{CLONE}</code></blockquote>
            <button type="button" className="ds-copy" onClick={() => copy("clone", CLONE)}>
              {copied === "clone" ? "¡Copiado!" : "Copiar comando"}
            </button>
          </div>
          {guides.map((g) => (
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
