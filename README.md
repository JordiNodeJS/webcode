# webcode

Hago webs para tu negocio. Desde tu barrio hasta donde vendas.

Soy el único desarrollador, creativo y técnico de webcode y hablo directamente con cada cliente, sin intermediarios. Hago webs para el pequeño comercio de barrio, para quien vende productos desde su ciudad o comarca y para artistas y artesanos que muestran su obra. Más de 5 años de experiencia.

Este repositorio es la web de webcode.es, en producción con el diseño «Barrio cálido»: crema, verde botella, terracota y mostaza, logo con toldo sobre la w, Fraunces para titulares e Inter para texto, sin modo oscuro.

## Servicios

En orden de prioridad: desarrollo web, mantenimiento, e-commerce, landing pages, rediseño, reservas, SEO técnico y consultoría. El detalle vive en `src/lib/servicios.ts` y los precios en `src/lib/precios.ts`, que es la única fuente: no copies cifras a otros archivos. Los precios se muestran sin IVA, dicho explícitamente en la web.

No ofrezco Google/Meta Ads, marketing de contenidos, redes sociales, link building ni plataformas no-code. El SEO que ofrezco es técnico: velocidad, estructura y que Google entienda la web.

Mudanzas Andy es mi único caso real, contado con captura y sin enlazar. Las demos del portfolio son ejemplos y van marcadas como tales.

## Stack

Las versiones exactas salen de `package.json`, no de este README. En resumen: Next.js 16 con App Router, React 19, TypeScript estricto, Tailwind CSS v4, iconos Lucide, GSAP para animaciones, Notion como CMS del blog, Resend para el formulario de contacto y Upstash Redis para su límite de envíos. El lint es ESLint.

## Desarrollo

```bash
pnpm install
pnpm dev
```

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript sin emitir |
| `pnpm test` | Tests unitarios con Vitest |
| `pnpm e2e` | Tests con Playwright |

El gestor de paquetes es pnpm, en la versión fijada en `packageManager` de `package.json`.

## Notas para quien toque el código

- Las reglas para agentes están en `.github/copilot-instructions.md` y en `.github/instructions/`. La referencia visual es `.github/WEBCODE-STYLE-REFERENCE.md`.
- Valores que se repiten entre páginas viven en una sola fuente en `src/lib/`: precios en `precios.ts`, garantía en `garantia.ts`, proceso en `proceso.ts`, servicios en `servicios.ts`.
- El formulario de contacto envía con Resend y tiene límite de envíos con Upstash y respaldo en memoria (`src/lib/rate-limit.ts`). La validación es Zod en el servidor, con una réplica manual en el cliente y tests de equivalencia (`src/lib/validacion-formularios.ts`).
- El Markdown del blog se renderiza en el servidor (`MarkdownRenderer` es componente de servidor a propósito).
- Este repositorio es público: ningún correo personal en el código. El destino del formulario vive solo en variables de entorno.
