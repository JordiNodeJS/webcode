import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import dynamic from "next/dynamic";

// La animación del pie carga GSAP: diferida para que las páginas
// sin animaciones propias no paguen ese JS de entrada. El HTML
// servido no cambia (SSR) y el atardecer se ve igual
const EscenaAtardecer = dynamic(() =>
  import("@/components/home/AnimacionesScroll").then((m) => m.EscenaAtardecer)
);
import { CalleAtardecer } from "@/components/home/CalleAtardecer";
import { precios } from "@/lib/precios";

const servicios = [
  { href: "/soluciones/web-development", texto: "Web para tu negocio", precio: precios.desarrollo.etiqueta },
  { href: "/soluciones/mantenimiento", texto: "Mantenimiento", precio: precios.mantenimiento.etiqueta },
  { href: "/soluciones/e-commerce", texto: "Tienda online", precio: precios.ecommerce.etiqueta },
  { href: "/soluciones/landing-pages", texto: "Página de campaña", precio: precios.landing.etiqueta },
  { href: "/soluciones/rediseno", texto: "Rediseño web", precio: precios.rediseno.etiqueta },
  { href: "/soluciones/reservas", texto: "Reservas y citas", precio: precios.reservas.etiqueta },
  { href: "/soluciones/seo", texto: "SEO técnico", precio: precios.seo.etiqueta },
  { href: "/soluciones/consulting", texto: "Consultoría", precio: precios.consultoria.etiqueta }
];

export function FooterSection() {
  return (
    <footer className="bg-verde text-crema">
      <EscenaAtardecer className="overflow-hidden">
        <CalleAtardecer className="block aspect-[1440/240] w-full" />
      </EscenaAtardecer>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 pt-10 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo inverse descriptor />
          <p className="mt-5 max-w-sm text-crema/85">
            Hago webs para tu negocio. Desde tu barrio hasta donde vendas.
          </p>
          <p className="mt-3 text-sm text-crema/70">
            Una sola persona en Barcelona y comarcas. Hablas conmigo de principio a fin.
          </p>
        </div>
        <nav aria-label="Servicios">
          <h2 className="font-display text-lg text-mostaza">Qué hago</h2>
          <ul className="mt-2 space-y-0.5 text-[0.95rem]">
            {servicios.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="inline-block py-2 underline-offset-4 hover:underline">
                  {s.texto}
                </Link>{" "}
                <span className="text-crema/60">{s.precio}</span>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Páginas">
          <h2 className="font-display text-lg text-mostaza">La web</h2>
          <ul className="mt-2 space-y-0.5 text-[0.95rem]">
            <li><Link href="/proceso" className="inline-block py-2 underline-offset-4 hover:underline">Cómo trabajo</Link></li>
            <li><Link href="/quien-soy" className="inline-block py-2 underline-offset-4 hover:underline">Quién soy</Link></li>
            <li><Link href="/blog" className="inline-block py-2 underline-offset-4 hover:underline">Guías para tu negocio</Link></li>
            <li><Link href="/faqs" className="inline-block py-2 underline-offset-4 hover:underline">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto" className="inline-block py-2 underline-offset-4 hover:underline">Contacto</Link></li>
            <li>
              <a href="https://github.com/JordiNodeJS" className="inline-block py-2 text-crema/70 underline-offset-4 hover:underline">
                Mi GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-crema/15">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-5 text-sm text-crema/70 md:px-8">
          <span>webcode · Hecho en Barcelona</span>
          <Link href="/politica-privacidad" className="inline-block py-2 underline-offset-4 hover:underline">Privacidad</Link>
          <Link href="/cookies" className="inline-block py-2 underline-offset-4 hover:underline">Cookies</Link>
          <Link href="/terms" className="inline-block py-2 underline-offset-4 hover:underline">Términos</Link>
        </div>
      </div>
    </footer>
  );
}
