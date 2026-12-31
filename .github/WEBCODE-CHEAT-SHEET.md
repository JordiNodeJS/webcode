# webcode en una página

- Negocio: «Hago webs para tu negocio. Desde tu barrio hasta donde vendas.» Una sola persona, primera persona, trato directo. Más de 5 años. Mudanzas Andy, único caso real; demos marcadas como ejemplo.
- Público: pequeño comercio de barrio, quien vende productos desde su ciudad o comarca, artistas y artesanos.
- Servicios en orden: desarrollo web, mantenimiento, e-commerce, landing pages, rediseño, reservas, SEO técnico, consultoría. Detalle en `src/lib/servicios.ts`.
- Precios: solo `src/lib/precios.ts`, sin IVA dicho explícitamente. Garantía: `src/lib/garantia.ts`. Proceso: `src/lib/proceso.ts`.
- Sin disponibilidad permanente, tiempos de respuesta ni plazos especificados. Sin Ads, redes sociales, link building ni no-code.
- Diseño «Barrio cálido»: crema, verde botella, terracota, mostaza; Fraunces + Inter; toldo sobre la w; sin modo oscuro. Tokens en `src/app/globals.css`.
- Stack: Next.js 16, React 19, TypeScript estricto, Tailwind v4, Lucide, GSAP, Notion para el blog, Resend + Upstash en formularios. Versiones en `package.json`. pnpm fijado en `packageManager`; lint ESLint.
- Comandos: `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm e2e`. Build en verde antes de subir.
- Reglas completas: `.github/copilot-instructions.md`.
