"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { TextButton } from "./TextButton";

const ICONS = {
  layers: <path d="M10 2 2 6l8 4 8-4-8-4ZM2 10l8 4 8-4M2 14l8 4 8-4" />,
  shield: <path d="M10 2 3 5v5c0 4.5 3 7.5 7 8 4-.5 7-3.5 7-8V5l-7-3ZM7 10l2 2 4-4" />,
  link: <path d="M8 12a4 4 0 0 0 5.66 0l2-2a4 4 0 1 0-5.66-5.66l-1 1M12 8a4 4 0 0 0-5.66 0l-2 2a4 4 0 1 0 5.66 5.66l1-1" />,
  globe: <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM2 10h16M10 2c2.5 2.2 2.5 13.8 0 16M10 2c-2.5 2.2-2.5 13.8 0 16" />,
  zap: <path d="M11 2 4 12h5l-1 6 7-10h-5l1-6Z" />,
};

export type IconName = keyof typeof ICONS;

/** Tarjeta con icono, etiqueta, título, texto y enlace. Sube al pasar el mouse. */
export function IconCard({
  icon = "zap",
  kicker,
  title,
  text,
  linkLabel,
  href,
}: {
  icon?: IconName;
  kicker?: string;
  title: ReactNode;
  text?: ReactNode;
  linkLabel?: string;
  href?: string;
}) {
  const external = href?.startsWith("http");
  return (
    <motion.article className="shs-icon-card" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
      <span className="shs-icon-card-icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ICONS[icon]}
        </svg>
      </span>
      {kicker && <span className="shs-icon-card-kicker">{kicker}</span>}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {href && linkLabel && (
        <TextButton href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} style={{ marginTop: "auto", paddingTop: 12, fontSize: 16 }}>
          {linkLabel}
        </TextButton>
      )}
    </motion.article>
  );
}
