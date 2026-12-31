import type { ReactNode } from "react";
import { ContentLayout } from "@/components/layouts";

/**
 * Layout para el route group (content)
 *
 * Páginas que usan este layout:
 * - /about
 * - /contacto
 * - /servicios
 *
 * Aplica automáticamente:
 * - <article> semántico
 * - pt-24 (spacing para navbar)
 * - max-w-6xl (igual que la sección de contacto de la home)
 */
export default function ContentGroupLayout({
  children
}: {
  children: ReactNode;
}) {
  return <ContentLayout>{children}</ContentLayout>;
}
