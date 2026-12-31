import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { FooterSection } from "@/components/landing/Footer.Section";
import { HojasLaterales } from "@/components/layouts/HojasLaterales";
import { HeaderNavigation } from "@/components/landing/hero/Hero.HeaderNavigation";
import { StructuredData } from "@/components/seo/StructuredData";
import { generateSEOMetadata } from "@/lib/seo-metadata";
import { precios } from "@/lib/precios";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"]
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  ...generateSEOMetadata({
    title: "Diseño web en Barcelona para pequeños negocios | webcode",
    description:
      `Hago webs para tu negocio, desde tu barrio hasta donde vendas. Una sola persona en Barcelona, trato directo y precios a la vista: web ${precios.desarrollo.etiqueta}, mantenimiento ${precios.mantenimiento.etiqueta}.`,
    keywords: [
      "diseño web Barcelona",
      "páginas web para negocios",
      "tienda online pequeños negocios",
      "mantenimiento web Barcelona",
      "SEO local Barcelona",
      "reservas online peluquerías"
    ]
    // Sin canonical en el layout raíz: cada página declara el suyo.
  }),
  metadataBase: new URL("https://webcode.es")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#FAF3E7" />
        <meta name="color-scheme" content="light" />
        <StructuredData type="LocalBusiness" />
        <StructuredData type="WebSite" />
      </head>
      <body className={`${fraunces.variable} ${inter.variable} bg-crema font-sans text-verde antialiased`}>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-verde focus:px-5 focus:py-3 focus:font-semibold focus:text-crema"
        >
          Saltar al contenido
        </a>
        <HojasLaterales />
        <div className="flex min-h-screen flex-col">
          <HeaderNavigation />
          <main id="contenido" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <FooterSection />
        </div>
      </body>
    </html>
  );
}
