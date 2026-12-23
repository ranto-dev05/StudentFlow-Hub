---
name: cerrar-sesion
description: Propone la actualización de PROJECT_STATUS.md y del backlog al terminar una sesión de trabajo, con lo hecho, lo pendiente y el próximo paso.
---

# Cerrar sesión

## Pasos

1. Revisar lo que cambió en la sesión: `git status`, `git log` de la rama y los Issues o Pull Requests tocados.
2. Proponer el nuevo contenido de `docs/management/PROJECT_STATUS.md`, reemplazando el estado anterior, con el formato de la sección 5 de `docs/FORMA_DE_TRABAJO.md`:
   - Fecha, hito, incremento y rama.
   - **Hecho y verificado:** con qué comando o prueba.
   - **Implementado sin validar.**
   - **Bloqueos y preguntas para el equipo.**
   - **Próximo paso:** una sola acción concreta.
3. Actualizar el estado de los cambios en `docs/management/BACKLOG.md`.
4. Mostrar los cambios y esperar aprobación antes de hacer commit.

## Reglas

- No marcar como hecho algo que no se verificó.
- No copiar al estado lo que ya está en Git o en los Issues: enlazarlo.
