"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpModal } from "./HelpModal";
import { Mark } from "./Mark";

export type NavGroup = { title?: string; about?: string; items: { id: string; label: string; about?: string }[] };

/* Un icono por grupo, para el menú plegado. */
const GROUP_ICONS: Record<string, string> = {
  Overview: "M4 11 12 4l8 7M6 10v10h12V10",
  Foundations: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 3v18",
  Atoms: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  Molecules: "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM17 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  Organisms: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  Templates: "M4 4h16v16H4zM4 9h16M10 9v11",
  Legal: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z",
};

const BRANDS = [{ href: "/", label: "forHuman" }, { href: "/summer-camp", label: "Summer Camp" }];

/* Cada página monta su propio menú: se recuerda la marca anterior para que la píldora se deslice desde ahí. */
let lastBrand: number | null = null;

function BrandSwitch() {
  const path = usePathname();
  const current = Math.max(0, BRANDS.findIndex((b) => b.href === path));
  const [pill, setPill] = useState(() => lastBrand ?? current);

  useEffect(() => {
    lastBrand = current;
    // dos cuadros: el primero pinta la posición anterior, el segundo arranca el deslizamiento
    let frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => setPill(current))));
    return () => cancelAnimationFrame(frame);
  }, [current]);

  return (
    <div className="ds-brands" aria-label="Marca">
      <span className="ds-brands-pill" style={{ transform: `translateX(${pill * 100}%)` }} aria-hidden="true" />
      {BRANDS.map((b, i) => (
        <Link key={b.href} href={b.href} aria-current={current === i ? "true" : undefined}>{b.label}</Link>
      ))}
    </div>
  );
}

const isMobile = () => window.matchMedia("(max-width: 860px)").matches;

function PanelIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 3v18" />
    </svg>
  );
}

export function Sidebar({ groups }: { groups: NavGroup[] }) {
  const [active, setActive] = useState("overview");
  // null = como venga por defecto: abierto en computadora, cerrado en celular.
  const [open, setOpen] = useState<boolean | null>(null);

  // La dirección (#colors, #buttons…) decide qué página se ve; aquí se marca en el menú.
  useEffect(() => {
    const sync = () => {
      setActive(window.location.hash.slice(1) || "overview");
      window.scrollTo({ top: 0, behavior: "instant" });
      window.dispatchEvent(new Event("resize")); // las animaciones de scroll vuelven a medir
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]") && isMobile()) setOpen(null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <div className="ds-topbar" data-open={open ?? undefined}>
        <button type="button" className="ds-icon-button" aria-label="Abrir o cerrar menú" aria-controls="ds-menu" onClick={() => setOpen((o) => (o ? null : true))}>
          <PanelIcon />
        </button>
        <Mark size={38} />
        <span>Catflow Design</span>
      </div>
      <div className="ds-backdrop" data-open={open ?? undefined} onClick={() => setOpen(null)} />
      <aside id="ds-menu" className="ds-sidebar" data-open={open ?? undefined}>
        <div className="ds-full">
          <div className="ds-sidebar-head">
            <a href="#overview" className="ds-brand">
              <Mark />
              Catflow Design
            </a>
            <button type="button" className="ds-icon-button ds-collapse" aria-label="Cerrar menú" onClick={() => setOpen(false)}>
              <PanelIcon />
            </button>
          </div>
          <BrandSwitch />
          <nav aria-label="Secciones">
            {groups.map((group, i) => {
              const links = group.items.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="ds-link" aria-current={active === item.id ? "page" : undefined} onClick={() => isMobile() && setOpen(null)}>
                  {item.label}
                </a>
              ));
              return group.title ? (
                <details key={group.title} className="ds-group" open>
                  <summary>{group.title}</summary>
                  <div className="ds-group-items">{links}</div>
                </details>
              ) : (
                <div key={i}>{links}</div>
              );
            })}
          </nav>
          <div className="ds-sidebar-foot">
            <HelpModal />
          </div>
        </div>

        {/* Menú plegado: marca, abrir, un icono por grupo y Claude. */}
        <div className="ds-rail">
          <a href="#overview" aria-label="Catflow Design, inicio" title="Catflow Design">
            <Mark />
          </a>
          <button type="button" className="ds-rail-button" aria-label="Abrir menú" title="Abrir menú" onClick={() => setOpen(true)}>
            <PanelIcon />
          </button>
          <span className="ds-rail-line" />
          {groups.map((group) => {
            const name = group.title ?? "Overview";
            const current = group.items.some((item) => item.id === active);
            return (
              <a key={name} href={`#${group.items[0].id}`} className="ds-rail-button" aria-label={name} title={name} aria-current={current ? "page" : undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={GROUP_ICONS[name]} />
                </svg>
              </a>
            );
          })}
          <HelpModal compact />
        </div>
      </aside>
    </>
  );
}
