import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Heart, MapPin, Scissors, ShoppingBag, Store } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import dynamic from "next/dynamic";

// El formulario va al final de la home: su JS se carga diferido
// sin perder el HTML servido (SSR) ni cambiar el aspecto
const ContactForm = dynamic(() =>
  import("@/components/features/contact/ContactForm").then((m) => m.ContactForm)
);
import { HeroHome } from "@/components/home/HeroHome";
import { Balanceo, CaidaRebote, CruceFurgoneta, NoriaServicios, EscenaTienda, Flotante } from "@/components/home/AnimacionesScroll";
import { FlorSuelta, GuirnaldaBanderines, MacetaFlores } from "@/components/home/AdornosBarrio";
import { TiendaProceso } from "@/components/home/TiendaProceso";
import {
  CajaTomates,
  CartelAbierto,
  FurgonetaMudanzas,
  PegatinaPrecio,
  PerchaCamisa,
  SillaPeluqueria
} from "@/components/home/ObjetosBarrio";
import { soporteIncluido } from "@/lib/garantia";
import { notaPrecios, precios } from "@/lib/precios";
import { fasesProceso } from "@/lib/proceso";

export const metadata: Metadata = {
  title: "Diseño web en Barcelona para pequeños negocios | webcode",
  description:
    `Hago webs para tu negocio, desde tu barrio hasta donde vendas. Una sola persona en Barcelona, trato directo y precios a la vista: web ${precios.desarrollo.etiqueta}, mantenimiento ${precios.mantenimiento.etiqueta}.`,
  alternates: { canonical: "https://webcode.es" }
};

const publicos = [
  {
    icono: Scissors,
    objeto: SillaPeluqueria,
    giro: 5,
    ritmo: 0.6,
    titulo: "Peluquerías y servicios de barrio",
    texto: "Tu web con tus servicios, tus horarios y reservas online, para que te pidan cita sin tener que llamar.",
    href: "/soluciones/reservas",
    enlace: "Reservas online para tu negocio"
  },
  {
    icono: Store,
    objeto: CajaTomates,
    giro: -4,
    ritmo: 1.05,
    titulo: "Tiendas y quien vende productos",
    texto: "Catálogo, pedidos y envíos para vender desde tu ciudad o tu comarca, sin montar un Amazon.",
    href: "/soluciones/e-commerce",
    enlace: "Tienda online para tu negocio"
  },
  {
    icono: Heart,
    objeto: PerchaCamisa,
    giro: 6,
    ritmo: 1.55,
    titulo: "Artistas y artesanos",
    texto: "Tu obra bien enseñada y, si quieres, a la venta. Una web tan cuidada como tu trabajo.",
    href: "/soluciones/web-development",
    enlace: "Web para enseñar tu obra"
  }
];

const destacados = [
  {
    titulo: "Web para tu negocio",
    precio: precios.desarrollo.etiqueta,
    texto: "Una web hecha a medida para presentar tu negocio, tus servicios y que te contacten. Sin plantillas forzadas.",
    href: "/soluciones/web-development"
  },
  {
    titulo: "Mantenimiento",
    precio: precios.mantenimiento.etiqueta,
    texto: "Actualizaciones, copias de seguridad y cambios pequeños. Tu web al día sin que tengas que pensar en ella.",
    href: "/soluciones/mantenimiento"
  }
];

const resto = [
  { titulo: "Tienda online", precio: precios.ecommerce.etiqueta, texto: "Vende tus productos con pagos, envíos y stock.", href: "/soluciones/e-commerce" },
  { titulo: "Una página para una campaña", precio: precios.landing.etiqueta, texto: "Una sola página, un objetivo: una colección, un evento, una promo.", href: "/soluciones/landing-pages" },
  { titulo: "Rehacer tu web vieja", precio: precios.rediseno.etiqueta, texto: "Tu web de siempre, como nueva, sin perder lo que ya funciona.", href: "/soluciones/rediseno" },
  { titulo: "Reservas y citas", precio: precios.reservas.etiqueta, texto: "Tu agenda en la web: que te pidan cita sin llamarte.", href: "/soluciones/reservas" },
  { titulo: "Que Google te entienda", precio: precios.seo.etiqueta, texto: "SEO técnico: velocidad, estructura y que te encuentren en tu zona. Sin comprar enlaces.", href: "/soluciones/seo" },
  { titulo: "Consultoría", precio: precios.consultoria.etiqueta, texto: "Antes de construir, lo pensamos. Primera llamada gratuita.", href: "/soluciones/consulting" }
];

export default function Home() {
  return (
    <>
      <HeroHome />

      <section aria-labelledby="para-quien" className="bg-crema-2/60">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-sm font-semibold text-terracota-oscuro">¿Esto es para ti?</p>
            <h2 id="para-quien" className="mt-3 max-w-2xl font-display text-4xl font-medium leading-tight text-verde md:text-5xl">
              Webs para negocios que forman parte del <em className="text-terracota-oscuro">barrio</em>.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {publicos.map((p, i) => (
              <CaidaRebote key={p.titulo} retraso={i * 0.16}>
                <article className="relative h-full rounded-[1.75rem] border border-borde bg-papel p-7 shadow-[0_8px_24px_rgb(30_70_52/0.06)]">
                  <Flotante giro={p.giro} ritmo={p.ritmo} className="pointer-events-none absolute -top-12 right-3 w-24 md:w-28">
                    <p.objeto className="h-auto w-full drop-shadow-[0_10px_14px_rgb(30_70_52/0.18)]" />
                  </Flotante>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-crema-2 text-terracota-oscuro">
                    <p.icono aria-hidden className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-verde">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-texto-suave">{p.texto}</p>
                  <Link href={p.href} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
                    {p.enlace} <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                </article>
              </CaidaRebote>
            ))}
          </div>
        </div>
      </section>

      <section id="que-hago" aria-labelledby="que-hago-titulo" className="relative scroll-mt-24 overflow-hidden">
        <MacetaFlores className="pointer-events-none absolute -left-4 bottom-6 hidden w-28 lg:block" />
        <MacetaFlores className="pointer-events-none absolute -right-4 bottom-6 hidden w-28 -scale-x-100 lg:block" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-sm font-semibold text-terracota-oscuro">Servicios y precios</p>
            <h2 id="que-hago-titulo" className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-5xl">
              Qué hago y cuánto <em className="text-terracota-oscuro">cuesta</em>
            </h2>
            <p className="mt-3 max-w-2xl text-texto-suave">
              Precios claros, sin letra pequeña. {notaPrecios}
            </p>
          </Reveal>
          <div className="relative mt-6" aria-hidden>
            <GuirnaldaBanderines className="block h-14 w-full md:h-16" />
            <Flotante giro={7} ritmo={0.7} className="pointer-events-none absolute -top-4 right-6 hidden w-10 md:block">
              <FlorSuelta className="h-auto w-full" />
            </Flotante>
            <Flotante giro={-6} ritmo={1.3} desde="derecha" className="pointer-events-none absolute -top-2 left-8 hidden w-8 md:block">
              <FlorSuelta petalo="#E3A72F" className="h-auto w-full" />
            </Flotante>
          </div>
          <NoriaServicios className="mt-2">
            <div data-pista className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {[...destacados.map((s) => ({ ...s, destacado: true })), ...resto.map((s) => ({ ...s, destacado: false }))].map((s, i) => (
                <article
                  key={s.titulo}
                  data-tarjeta
                  className={`relative flex h-full flex-col overflow-hidden rounded-[1.75rem] shadow-[0_18px_40px_rgb(30_70_52/0.14)] ${
                    s.destacado ? "bg-verde text-crema" : "border border-borde bg-papel"
                  }`}
                >
                  <div
                    aria-hidden
                    className="h-4 shrink-0"
                    style={{
                      background: `repeating-linear-gradient(90deg, ${["#C8552E", "#E3A72F", "#1E4634"][i % 3]} 0 22px, #FAF3E7 22px 44px)`
                    }}
                  />
                  {s.destacado && (
                    <span className="pegatina-precio pointer-events-none absolute right-3 top-7 block w-14" aria-hidden>
                      <PegatinaPrecio className="h-auto w-full drop-shadow-[0_8px_12px_rgb(30_70_52/0.25)]" />
                    </span>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className={`font-display text-2xl ${s.destacado ? "" : "text-verde"}`}>{s.titulo}</h3>
                    <p className={`mt-1 font-display text-xl ${s.destacado ? "text-mostaza" : "text-terracota-oscuro"}`}>{s.precio}</p>
                    <p className={`mt-3 flex-1 leading-relaxed ${s.destacado ? "text-crema/85" : "text-texto-suave"}`}>{s.texto}</p>
                    <Link
                      href={s.href}
                      aria-label={`Ver cómo lo hago: ${s.titulo}`}
                      className={`mt-5 inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline ${
                        s.destacado ? "text-mostaza" : "text-terracota-oscuro"
                      }`}
                    >
                      Ver cómo lo hago <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </div>
                  {/* Brillo que recorre la tarjeta al llegar al foco de la
                      noria; lo mueve AnimacionesScroll, sin JS queda oculto. */}
                  <span
                    data-brillo
                    aria-hidden
                    className="pointer-events-none absolute inset-y-[-20%] left-0 w-1/2 opacity-0"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgb(227 167 47 / 0.07) 35%, rgb(255 252 244 / 0.32) 50%, rgb(227 167 47 / 0.07) 65%, transparent)"
                    }}
                  />
                </article>
              ))}
            </div>
          </NoriaServicios>
          <Reveal>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-crema-2 p-7">
              <p className="max-w-xl font-display text-2xl text-verde">
                ¿No sabes qué necesitas? Cuéntame tu idea y te digo qué haría yo, sin compromiso.
              </p>
              <Link href="#contacto" className="inline-flex min-h-12 items-center rounded-full bg-terracota-oscuro px-6 font-semibold text-crema transition hover:bg-[#8F3718]">
                ¿Hablamos?
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="caso-real" className="relative overflow-hidden bg-crema-2/60">
        {/* Orden de capas: foto (z-0) < camión (z-10) < texto (z-20). */}
        <CruceFurgoneta className="pointer-events-none absolute bottom-3 left-0 z-10 w-44 opacity-90 md:w-60">
          <FurgonetaMudanzas className="h-auto w-full" />
        </CruceFurgoneta>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <Reveal className="relative z-0">
            <div className="overflow-hidden rounded-[2rem] border border-borde shadow-[0_12px_32px_rgb(30_70_52/0.12)]">
              <Image
                src="/images/mudanzasandy-preview.webp"
                alt="Captura de la web de Mudanzas Andy, empresa de mudanzas de Barcelona"
                width={1200}
                height={750}
                sizes="(max-width: 768px) calc(100vw - 40px), 540px"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
          <Reveal className="relative z-20">
            <p className="text-sm font-semibold text-terracota-oscuro">Caso real</p>
            <h2 id="caso-real" className="mt-3 font-display text-4xl font-medium leading-tight text-verde">
              Mudanzas Andy, sin cifras de <em className="text-terracota-oscuro">escaparate</em>.
            </h2>
            <p className="mt-4 leading-relaxed text-texto-suave">
              Es el único caso real que enseño, porque es el que he hecho: la
              web de una empresa de mudanzas de Barcelona, clara para
              explicar sus servicios y pedir presupuesto. Los demás trabajos
              que puedas ver por aquí van marcados como ejemplo, nunca como
              clientes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {/* Fondo opaco: el compuesto de la sección (crema-2 al 60 %
                  sobre crema), para que el camión que cruza por detrás
                  no se vea a través del botón. */}
              <Link href="/quien-soy" className="inline-flex min-h-12 items-center rounded-full border-2 border-verde bg-[#F6ECDA] px-6 font-semibold text-verde transition hover:bg-verde hover:text-crema">
                Quién está detrás
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="como-trabajo">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-sm font-semibold text-terracota-oscuro">Cómo trabajo</p>
            <h2 id="como-trabajo" className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-5xl">
              Así de <em className="text-terracota-oscuro">sencillo</em>, paso a paso.
            </h2>
          </Reveal>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <EscenaTienda className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
              <TiendaProceso className="h-auto w-full drop-shadow-[0_16px_28px_rgb(30_70_52/0.14)]" />
            </EscenaTienda>
            <ol className="grid gap-5 sm:grid-cols-2">
            {fasesProceso.map((fase) => (
              <li key={fase.numero}>
                <Reveal className="h-full">
                  <article className="h-full rounded-[1.75rem] border border-borde bg-papel p-7">
                    <p className="font-display text-lg text-terracota-oscuro">{fase.numero}</p>
                    <h3 className="mt-1 font-display text-2xl text-verde">{fase.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-texto-suave">{fase.descripcion}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
          </div>
          <p className="mt-8 text-texto-suave">
            {soporteIncluido}.{" "}
            <Link href="/proceso" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
              Ver el proceso con detalle
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="quien-soy" className="bg-verde text-crema">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-semibold text-mostaza">
              <MapPin aria-hidden className="h-4 w-4" /> Barcelona y comarcas
            </p>
            <h2 id="quien-soy" className="mt-3 max-w-2xl font-display text-4xl font-medium leading-tight md:text-5xl">
              Detrás de webcode hay <em className="text-mostaza">una persona</em>.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-crema/85">
              Llevo más de 5 años haciendo webs. Cuando me escribes, te
              respondo yo; cuando hay que cambiar algo, lo cambio yo. Sin
              intermediarios y sin voz de equipo.
            </p>
            <Link href="/quien-soy" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-mostaza underline-offset-4 hover:underline">
              Conóceme un poco más <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Ilustración de la tienda de esquina, sola y sin texto: va tras
          «quién soy» y antes del contacto, sin competir con el hero. */}
      <section aria-label="Ilustración de la tienda de esquina de webcode" className="bg-crema-2/60">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <figure className="mx-auto w-full max-w-[720px] overflow-hidden rounded-[2rem] border border-borde bg-papel shadow-[0_18px_40px_rgb(30_70_52/0.16)]">
              <Image
                src="/images/ilustracion-tienda-esquina-webcode.svg"
                alt="Ilustración de una tienda de esquina con toldo a rayas, balcones con plantas y un gato en la puerta"
                width={1100}
                height={1000}
                sizes="(max-width: 768px) calc(100vw - 40px), 720px"
                loading="lazy"
                unoptimized
                className="h-auto w-full"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section id="contacto" aria-labelledby="contacto-titulo" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-24">
          <Reveal>
            <p className="text-sm font-semibold text-terracota-oscuro">Contacto</p>
            <h2 id="contacto-titulo" className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-5xl">
              Cuéntame tu <em className="text-terracota-oscuro">idea</em>.
            </h2>
            <p className="mt-4 leading-relaxed text-texto-suave">
              Cuéntame qué negocio tienes y qué quieres conseguir con la web.
              Te respondo yo, sin compromiso. Si prefieres, en la página de{" "}
              <Link href="/contacto" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
                contacto
              </Link>{" "}
              tienes el mismo formulario.
            </p>
            <ul className="mt-6 space-y-3 text-texto-suave">
              <li className="flex gap-2.5"><ShoppingBag aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-terracota-oscuro" /> ¿Vendes productos? Cuéntame qué y cómo los envías.</li>
              <li className="flex gap-2.5"><CalendarCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-terracota-oscuro" /> ¿Trabajas con citas? Dime cómo te las piden ahora.</li>
            </ul>
            <Balanceo className="mt-8 w-36 md:w-44">
              <CartelAbierto className="h-auto w-full drop-shadow-[0_10px_16px_rgb(30_70_52/0.18)]" />
            </Balanceo>
          </Reveal>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
