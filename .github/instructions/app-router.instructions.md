---
applyTo: "src/app/**/*.{ts,tsx}"
---

# App Router y rutas API

- Server Components por defecto. `"use client"` solo donde haya interacción real, y en el componente más pequeño posible. El Markdown del blog se renderiza en el servidor a propósito.
- Metadata y textos SEO componen los precios desde `src/lib/precios.ts`; ningún literal de precio en títulos ni descripciones.
- Rutas API: valida el cuerpo con Zod en el servidor, limita el tamaño antes de parsear y devuelve errores sin detalle interno. Los formularios cuentan el intento en el límite de envíos antes de leer el cuerpo (`src/lib/rate-limit.ts`).
- Ningún secreto ni correo personal en el código: variables de entorno, sin valores de respaldo que expongan datos.
- Importa directo del archivo del componente; los barrel imports arrastran librerías pesadas a páginas que no las usan.
