import { InputHTMLAttributes } from "react";

/** Campo de texto en píldora. Con label muestra la etiqueta arriba; sin label, pásale aria-label. */
export function Input({ label, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  const input = <input type="text" className={["shs-input", className].filter(Boolean).join(" ")} {...rest} />;
  if (!label) return input;
  return (
    <label className="shs-control-label">
      {label}
      {input}
    </label>
  );
}
