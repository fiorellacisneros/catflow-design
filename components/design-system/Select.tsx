"use client";

import { KeyboardEvent, useId, useState } from "react";

/** Lista desplegable propia (en vez del select del sistema). Funciona con mouse y teclado. */
export function Select({
  value,
  options,
  onChange,
  label,
  ariaLabel,
  disabled,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  /** Etiqueta visible. Sin ella, usa ariaLabel. */
  label?: string;
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const pick = (option: string) => {
    onChange(option);
    setOpen(false);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!open) return show();
      if (e.key === "Enter" || e.key === " ") return pick(options[active]);
      const last = options.length - 1;
      setActive(e.key === "Home" ? 0 : e.key === "End" ? last : Math.min(last, Math.max(0, active + (e.key === "ArrowDown" ? 1 : -1))));
    }
  };

  return (
    <div className="shs-control-label">
      {label && <span id={`${id}-label`}>{label}</span>}
      <div className="shs-select">
        <button
          type="button"
          role="combobox"
          className="shs-input shs-select-button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          aria-labelledby={label ? `${id}-label` : undefined}
          aria-label={label ? undefined : ariaLabel}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
          onBlur={() => setOpen(false)}
        >
          <span>{value}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </button>
        {open && (
          <ul id={`${id}-list`} role="listbox" className="shs-select-list">
            {options.map((option, i) => (
              <li
                key={option}
                id={`${id}-${i}`}
                role="option"
                aria-selected={option === value}
                data-active={i === active || undefined}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()} // el botón no pierde el foco antes del clic
                onClick={() => pick(option)}
              >
                {option}
                {option === value && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 8.5 3 3 7-7" />
                  </svg>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
