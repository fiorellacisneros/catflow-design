"use client";

import { ImgHTMLAttributes, useEffect, useRef, useState } from "react";

/* Glitch en rebanadas (de Human Sessions). Al pasar el mouse, unas franjas de la foto se
   desplazan por un tercio de segundo y vuelven. En reposo la foto no se toca. */
type Band = { top: number; height: number; shift: number };

export function GlitchImage({ style, className, alt = "", src, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [bands, setBands] = useState<Band[]>([]);
  const running = useRef(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = () => {
    if (running.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running.current = true;
    const FRAMES = 6;
    let frame = 0;
    const tick = () => {
      if (frame >= FRAMES) {
        setBands([]);
        running.current = false;
        return;
      }
      const strength = 1 - frame / FRAMES;
      setBands(
        Array.from({ length: 3 + Math.round(Math.random() * 3) }, () => ({
          top: Math.random() * 92,
          height: 2 + Math.random() * 9,
          shift: (Math.random() - 0.5) * 22 * strength,
        }))
      );
      frame += 1;
      timer.current = window.setTimeout(tick, 60);
    };
    tick();
  };

  return (
    <span onMouseEnter={play} onClick={play} style={{ display: "block", position: "relative", overflow: "hidden", width: "100%", borderRadius: style?.borderRadius }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={className} style={{ display: "block", width: "100%", ...style }} {...rest} />
      {bands.map((band, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={src}
          alt=""
          aria-hidden="true"
          className={className}
          style={{
            ...style,
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            aspectRatio: "auto",
            pointerEvents: "none",
            clipPath: `inset(${band.top}% 0 ${Math.max(0, 100 - band.top - band.height)}% 0)`,
            transform: `translateX(${band.shift}%)`,
          }}
        />
      ))}
    </span>
  );
}
