"use client";

import { ReactNode, useEffect, useId, useRef } from "react";

export type ModalVariant = "light" | "dark" | "success";

/** Ventana emergente. Se cierra con la ✕, con Esc o haciendo clic fuera. Viene de Human Sessions. */
export function Modal({
  open,
  onClose,
  variant = "light",
  kicker,
  title,
  subtitle,
  children,
  inline = false,
}: {
  open: boolean;
  onClose: () => void;
  variant?: ModalVariant;
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  /** Dibuja la ventana dentro de la página, sin fondo oscuro. Para documentar. */
  inline?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      dialog.classList.remove("shs-app-window-closing");
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (!dialog.open) return;
    dialog.classList.add("shs-app-window-closing"); // anima la salida antes de cerrar
    const timer = window.setTimeout(() => dialog.close(), 220);
    return () => window.clearTimeout(timer);
  }, [open]);

  const body = (
    <div className="shs-modal-body">
      <button type="button" className="shs-modal-close" aria-label="Cerrar" onClick={onClose}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M2 2l10 10M12 2 2 12" />
        </svg>
      </button>
      <header className="shs-modal-header">
        {kicker && <span className="shs-modal-kicker">{kicker}</span>}
        <h2 id={titleId}>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </header>
      {children}
    </div>
  );

  if (inline) return <div className={`shs-modal shs-modal-${variant} shs-modal-inline`}>{body}</div>;

  return (
    <dialog
      ref={ref}
      className={`shs-modal shs-modal-${variant} shs-app-window`}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {body}
    </dialog>
  );
}
