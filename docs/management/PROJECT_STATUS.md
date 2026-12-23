# Estado del proyecto

Estado actual y próximo paso. Se actualiza cada lunes y cuando cambia un hito, reemplazando el estado anterior (el historial queda en Git).

**Actualizado:** 23-12-2026 · **Hito:** H2, encuesta de validación (extendida hasta el 06-01-2027) · **Incremento:** SF-001 propuesto, sin iniciar · **Rama:** `docs/trabajo-individual`

## Resumen

El hito H1 se cerró el 17-12-2026: la primera versión de la documentación está en `main` (Pull Request #20). Todavía no hay código: `src/`, `public/`, `scripts/` y `tests/` están vacías y no existe `package.json`.

Desde entonces, `develop` sumó la metodología MC4D, `AGENTS.md`, la licencia y la propuesta del Issue #35. Llevarlos a `main` se sigue en el Issue #38.

## Hecho

| Documento | Estado |
| --- | --- |
| Contexto, planificación, requisitos, arquitectura, diseño y pruebas | En `main` |
| README, forma de trabajo, backlog y `docs/cambios/` | En `main` |
| Despliegue (`06`) y mantenimiento (`07`) | Sin contenido todavía |

**Decisiones tomadas en H1:**

- La comunidad estudiantil (RF-09) y el carrusel quedan fuera del MVP.
- Los demás requisitos mantienen su prioridad.
- La paleta es la de la sección 3 de `docs/FORMA_DE_TRABAJO.md`.

**Decisiones del 23-12-2026:**

- Una sola persona desarrolla el proyecto.
- Exportar el progreso (RF-11) y los prerrequisitos (RF-13) salen del MVP.
- Proceso liviano: carpetas en `docs/cambios/` solo para SF-001 a SF-008, sin Issues nuevos y estado actualizado los lunes (sección 2 de `docs/FORMA_DE_TRABAJO.md`).
- La revisión automática mensual de la malla (#35) queda para después del MVP.

## Pendiente

- [ ] Difundir la encuesta (#31) y reunir al menos 20 respuestas antes del 06-01-2027 (H2).
- [ ] Si al 30-12-2026 la encuesta sigue sin respuestas, hacer entrevistas cortas a 3 o 5 estudiantes de segundo y tercer año, sin datos personales (H2).
- [ ] Revisar los resultados y ajustar las prioridades (H3, 07-01 al 08-01-2027).
- [ ] Aprobar la propuesta de SF-001, en `docs/cambios/SF-001-fundamentos/` (antes de H4).
- [ ] Reunir los datos oficiales de la malla, los contactos y las preguntas frecuentes (H4).

Las decisiones abiertas están en la sección 0.4 de `docs/FORMA_DE_TRABAJO.md`.

## Bloqueos y preguntas para el equipo

- **Encuesta de validación:** cerró el 23-12-2026 sin respuestas. Se extendió hasta el 06-01-2027, con difusión y, si hace falta, entrevistas (plan en `docs/01-planning.md`, Issue #33).
- **DGDE:** falta verificar su nombre oficial y sus funciones.
- **Mesa de Estudiante de Apoyo:** falta confirmar su nombre oficial y si se agrega a los contactos (RF-01).

## Próximo paso

Difundir la encuesta extendida (#31). El 30-12-2026, si sigue sin respuestas, coordinar las entrevistas.

## Próximos hitos

| Hito | Fechas |
| --- | --- |
| H2. Cierre de la encuesta extendida | 06-01-2027 |
| H4. Proyecto configurado y datos listos (incluye SF-001) | 28-12-2026 al 04-01-2027 |
| H3. Resultados de la encuesta | 07-01 al 08-01-2027 |
| H5. Primer bloque de funcionalidades | 04-01 al 17-01-2027 |
| H8. Publicación | 08-02 al 12-02-2027 |
