# AGENTS.md

Guía para agentes de IA que trabajan en StudentFlow-Hub.

| Dato | Valor |
| --- | --- |
| Repositorio | `ranto-dev05/StudentFlow-Hub` |
| Rama de integración | `develop` (ramas nuevas siempre desde aquí) |
| Rama estable | `main` (solo recibe `develop` por Pull Request) |
| Idioma | Español para documentos, commits, Issues y Pull Requests |

## Leer primero

1. `docs/management/PROJECT_STATUS.md`: estado actual y próximo paso.
2. `docs/FORMA_DE_TRABAJO.md`: su sección 0 resume el proyecto e indica qué más leer según la tarea.
3. `docs/management/BACKLOG.md`: orden y estado de los cambios.

Verificar el estado real con `git status` y los Issues abiertos; no confiar solo en el historial del chat.

## Reglas que no se rompen

- **Nunca datos personales en el repositorio:** correos, nombres completos, teléfonos, RUT ni capturas que los muestren. Lo que entra en un commit queda en el historial (Issues #24 y #34).
- **Nunca direcciones de red reales en el repositorio ni en los Issues:** direcciones IP (como la línea `Network` de Vite), nombres de redes wifi ni capturas que los muestren. `localhost` sí se puede usar, porque cada persona llega a su propio computador.
- **Issues solo para fallas o bugs de la página.** Las pruebas pendientes, las tareas y las decisiones se registran en `docs/cambios/` y en `docs/management/PROJECT_STATUS.md`.
- **Consultar antes de cada cambio:** mostrar el texto exacto y esperar una respuesta pensada de la responsable del proyecto. Aprobar un plan no aprueba sus textos.
- **Nunca inventar datos universitarios:** ramos, créditos, fechas ni contactos. Si falta un dato oficial, queda como pendiente.
- **Nunca usar logos ni colores oficiales de la UNAB.**
- **Siempre** enlace a la fuente oficial y fecha de verificación en cada sección.
- **Conservar las palabras de quien escribió** un documento: corregir lo mínimo.
- **No hacer commit, push ni merge** sin autorización. No integrar directo en `main` ni en `develop`.

## Flujo de un cambio

El proyecto sigue **MC4D** (MVP + C4 + SDD), definido en la sección 2 de `docs/FORMA_DE_TRABAJO.md`.

| Paso | Acción | Skill |
| --- | --- | --- |
| 1 | Crear la carpeta del cambio y su propuesta con escenarios | `/nuevo-cambio` |
| 2 | Esperar la aprobación del equipo | — |
| 3 | Implementar solo lo aprobado, en una rama desde `develop` | — |
| 4 | Verificar cada escenario y registrar resultados reales | `/verificar-pagina` |
| 5 | Abrir un Pull Request hacia `develop` con `Closes #N` | — |
| 6 | Actualizar el estado del proyecto | `/cerrar-sesion` |

Las skills están en `.claude/skills/`. Las plantillas de cada cambio, en `docs/cambios/README.md`.

## Etiquetas de GitHub

Cada Issue lleva una prioridad (`priority: high`, `priority: medium` o `priority: low`) y al menos un tipo (`feature`, `design`, `data`, `documentation`, `chore`, `bug`, `accessibility` o `question`).
