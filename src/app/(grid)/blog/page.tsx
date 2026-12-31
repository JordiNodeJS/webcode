import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/notion";

export const metadata: Metadata = {
  title: "Guías para que tu negocio venda online | webcode",
  description:
    "Guías en llano para pequeños negocios: cuánto cuesta una web, cómo salir en Google Maps, reservas online y vender tus productos desde tu barrio.",
  alternates: { canonical: "https://webcode.es/blog" }
};

export const revalidate = 3600;

function fechaGuia(fecha: string) {
  const d = new Date(fecha);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(d);
}

export default async function GuiasPage() {
  let posts: Awaited<ReturnType<typeof getBlogPosts>>["posts"] = [];
  try {
    posts = (await getBlogPosts(20)).posts;
  } catch {
    posts = [];
  }

  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracota-oscuro">Guías</p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-verde md:text-6xl">
          Guías para tu <em className="text-terracota">negocio</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-texto-suave">
          Explicaciones en llano para vender online desde tu barrio: precios,
          Google, reservas y tienda, sin jerga de programador.
        </p>
        {posts.length > 0 ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.id}>
                <article className="h-full rounded-[1.75rem] border border-borde bg-papel p-7">
                  <h2 className="font-display text-2xl leading-snug text-verde">
                    <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:text-terracota-oscuro hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  {fechaGuia(post.date) && (
                    <p className="mt-2 text-sm text-texto-suave">
                      <time dateTime={post.date}>{fechaGuia(post.date)}</time>
                      {post.readTime ? ` · ${post.readTime} min de lectura` : ""}
                    </p>
                  )}
                  {post.excerpt && (
                    <p className="mt-2 leading-relaxed text-texto-suave">{post.excerpt}</p>
                  )}
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-label={`Leer la guía: ${post.title}`}
                    className="mt-4 inline-block py-2 font-semibold text-terracota-oscuro underline-offset-4 hover:underline"
                  >
                    Leer la guía
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-[1.75rem] border border-borde bg-papel p-7 text-texto-suave">
            Estoy preparando las primeras guías. Mientras tanto, si tienes una
            duda concreta sobre tu negocio,{" "}
            <Link href="/contacto" className="font-semibold text-terracota-oscuro underline-offset-4 hover:underline">
              pregúntame directamente
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
