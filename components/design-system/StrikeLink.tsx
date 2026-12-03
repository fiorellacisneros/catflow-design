import { AnchorHTMLAttributes } from "react";

/** Link que se tacha con una línea lima al pasar el mouse. Para fondos oscuros (footer). */
export function StrikeLink({ href, className, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={["shs-strike-link", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </a>
  );
}
