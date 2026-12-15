"use client";

import { useEffect, useRef, useState } from "react";

/** Convierte cualquier color CSS (hex, rgb, color-mix…) a #RRGGBB. */
function toHex(color: string): string {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return color;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}${a < 255 ? h(a) : ""}`.toUpperCase();
}

/** Muestra de color: al hacer clic copia el hexadecimal y avisa "¡Copiado!". */
export function Swatch({ token }: { token: string }) {
  const color = useRef<HTMLSpanElement>(null);
  const [hex, setHex] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (color.current) setHex(toHex(getComputedStyle(color.current).backgroundColor));
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    if (!hex) return;
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const area = document.createElement("textarea");
      area.value = hex;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  }

  return (
    <button type="button" className="ds-swatch" onClick={copy} aria-label={`Copiar ${hex || token}`}>
      <span ref={color} className="ds-swatch-color" style={{ background: `var(--${token})` }}>
        <span className="ds-swatch-toast" data-show={copied}>Copiado</span>
      </span>
      <span className="ds-swatch-info">
        <span>--{token}</span>
        <span className="ds-swatch-hex">{hex}</span>
      </span>
      <span className="ds-sr" aria-live="polite">{copied ? `Copiado ${hex}` : ""}</span>
    </button>
  );
}
