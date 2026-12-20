import type { Metadata } from "next";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo-metadata";
import { notaPrecios, precios } from "@/lib/precios";

export const metadata: Metadata = generateSEOMetadata({
  title: "Servicios - WEBCODE | Desarrollo Web en Barcelona",
  description:
    "Mis servicios, en orden: desarrollo web, mantenimiento, e-commerce, landing pages, rediseño, reservas, SEO técnico y consultoría. WEBCODE - Barcelona.",
  canonical: "https://webcode.es/servicios"
});

// Los 8 servicios en el mismo orden de prioridad que la home y el índice
// de soluciones, con el «desde» único de src/lib/precios.ts.
const servicios = [
  {
    titulo: "Desarrollo Web",
    descripcion:
      "Te hago la web de tu negocio a medida: para tu comercio de barrio, para vender tus productos o para mostrar tu obra si eres artista o artesano.",
    precio: precios.desarrollo.etiqueta,
    href: "/soluciones/web-development"
  },
  {
    titulo: "Mantenimiento",
    descripcion:
      "Me encargo de que tu web siga rápida, segura y actualizada, con actualizaciones y pequeños cambios sin que tengas que pelearte con la técnica.",
    precio: precios.mantenimiento.etiqueta,
    href: "/soluciones/mantenimiento"
  },
  {
    titulo: "E-commerce",
    descripcion:
      "Te monto tu tienda online a medida para vender tus productos: catálogo, pagos, pedidos y envíos, desde tu barrio hasta donde vendas.",
    precio: precios.ecommerce.etiqueta,
    href: "/soluciones/e-commerce"
  },
  {
    titulo: "Landing Pages",
    descripcion:
      "Una página directa para presentar un producto, un servicio o una campaña y que quien llegue te escriba o te compre, sin rodeos.",
    precio: precios.landing.etiqueta,
    href: "/soluciones/landing-pages"
  },
  {
    titulo: "Rediseño Web",
    descripcion:
      "Si tu web se ha quedado vieja, lenta o no se ve bien en el móvil, la rehago con tecnología actual, con redirecciones y revisión de estructura para cuidar lo que Google ya te conoce.",
    precio: precios.rediseno.etiqueta,
    href: "/soluciones/rediseno"
  },
  {
    titulo: "Reservas y Citas",
    descripcion:
      "Para peluquerías, consultas y negocios con cita: tus clientes reservan desde la web en los huecos que tú abras y tú recibes la agenda ordenada.",
    precio: precios.reservas.etiqueta,
    href: "/soluciones/reservas"
  },
  {
    titulo: "SEO",
    descripcion:
      "SEO técnico: velocidad, estructura y datos claros para que Google entienda tu web y la posicione. Sin anuncios ni publicación de contenidos.",
    precio: `${precios.seo.etiqueta} pago único`,
    href: "/soluciones/seo"
  },
  {
    titulo: "Consultoría",
    descripcion:
      "Si no sabes qué necesita tu negocio o tu web se ha quedado vieja, lo revisamos juntos y te digo qué haría yo, sin venderte humo.",
    precio: precios.consultoria.etiqueta,
    href: "/soluciones/consulting"
  }
];

export default function ServiciosPage() {
  return (
    <>
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Servicios</h1>
        <p className="text-muted-foreground mt-3">
          Hago webs profesionales a medida para pequeños comercios de barrio,
          negocios que quieren vender sus productos y artistas y artesanos:
          desde landing pages hasta tiendas online y aplicaciones a medida.
          Hablas directamente conmigo, sin intermediarios.
        </p>
        <p className="text-sm text-muted-foreground mt-4">{notaPrecios}</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {servicios.map((servicio) => (
          <article key={servicio.href} className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">{servicio.titulo}</h2>
            <p className="text-muted-foreground mb-4">{servicio.descripcion}</p>
            <p className="font-bold text-foreground mb-4">{servicio.precio}</p>
            <Link
              href={servicio.href}
              className="text-primary underline font-medium"
            >
              Ver detalle
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
