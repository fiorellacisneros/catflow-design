"use client";

import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

export type TabItem = { id: string; label: string; icon?: ReactNode };

type Box = { x: number; y: number; w: number; h: number };

/**
 * Pestañas en píldora para elegir una opción (p. ej. la app de IA).
 * La píldora blanca se desliza hasta la pestaña activa (0,35 s, `--ease-standard`),
 * igual que el selector de marca del menú lateral.
 */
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
  const list = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [ready, setReady] = useState(false);

  const measure = () => {
    const el = list.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (el) setBox({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  };

  useLayoutEffect(measure, [value, items.length]);

  // la primera posición se pinta sin deslizar; desde ahí, cada cambio anima
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); };
  }, []);

  return (
    <div ref={list} role="tablist" aria-label={ariaLabel} className="shs-tabs">
      {box && (
        <span
          className="shs-tabs-pill"
          aria-hidden="true"
          style={{
            width: box.w,
            height: box.h,
            transform: `translate(${box.x}px, ${box.y}px)`,
            transition: ready ? undefined : "none",
          }}
        />
      )}
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className="shs-tab"
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
