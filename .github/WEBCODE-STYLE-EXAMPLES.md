# Ejemplos de estilo y tono

Ejemplos cortos del diseño «Barrio cálido» y de la voz de webcode. La referencia completa es `.github/WEBCODE-STYLE-REFERENCE.md` y los tokens viven en `src/app/globals.css`.

## Tono: así sí

- «Hago webs para tu negocio. Desde tu barrio hasta donde vendas.»
- «Tratas directamente conmigo: soy quien diseña, programa y mantiene tu web.»
- «Más de 5 años haciendo webs para negocios como el tuyo.»
- Precios compuestos desde `src/lib/precios.ts`, sin IVA dicho explícitamente.
- Garantía desde `src/lib/garantia.ts`: «30 días de soporte incluido tras el lanzamiento».

## Tono: así no

- Plural de equipo («ofrecemos», «nuestro equipo»): es una sola persona.
- Promesas de disponibilidad, tiempos de respuesta o plazos que el dueño no haya fijado.
- Clientes, métricas o resultados inventados. Mudanzas Andy es el único caso real; las demos se marcan como ejemplo.
- Servicios que no se ofrecen: anuncios en Google o Meta, redes sociales, link building, plataformas no-code.

## Componentes

- Tarjeta sobre papel: fondo `--color-papel`, borde `--color-borde`, texto verde botella, acento terracota.
- Botón principal: terracota oscuro con texto crema. Botón secundario: borde verde sobre crema.
- Titulares en Fraunces, cuerpo en Inter, iconos Lucide.
- Animación de entrada al hacer scroll con GSAP, sutil y con `prefers-reduced-motion` respetado. Nada que flote, se superponga o pase por la capa equivocada: las bases se asientan y las sombras de contacto van pegadas.
