import type { Metadata } from "next";
import { precios } from "@/lib/precios";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://webcode.es/soluciones/mantenimiento"
  },
  title: "Mantenimiento Web Profesional | WEBCODE",
  description: `Mantenimiento, actualizaciones de seguridad y soporte técnico para tu página web, ${precios.mantenimiento.etiqueta} sin IVA.`,
  openGraph: {
    title: "Mantenimiento Web Profesional | WEBCODE",
    description:
      "Mantenimiento, actualizaciones de seguridad y soporte técnico para tu página web.",
    images: [
      {
        url: "https://webcode.es/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Mantenimiento Web Profesional | WEBCODE",
        type: "image/png"
      }
    ]
  }
};

export default function MantenimientoLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
