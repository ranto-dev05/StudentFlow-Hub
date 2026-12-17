# Carrusel

**Estado:** después del MVP (decidido el 17-12-2026).

## Por qué

Tengo pensado hacer un mini carrusel en la parte del centro para colocar eventos, talleres o información importante de la universidad, pero que esté más ambientado a lo que es el alumnado.

## Qué cambia

Propuesta para que el carrusel sea cómodo y accesible:

- **Máximo cinco tarjetas**, cada una con título, fecha, una frase y un enlace a la fuente oficial.
- **Sin avance automático:** el estudiante pasa las tarjetas con flechas o deslizando el dedo. Los carruseles que avanzan solos impiden leer con calma y dificultan la accesibilidad.
- **Indicadores de posición** (puntos) para saber cuántas tarjetas hay.
- **Contenido en un archivo JSON** (RNF-09), con fecha de término en cada tarjeta, para que los eventos pasados desaparezcan solos.

**Ubicación:** después de los contactos esenciales. Se deben mantener siempre las preguntas después del carrusel.

## Por qué no entra en la primera versión

La prioridad es que lo esencial funcione a mediados de febrero. Además, el carrusel exige mantener los eventos al día.

## Para retomarlo

1. Agregar el requisito en `docs/02-requirements.md`.
2. Definir quién actualiza los eventos y desde qué fuentes oficiales.
3. Asignarle un ID en el backlog.
