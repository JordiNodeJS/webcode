---
applyTo: "src/components/**/*.{ts,tsx}"
---

# Componentes

- Sigue los patrones del código vecino: Server Components por defecto, cliente solo para interacción, props tipadas en TypeScript estricto.
- Diseño «Barrio cálido»: tokens de `src/app/globals.css` (crema, verde botella, terracota, mostaza), Fraunces en titulares, Inter en texto, iconos Lucide, sin modo oscuro. Referencia en `.github/WEBCODE-STYLE-REFERENCE.md`.
- Busca el componente que ya exista antes de crear uno nuevo. Valores repetidos entre páginas, a una sola fuente en `src/lib/`.
- Animaciones GSAP sutiles con transform y opacity, `prefers-reduced-motion` respetado y pausa fuera de pantalla. Nada flotando ni superpuesto sin querer.
- Textos en primera persona, sin promesas de disponibilidad, plazos ni cifras sin respaldo. Precios desde `src/lib/precios.ts`.
