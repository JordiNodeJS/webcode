# Contribuir a webcode

webcode es el proyecto de una sola persona; este repositorio es público y el código se puede leer y reutilizar como referencia. Si propones un cambio, que sea pequeño y con el porqué claro.

## Antes de tocar código

Lee `.github/copilot-instructions.md`: ahí están el negocio, el diseño «Barrio cálido», las decisiones cerradas y los patrones del código. Las versiones exactas salen de `package.json`.

## Flujo

1. Rama desde `main`.
2. Cambios pequeños y coherentes, siguiendo el código vecino.
3. `pnpm lint` (ESLint), `pnpm typecheck`, `pnpm test` y build completo en verde antes de proponer la subida.
4. Pull request con qué cambia, por qué y cómo se ha verificado.

El gestor de paquetes es pnpm, en la versión fijada en `packageManager` de `package.json`.

## Reglas que no se negocian

- Primera persona y sin promesas inventadas: nada de disponibilidad permanente, tiempos de respuesta ni plazos especificados.
- Precios solo desde `src/lib/precios.ts`; garantía desde `src/lib/garantia.ts`.
- Ningún correo personal ni secreto en el código: variables de entorno.
- Diseño «Barrio cálido» con los tokens de `src/app/globals.css`, sin modo oscuro.
