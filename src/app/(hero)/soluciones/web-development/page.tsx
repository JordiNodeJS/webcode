import type { Metadata } from "next";
import { PlantillaServicio } from "@/components/servicios/PlantillaServicio";
import { servicioPorSlug } from "@/lib/servicios";

const servicio = servicioPorSlug("web-development")!;

export const metadata: Metadata = {
  title: servicio.tituloSeo,
  description: servicio.descripcionSeo,
  alternates: { canonical: `https://webcode.es${servicio.ruta}` }
};

export default function Page() {
  return <PlantillaServicio servicio={servicio} />;
}
