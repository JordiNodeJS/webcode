# Instrucciones para agentes en webcode

Este repositorio es webcode.es, la web de un único desarrollador que habla directamente con sus clientes. Lee esto antes de tocar código y sigue el código vecino antes que cualquier costumbre de otro proyecto.

## El negocio, en una frase

«Hago webs para tu negocio. Desde tu barrio hasta donde vendas.» Primera persona siempre: único desarrollador, creativo y técnico, sin voz de equipo ni plural. Público: pequeño comercio de barrio, quien vende productos desde su ciudad o comarca, artistas y artesanos.

Decisiones cerradas que ningún cambio debe romper:

- Experiencia: «Más de 5 años», cifra única.
- Mudanzas Andy es el único caso real, con captura y sin enlazar. Las demos son ejemplos marcados como tales, sin cifras ni tecnologías falsas. No inventes clientes, métricas, equipo ni promesas.
- Nada de disponibilidad permanente, tiempos de respuesta ni plazos especificados. El mantenimiento se ofrece sin especificar disponibilidad ni horario.
- Garantía única, desde `src/lib/garantia.ts`: «30 días de soporte incluido tras el lanzamiento».
- Precios solo desde `src/lib/precios.ts`, mostrados sin IVA dicho explícitamente. No copies cifras a textos, metadata ni documentación: compónlas desde la fuente única.
- Servicios en orden de prioridad: desarrollo web, mantenimiento, e-commerce, landing pages, rediseño, reservas, SEO técnico y consultoría al final. El detalle vive en `src/lib/servicios.ts` y el proceso en `src/lib/proceso.ts`.
- No se ofrece Google/Meta Ads, marketing de contenidos, redes sociales, link building ni plataformas no-code. El SEO es técnico: velocidad, estructura y que Google entienda la web.
- Repositorio público: ningún correo personal en el código ni en la documentación. El destino del formulario vive solo en variables de entorno, sin valor de respaldo en el código. `info@webcode.es` y `contacto@webcode.es` no existen como buzones; el segundo es solo el remitente de Resend.

## Diseño vigente: «Barrio cálido»

En producción desde el 31 de diciembre de 2026. Crema, verde botella, terracota y mostaza; logo con toldo sobre la w; Fraunces para titulares e Inter para texto; sin modo oscuro. Los tokens viven en `src/app/globals.css` (`--color-crema`, `--color-verde`, `--color-terracota`, `--color-mostaza` y derivados): usa los tokens, no hex sueltos. Detalle y ejemplos en `.github/WEBCODE-STYLE-REFERENCE.md` y `.github/WEBCODE-STYLE-EXAMPLES.md`. Iconos Lucide. Sin mayúsculas decorativas ni cifras sin respaldo.

## Stack y comandos

Versiones exactas en `package.json`; no las copies a la documentación. Next.js 16 con App Router y Server Components por defecto, React 19, TypeScript estricto, Tailwind CSS v4, GSAP para animaciones, Notion como CMS del blog.

- Gestor de paquetes: pnpm, en la versión fijada en `packageManager`. No cambies ese pin.
- `pnpm lint` corre ESLint. No hay Biome en este repo ni debe introducirse: cualquier documento antiguo que lo afirme está desactualizado.
- `pnpm typecheck`, `pnpm test` (Vitest), `pnpm e2e` (Playwright), `pnpm build`.
- Build completo en verde antes de commitear o subir. Revisa tu propio diff buscando imports y referencias que un borrado haya dejado colgando, y mete el borrado y sus arreglos en el mismo commit.

## Patrones del código

- Busca el componente, la utilidad o la fuente de datos que ya exista antes de crear uno nuevo. Un valor que se repite entre páginas vive en una sola fuente en `src/lib/` y todos sus consumidores leen de ahí.
- Cliente solo cuando hace falta interacción. El Markdown del blog se renderiza en el servidor: `MarkdownRenderer` no lleva `"use client"` a propósito, para que react-markdown y highlight.js no viajen al navegador.
- Formularios: validación Zod en el servidor como fuente de verdad, réplica manual sin dependencias en el cliente (`src/lib/validacion-formularios.ts`) con tests de equivalencia. Si cambias un esquema, actualiza la réplica o el test lo cazará. Envío con Resend y límite de envíos con Upstash y respaldo en memoria (`src/lib/rate-limit.ts`): el intento cuenta antes de leer el cuerpo.
- Animaciones con transform y opacity, respeto a `prefers-reduced-motion` y pausa fuera de pantalla. Efectos vivos pero sutiles, sin artefactos.
- Nada de barrel imports que arrastren librerías pesadas a páginas que no las usan: importa directo del archivo del componente.

## Alcance

Mantén el alcance pedido. Lo que encuentres fuera de alcance se anota como diferido con el punto al que pertenece, sin ampliar el arreglo en silencio. Una decisión comercial que el dueño no haya tomado se deja sin especificar o se le presentan opciones concretas; nunca se rellena con un valor plausible.
