"use client";

import { ReactNode } from "react";

export type TabItem = { id: string; label: string; icon?: ReactNode };

/** Pestañas en píldora para elegir una opción (p. ej. la app de IA). La activa sube en blanco. */
export function Tabs({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        gap: 6,
        padding: 6,
        background: "var(--gray-100)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 14,
        alignSelf: "flex-start",
      }}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: 0,
              borderRadius: 9,
              padding: "9px 14px",
              background: active ? "var(--pure-white)" : "transparent",
              boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
              color: active ? "var(--black)" : "var(--gray-600)",
              font: `${active ? 600 : 500} 14px/1 var(--font-body), sans-serif`,
              cursor: "pointer",
              transition: "background 0.2s var(--ease-standard), color 0.2s var(--ease-standard)",
            }}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
