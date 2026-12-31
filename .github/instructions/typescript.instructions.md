---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# TypeScript

- Modo estricto, sin `any` ni `@ts-ignore` salvo justificación escrita junto al código.
- Tipos junto a su fuente de datos; los valores compartidos viven en `src/lib/` (precios, garantía, proceso, servicios) y se importan, no se copian.
- Validación de entrada con Zod en el servidor. La réplica manual de cliente (`src/lib/validacion-formularios.ts`) se actualiza a la vez que el esquema; los tests de equivalencia lo comprueban.
- `pnpm typecheck` y `pnpm lint` (ESLint) en verde antes de subir.
