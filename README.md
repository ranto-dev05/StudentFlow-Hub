# StudentFlow-Hub

> Una experiencia universitaria más conectada, accesible y organizada.

![Estado](https://img.shields.io/badge/Estado-Planificaci%C3%B3n-blue?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Propuesto-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Development](https://img.shields.io/badge/Development-AI--Assisted-7C3AED?style=flat-square)
![Documentation](https://img.shields.io/badge/Documentation--Driven-Development-2D8659?style=flat-square)

StudentFlow-Hub es una iniciativa estudiantil orientada a mejorar la experiencia de los estudiantes de la Universidad Andrés Bello (UNAB), centralizando información académica, recursos universitarios, orientación estudiantil y herramientas de seguimiento curricular en una sola plataforma web.

El proyecto busca facilitar la adaptación a la vida universitaria y fomentar la autonomía del alumnado mediante una experiencia intuitiva, accesible y didáctica.

**Estado actual:** planificación y definición del alcance inicial. Las funcionalidades y tecnologías descritas representan la propuesta del proyecto, no una implementación finalizada.

## Visión del proyecto

La información necesaria para desenvolverse en la universidad puede encontrarse distribuida entre diferentes canales, dificultando su búsqueda y comprensión, especialmente para los estudiantes nuevos.

StudentFlow-Hub propone reunir estos recursos en un espacio común que pueda evolucionar de acuerdo con las necesidades reales del alumnado, complementando los canales oficiales de la universidad.

## Funcionalidades

La primera versión (MVP) contempla, de manera preliminar:

- **Preguntas frecuentes:** orientación sobre las dudas habituales de los estudiantes.
- **Inscripción de asignaturas:** guía didáctica para la toma de ramos.
- **Recursos universitarios:** contactos de la Mesa de Estudiante de Apoyo y DGDE.
- **Comunidad estudiantil:** acceso a redes sociales oficiales y equipos estudiantiles.
- **Malla curricular interactiva:** visualización de asignaturas y registro de ramos aprobados mediante almacenamiento local.

Las futuras versiones podrán incorporar prerrequisitos, indicadores de avance académico, eventos y nuevas herramientas de orientación estudiantil.

## Enfoque de desarrollo

StudentFlow-Hub propone un ciclo de desarrollo incremental, guiado por documentación y asistido por agentes de inteligencia artificial (AI-Assisted SDLC).

La planificación, el análisis de requisitos, el diseño de arquitectura, la implementación y las pruebas estarán vinculados a documentación versionada. Los agentes deberán consultar el contexto del repositorio, respetar las decisiones aprobadas y registrar sus avances para garantizar la continuidad entre sesiones.

La supervisión humana será parte del proceso de revisión, validación y aprobación de cambios.

## Stack tecnológico

| Tecnología | Propósito |
| --- | --- |
| TypeScript | Lógica de la aplicación y gestión de datos. |
| HTML5 y Tailwind CSS | Interfaz adaptable y accesible. |
| Vite | Desarrollo local y compilación. |
| JSON y LocalStorage | Información académica y persistencia local. |
| Python | Procesamiento y validación de datos. |
| Git y GitHub | Control de versiones y colaboración. |
| GitHub Pages | Publicación de la plataforma. |
| Draw.io | Modelado de arquitectura y procesos. |

El stack inicial será validado durante la etapa de análisis y diseño. No se contempla inicialmente un backend ni un sistema de autenticación.

## Estructura del repositorio

Estructura objetivo, que se incorporará progresivamente:

```text
StudentFlow-Hub/
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── docs/
│   ├── 00-project-context.md
│   ├── 01-planning.md
│   ├── 02-requirements.md
│   ├── 03-architecture.md
│   ├── 04-design.md
│   ├── 05-testing.md
│   ├── 06-deployment.md
│   ├── 07-maintenance.md
│   ├── management/
│   ├── decisions/
│   └── diagrams/
├── src/
├── public/
├── scripts/
└── tests/
```

## Documentación

La documentación del repositorio será la fuente principal de conocimiento del proyecto, tanto para el equipo como para los agentes de IA.

| Documento previsto | Contenido |
| --- | --- |
| `docs/00-project-context.md` | Propósito, visión y contexto general. |
| `docs/01-planning.md` | Problemática, objetivos, alcance y planificación. |
| `docs/02-requirements.md` | Requisitos funcionales y no funcionales. |
| `docs/03-architecture.md` | Arquitectura y modelo C4. |
| `docs/management/` | Estado actual, backlog, roadmap e historial de sesiones. |
| `docs/decisions/` | Registro de decisiones arquitectónicas (ADR). |
| `AGENTS.md` | Reglas de colaboración y recuperación de contexto para agentes. |

Los enlaces directos a los documentos se incorporarán cuando estos sean creados.

## Getting Started

El proyecto se encuentra en planificación. Una vez configurado el entorno de desarrollo, se utilizarán Node.js LTS, npm, Git y Python 3.10 o superior para los scripts de apoyo.

Comandos previstos desde la raíz del repositorio:

```bash
npm install
npm run dev
```

Para verificar la compilación:

```bash
npm run build
```

La guía definitiva se actualizará cuando los comandos hayan sido configurados y validados.

## Roadmap

- [ ] Fase 0 — Contexto y gobierno del agente.
- [ ] Fase 1 — Planificación y validación de la problemática.
- [ ] Fase 2 — Análisis de requisitos y definición del MVP.
- [ ] Fase 3 — Diseño y arquitectura.
- [ ] Fase 4 — Implementación y pruebas.
- [ ] Fase 5 — Despliegue y validación con estudiantes.
- [ ] Fase 6 — Mantenimiento y evolución.

## Contribuciones

StudentFlow-Hub busca ser también un espacio de aprendizaje y colaboración en ingeniería de software.

Las contribuciones se organizarán mediante GitHub Issues, ramas de trabajo y Pull Requests. Los cambios deberán estar alineados con los requisitos, contar con las validaciones correspondientes y mantener actualizada la documentación.

Las reglas detalladas se establecerán en `CONTRIBUTING.md`.

## Seguridad y privacidad

No se almacenarán credenciales ni datos personales de estudiantes en el repositorio. La información universitaria deberá verificarse con fuentes oficiales antes de su publicación.

En el MVP, el progreso curricular se guardará únicamente en el navegador del estudiante y no se sincronizará entre dispositivos.

## Equipo

Proyecto académico desarrollado por estudiantes. Los integrantes, roles y perfiles de GitHub se incorporarán cuando el equipo esté definido.

## Licencia

Proyecto académico sin fines de lucro. Licencia pendiente de definición por el equipo.

---

**StudentFlow-Hub — Conectando estudiantes, información y oportunidades.**
