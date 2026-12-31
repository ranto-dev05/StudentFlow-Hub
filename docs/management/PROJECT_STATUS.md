# Estado del proyecto

Estado actual y próximo paso. Se actualiza cada lunes y cuando cambia un hito, reemplazando el estado anterior (el historial queda en Git).

**Actualizado:** 30-12-2026 · **Hito:** H4, proyecto configurado y datos listos · **Incremento:** SF-001, en curso · **Rama:** `chore/initial-setup`

## Resumen

Empezó el código. SF-001 está aprobado y su base técnica quedó en la rama `chore/initial-setup` (commit `09eb331`): Vite 8, TypeScript 7 y Tailwind CSS 4, con una página que muestra el título del proyecto. Falta verificarlo y abrir el Pull Request hacia `develop`.

Antes de empezar, `develop` se llevó a `main` con el Pull Request #42, que cerró el Issue #38.

## Hecho y verificado

| Qué | Cómo se comprobó |
| --- | --- |
| `develop` integrado en `main` (#42) | `git diff origin/main origin/develop` sin diferencias |
| Dependencias instaladas | `npm install`: 0 vulnerabilidades |
| La página levanta en local | `npm run dev` abre en `http://localhost:5173`; consola sin errores después de agregar el ícono vacío |
| La compilación funciona | `npm run build` termina sin errores y genera `dist/` |
| Ancho de 360 px | Vista de dispositivo del navegador: el título se lee completo, sin desplazamiento horizontal |

**Decisiones del 30-12-2026:**

- SF-001 queda aprobado.
- La responsable del proyecto escribe el código de la página; el agente explica, guía y revisa, y no construye páginas ni componentes por su cuenta.
- La ruta base `/StudentFlow-Hub/` se aplica al compilar y en la vista previa; en desarrollo se usa la raíz.
- El ícono de la pestaña queda vacío hasta SF-002, junto con la identidad visual.

## Implementado sin validar

- La prueba en un celular real (escenario de RNF-01). Hasta ahora solo se probó con la vista de dispositivo del navegador.
- `verificacion.md` de SF-001 está sin escribir.

## Pendiente

- [ ] Escribir `docs/cambios/SF-001-fundamentos/verificacion.md` y probar en un celular real.
- [ ] Actualizar el README y abrir el Pull Request de SF-001 hacia `develop`.
- [ ] Revisar las respuestas de la encuesta (#31). Si no hay, hacer entrevistas cortas a 3 o 5 estudiantes de segundo y tercer año, sin datos personales (H2, cierre el 06-01-2027).
- [ ] Revisar los resultados y ajustar las prioridades (H3, 07-01 al 08-01-2027).
- [ ] Reunir los datos oficiales de la malla, los contactos y las preguntas frecuentes (H4).

Las decisiones abiertas están en la sección 0.4 de `docs/FORMA_DE_TRABAJO.md`.

## Bloqueos y preguntas para el equipo

- **Encuesta de validación:** en esta sesión no se revisó si llegaron respuestas. El plan sin respuestas está en `docs/01-planning.md` (Issue #33).
- **Prueba en celular real:** el firewall de Windows bloquea la conexión al servidor local (Issue #43). Se resuelve publicando en GitHub Pages dentro de SF-001 (decidido el 31-12-2026).
- **DGDE:** falta verificar su nombre oficial y sus funciones.
- **Mesa de Estudiante de Apoyo:** falta confirmar su nombre oficial y si se agrega a los contactos (RF-01).

## Próximo paso

Escribir `verificacion.md` de SF-001 con los resultados de esta sesión.

## Próximos hitos

| Hito | Fechas |
| --- | --- |
| H4. Proyecto configurado y datos listos (incluye SF-001) | 28-12-2026 al 04-01-2027 |
| H2. Cierre de la encuesta extendida | 06-01-2027 |
| H3. Resultados de la encuesta | 07-01 al 08-01-2027 |
| H5. Primer bloque de funcionalidades | 04-01 al 17-01-2027 |
| H8. Publicación | 08-02 al 12-02-2027 |
