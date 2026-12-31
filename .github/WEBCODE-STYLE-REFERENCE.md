# Referencia visual «Barrio cálido»

Diseño vigente de webcode.es en producción desde el 31 de diciembre de 2026. Si un documento antiguo describe otra paleta, otras fuentes o modo oscuro, está desactualizado: manda esto y manda el código.

## Paleta

Tokens en `src/app/globals.css`. Usa los tokens de Tailwind derivados, no hex sueltos.

| Token | Valor | Uso |
|---|---|---|
| `--color-crema` | `#FAF3E7` | Fondo principal |
| `--color-papel` | `#FFFDF8` | Tarjetas y superficies |
| `--color-verde` | `#1E4634` | Verde botella, texto y acentos |
| `--color-verde-oscuro` | `#143327` | Fondos oscuros puntuales |
| `--color-verde-noche` | `#0E241B` | Footer y escenas nocturnas |
| `--color-verde-medio` | `#2E6B4F` | Acentos secundarios |
| `--color-terracota` | `#C8552E` | Acento principal, llamadas a la acción |
| `--color-terracota-oscuro` | `#A8431F` | Primario y estados hover |
| `--color-terracota-claro` | `#E88A63` | Detalles claros |
| `--color-mostaza` | `#E3A72F` | Acento cálido puntual |
| `--color-texto-suave` | `#4C6154` | Texto secundario |
| `--color-borde` | `#DCC9A8` | Bordes |

Sin modo oscuro: la web es clara siempre. Los fondos oscuros son secciones puntuales en verde, no un tema.

## Tipografía

- Fraunces para titulares, Inter para texto. Cargadas con `next/font/google` en `src/app/layout.tsx`.
- Sin mayúsculas decorativas en etiquetas ni botones.

## Marca

- Logo: la palabra webcode como logotipo, con un toldo sobre la w. Sin nombre personal en el logo.
- Iconos Lucide, un solo sistema.
- Escenas ilustradas del barrio (edificios, hojas, gato) en SVG y animaciones GSAP sutiles: transform y opacity, `prefers-reduced-motion` respetado, pausa fuera de pantalla.

## Voz

Primera persona, trato directo, sin humo de agencia. Eslogan: «Hago webs para tu negocio. Desde tu barrio hasta donde vendas.» Ejemplos de tono en `.github/WEBCODE-STYLE-EXAMPLES.md`. Nada de disponibilidad permanente, tiempos de respuesta ni plazos especificados, y ninguna cifra sin respaldo.
