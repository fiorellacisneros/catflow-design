"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { CodeBlock } from "./CodeBlock";

export type Step = {
  title: ReactNode;
  /** Qué hacer, en una o dos frases. */
  body?: ReactNode;
  /** Comando para copiar. */
  code?: string;
  /** Ayuda extra, más suave, debajo del comando. */
  note?: ReactNode;
};

/** Guía paso a paso: una tarjeta por paso, con círculo numerado y una línea que las une. */
export function Steps({ items }: { items: Step[] }) {
  return (
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", width: "100%" }}>
      {items.map((step, i) => {
        const last = i === items.length - 1;
        return (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", gap: 18, paddingBottom: last ? 0 : 16 }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "var(--blue)",
                  color: "var(--white)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  font: "700 14px/1 var(--font-display), sans-serif",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {i + 1}
              </span>
              {!last && <span style={{ flex: 1, width: 2, background: "var(--blue-light)", marginTop: 4, marginBottom: -20 }} />}
            </div>
            <div
              style={{
                flex: 1,
                minWidth: 0,
                background: "var(--surface)",
                border: "1px solid var(--border-subtle)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                borderRadius: "var(--radius-md)",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <h3 style={{ font: "600 18px/1.3 var(--font-display), sans-serif", letterSpacing: "-0.01em", margin: 0 }}>{step.title}</h3>
              {step.body && <p style={{ font: "400 14px/1.6 var(--font-body), sans-serif", color: "var(--gray-600)", margin: 0 }}>{step.body}</p>}
              {step.code && (
                <>
                  <div style={{ height: 1, background: "var(--border-subtle)", margin: "4px 0" }} />
                  <CodeBlock>{step.code}</CodeBlock>
                </>
              )}
              {step.note && <p style={{ font: "400 13px/1.5 var(--font-body), sans-serif", color: "var(--muted)", margin: 0 }}>{step.note}</p>}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
