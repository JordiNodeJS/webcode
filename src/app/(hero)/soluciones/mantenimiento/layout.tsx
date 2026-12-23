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
      "Mantenimiento, actualizaciones de seguridad y soporte técnico para tu página web."
  }
};

export default function MantenimientoLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
