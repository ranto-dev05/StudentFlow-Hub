---
name: nuevo-cambio
description: Crea la carpeta de un cambio en docs/cambios/ con su propuesta y escenarios (pilar SDD de MC4D), a partir de un Issue o un ID del backlog. Usar antes de implementar cualquier incremento o funcionalidad.
---

# Nuevo cambio

**Entrada:** un número de Issue (`#25`) o un ID del backlog (`SF-002`).

## Pasos

1. Leer el Issue o la fila del backlog (`docs/management/BACKLOG.md`), los requisitos que menciona y `docs/cambios/README.md`.
2. Si ya existe la carpeta del cambio, mostrarla y detenerse.
3. Crear `docs/cambios/<ID>-<nombre-corto>/propuesta.md` con la plantilla de `docs/cambios/README.md`:
   - **Por qué:** el problema, en dos o tres líneas.
   - **Qué cambia:** lista breve de lo que se hará.
   - **Qué no incluye:** lo que queda fuera, para evitar que el alcance crezca.
   - **Escenarios:** uno por comportamiento, con Dado / Cuando / Entonces y el requisito que cumple. El resultado debe poder comprobarse.
   - **Dudas abiertas:** preguntas para el equipo. No inventar respuestas.
4. Cambiar el estado del cambio a `Propuesto` en el backlog.
5. Mostrar la propuesta y pedir aprobación. **No crear `tareas.md` ni implementar** hasta que el equipo apruebe.

## Reglas

- Un cambio por carpeta, con alcance pequeño (MVP).
- Revisar en `docs/03-architecture.md` dónde encaja el cambio (C4) antes de escribir los escenarios.
- Si el cambio necesita datos oficiales que faltan, dejarlos como duda abierta.
- No hacer commit sin autorización.
