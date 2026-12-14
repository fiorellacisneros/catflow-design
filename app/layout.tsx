import type { Metadata } from "next";
import { Manrope, Work_Sans, Inconsolata, Reenie_Beanie } from "next/font/google";
import "./globals.css";
import { DuotoneFilter } from "@/components/design-system";

// Tipografías forHuman: cada una expone una variable CSS que usan los componentes.
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" }); // títulos
const workSans = Work_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" }); // texto
const inconsolata = Inconsolata({ subsets: ["latin"], variable: "--font-mono", display: "swap" }); // etiquetas en mayúscula
const reenieBeanie = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-accent", display: "swap" }); // acentos a mano

const title = "Catflow Design · Design system de forHuman";
const description = "Colores, tipografías, componentes y presentaciones de forHuman, listos para empezar un proyecto.";

export const metadata: Metadata = {
  metadataBase: new URL("https://catflow-design.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Catflow Design", locale: "es_PE", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${manrope.variable} ${workSans.variable} ${inconsolata.variable} ${reenieBeanie.variable}`}>
      <body className="font-[family-name:var(--font-body)] antialiased">
        <DuotoneFilter />
        {children}
      </body>
    </html>
  );
}
