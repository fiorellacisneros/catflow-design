"use client";

import { ReactNode, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Preguntas frecuentes: entran una tras otra, al pasar el mouse las demás se atenúan y el + gira al abrir. */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const id = useId();
  return (
    <div ref={ref} className="shs-faq-list">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={item.q}
            style={{
              opacity: seen ? 1 : 0,
              transform: seen ? "none" : "translateY(28px)",
              transition: `opacity 0.6s ease ${i * 0.14}s, transform 0.6s var(--ease-out) ${i * 0.14}s`,
            }}
          >
            <div className="shs-faq-row">
              <button type="button" className="shs-faq-question" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpenIndex(isOpen ? null : i)}>
                <motion.span animate={{ x: isOpen ? 10 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                  {item.q}
                </motion.span>
                <motion.span className="shs-faq-icon" animate={{ rotate: isOpen ? 135 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M8 1v14M1 8h14" />
                  </svg>
                </motion.span>
              </button>
              <div id={`${id}-${i}`}>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} style={{ overflow: "hidden" }}>
                      <p className="shs-faq-answer">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
