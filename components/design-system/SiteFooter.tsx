"use client";

import { ReactNode, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EmailCopy } from "./EmailCopy";
import { StrikeLink } from "./StrikeLink";

export type FooterColumn = { title: string; links: { label: string; href: string }[] };

const COLUMNS: FooterColumn[] = [
  { title: "Proyectos", links: [{ label: "forHuman", href: "https://www.forhuman.studio/" }, { label: "superHuman School", href: "https://superhuman-school.webflow.io" }] },
  { title: "Social", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/forhuman-studio/" }, { label: "Instagram", href: "https://www.instagram.com/forhuman.studio/" }] },
];

/* Footer con efecto: el contenido baja a su sitio al hacer scroll, los enlaces se tachan
   en lima y cierra con el logo a todo lo ancho. */
export function SiteFooter({
  columns = COLUMNS,
  email = "hola@forhuman.studio",
  logo = "/logo-forhuman-footer.svg",
  children,
}: {
  columns?: FooterColumn[];
  email?: string;
  logo?: string;
  /** Espacio extra, p. ej. un formulario de suscripción. */
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-25%", "0%"]);

  return (
    <footer ref={ref} className="shs-footer">
      <motion.div style={{ y: reduce ? 0 : y }}>
        <div className="shs-footer-columns">
          {columns.map((col) => (
            <div key={col.title} className="shs-footer-col">
              <span>{col.title}</span>
              {col.links.map((link) => (
                <StrikeLink key={link.label} href={link.href}>
                  {link.label}
                </StrikeLink>
              ))}
            </div>
          ))}
          <div className="shs-footer-col">
            <span>Contacto</span>
            <EmailCopy email={email} compact />
          </div>
        </div>
        {children}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="shs-footer-logo" src={logo} alt="forHuman" width={2275} height={371} loading="lazy" />
      </motion.div>
    </footer>
  );
}
