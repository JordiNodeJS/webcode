"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const enlaces = [
  { href: "/soluciones", texto: "Qué hago" },
  { href: "/proceso", texto: "Cómo trabajo" },
  { href: "/quien-soy", texto: "Quién soy" },
  { href: "/blog", texto: "Guías" },
  { href: "/faqs", texto: "FAQ" }
];

export function HeaderNavigation() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-borde bg-crema/90 backdrop-blur">
      <div className="cuerda-progreso pointer-events-none absolute inset-x-0 top-0 h-1 bg-terracota" aria-hidden />
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 pt-3 md:px-8">
        <Link href="/" aria-label="webcode, inicio" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              aria-current={pathname?.startsWith(e.href) ? "page" : undefined}
              className={cn(
                "text-[0.95rem] font-medium text-verde underline-offset-4 hover:text-terracota-oscuro hover:underline",
                pathname?.startsWith(e.href) && "text-terracota-oscuro underline"
              )}
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="inline-flex min-h-11 items-center rounded-full bg-terracota-oscuro px-5 font-semibold text-crema transition hover:bg-[#8F3718]"
          >
            ¿Hablamos?
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-verde md:hidden"
          aria-expanded={abierto}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {abierto && (
        <nav aria-label="Principal móvil" className="border-t border-borde bg-crema px-5 py-4 md:hidden">
          <ul className="space-y-1">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  className="block rounded-xl px-3 py-3 font-display text-2xl text-verde hover:bg-crema-2"
                >
                  {e.texto}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/contacto"
                onClick={() => setAbierto(false)}
                className="flex min-h-12 items-center justify-center rounded-full bg-terracota-oscuro px-5 font-semibold text-crema"
              >
                ¿Hablamos?
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
