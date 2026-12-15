# Arquitectura

Arquitectura general de StudentFlow-Hub, documentada con los dos primeros niveles del modelo C4.

## 1. Descripción general

StudentFlow-Hub es una iniciativa estudiantil orientada a mejorar la experiencia universitaria de los estudiantes nuevos de Ingeniería en Computación e Informática de la Universidad Andrés Bello (UNAB), mediante una plataforma web centralizada, intuitiva, accesible y didáctica.

La plataforma busca complementar los recursos institucionales existentes, sin reemplazar los canales oficiales de la universidad.

StudentFlow-Hub se plantea inicialmente como una aplicación web estática y modular, con una arquitectura sencilla que permita evolucionar progresivamente. No tiene servidor propio ni base de datos: toda su lógica se ejecuta en el navegador del estudiante.

## 2. Nivel 1: Contexto (C1)

Quién usa la plataforma y con qué sistemas externos se relaciona.

```mermaid
flowchart LR
    E["Estudiante nuevo de Informática"]
    EQ["Equipo StudentFlow-Hub"]
    S["StudentFlow-Hub<br/>sitio web estático"]
    U["Sitios oficiales de la UNAB"]
    R["Redes sociales oficiales"]
    F["Formulario de comentarios externo"]
    M["Medición de visitas sin cookies"]

    E -->|"consulta información y marca ramos"| S
    EQ -->|"publica y actualiza el contenido"| S
    S -->|"enlaza como fuente oficial"| U
    S -->|"enlaza"| R
    S -->|"enlaza"| F
    S -->|"cuenta visitas anónimas"| M
```

| Elemento | Tipo | Descripción |
| --- | --- | --- |
| Estudiante nuevo | Persona | Usuario principal. Accede desde un computador, tablet o celular. |
| Equipo StudentFlow-Hub | Persona | Mantiene el código y verifica y actualiza el contenido. |
| Sitios oficiales de la UNAB | Sistema externo | Fuente oficial a la que enlaza cada sección (RNF-03). |
| Redes sociales oficiales | Sistema externo | Canales de la carrera y del centro de alumnos. |
| Formulario de comentarios | Sistema externo | Recoge la experiencia de los estudiantes sin necesidad de servidor (RF-08). |
| Medición de visitas | Sistema externo | Cuenta visitas de forma anónima, sin cookies (RNF-10). |

## 3. Nivel 2: Contenedores (C2)

Las piezas que componen la plataforma y cómo se comunican.

```mermaid
flowchart TB
    subgraph GP["GitHub Pages"]
        A["Archivos estáticos<br/>HTML, CSS y JavaScript compilados por Vite"]
        J[("Archivos JSON<br/>preguntas frecuentes, contactos, malla")]
    end

    subgraph NAV["Navegador del estudiante"]
        W["Aplicación web<br/>TypeScript + Tailwind CSS"]
        L[("LocalStorage<br/>progreso de la malla")]
    end

    P["Scripts Python<br/>fuera de la aplicación"]
    X["Archivo de respaldo<br/>del estudiante"]

    A -->|"se descarga"| W
    J -->|"se lee"| W
    W <-->|"guarda y lee el progreso"| L
    W <-->|"exporta e importa"| X
    P -.->|"preparan y validan los datos"| J
```

| Contenedor | Tecnología | Responsabilidad |
| --- | --- | --- |
| Aplicación web | HTML5, Tailwind CSS, TypeScript | Muestra el contenido y gestiona la interacción del estudiante. |
| Archivos JSON | JSON | Guardan el contenido (preguntas frecuentes, contactos, malla) separado del código, para que cualquier integrante pueda actualizarlo (RNF-09). |
| LocalStorage | API del navegador | Guarda el progreso de la malla solo en el dispositivo del estudiante (RNF-06). |
| Archivo de respaldo | Archivo descargable | Permite llevar el progreso a otro dispositivo o navegador (RF-11). |
| Scripts Python | Python | Procesan y validan los datos académicos antes de publicarlos. No forman parte de la aplicación publicada. |

## 4. Arquitectura tecnológica

### Frontend

- **HTML5:** estructura semántica de la aplicación.
- **Tailwind CSS:** diseño visual y consistencia de interfaces.
- **TypeScript:** lógica de negocio, interactividad y tipado.
- **Vite:** entorno de desarrollo y compilación.

Inicialmente no se contempla la incorporación de frameworks frontend complejos, servidores de aplicaciones ni sistemas de autenticación.

### Gestión de datos

- **JSON:** almacenamiento de información académica estructurada.
- **LocalStorage:** persistencia local del progreso académico y de las preferencias.
- **Python:** procesamiento, transformación y preparación de datos académicos cuando sea necesario.

Python funcionará como herramienta de procesamiento independiente y no como servidor backend de la aplicación inicial.

### Infraestructura

- **GitHub:** alojamiento del repositorio y colaboración.
- **GitHub Pages:** publicación de la aplicación web.
- **GitHub Actions** (previsto): automatización de validaciones, compilación y despliegue.

La arquitectura inicial no requerirá un servidor backend ni una base de datos remota.

## 5. Módulos funcionales

La plataforma estará organizada en módulos independientes, evitando dependencias innecesarias entre funcionalidades.

| Módulo | Descripción | Requisitos |
| --- | --- | --- |
| Contactos y "¿A quién acudo?" | Contactos esenciales en un lugar destacado y orientación sobre a quién dirigirse según la situación. | RF-01, RF-10 |
| Preguntas frecuentes | Información relacionada con dudas habituales de los estudiantes, con búsqueda por palabra clave. | RF-02, RF-03 |
| Guía de toma de ramos | Información sobre el proceso de inscripción de asignaturas, paso a paso y con imágenes. | RF-04 |
| Malla curricular interactiva | Visualización de asignaturas por semestre, registro de ramos aprobados, visualización del avance y de los créditos, y relaciones de prerrequisitos. | RF-05, RF-06, RF-07, RF-11, RF-12, RF-13 |
| Comentarios | Enlace al formulario externo de retroalimentación. | RF-08 |
| Comunidad estudiantil | Acceso a redes sociales oficiales y equipos estudiantiles. **Pendiente de decisión (Issue #6).** | RF-09 |

Los créditos y los prerrequisitos de cada ramo se guardan en el archivo JSON de la malla, obtenidos de la malla oficial de la carrera. Las relaciones de prerrequisitos tienen prioridad Media: si el plazo no alcanza, pasan a la siguiente versión.

## 6. Flujo de datos

El estudiante accederá a StudentFlow-Hub mediante un navegador web desde un computador, tablet o dispositivo móvil.

1. El estudiante abre la página y el navegador descarga los archivos estáticos desde GitHub Pages.
2. La aplicación lee los archivos JSON y muestra el contenido de cada módulo.
3. Si el estudiante ya había marcado ramos, la aplicación recupera su progreso desde LocalStorage.
4. Al marcar o desmarcar un ramo, el cambio se guarda de inmediato en LocalStorage.
5. Si quiere cambiar de dispositivo, exporta su progreso a un archivo y lo importa en el otro.

Inicialmente no existirá sincronización entre dispositivos ni cuentas de usuario. El progreso de la malla no se envía a ningún servidor.

## 7. Decisiones de arquitectura

| Decisión | Justificación | Relacionado |
| --- | --- | --- |
| Sitio estático, sin backend | El MVP no necesita cuentas ni datos compartidos. Reduce costos, complejidad y riesgos de seguridad, y puede publicarse gratis. | Restricciones del contexto |
| Contenido en archivos JSON | Permite actualizar la información sin modificar el código. Mitiga el riesgo de información desactualizada y la dependencia de una sola persona. | RNF-09, riesgos 1 y 8 |
| Progreso en LocalStorage | Guarda el avance sin servidor y sin datos personales. | RNF-02, RNF-06 |
| Exportar e importar el progreso | Compensa la falta de sincronización entre dispositivos. | RF-11, riesgo 6 |
| Publicación en GitHub Pages | Gratuito, integrado con el repositorio y estable. | Riesgo 10 |
| Sin framework frontend | El alcance del MVP no lo requiere; TypeScript es suficiente y reduce la curva de aprendizaje. | — |
| Formulario y medición externos | Recogen comentarios y visitas sin servidor propio y sin cookies. | RF-08, RNF-10 |

Las decisiones relevantes podrán registrarse en detalle como ADR en `docs/decisions/`.

## 8. Seguridad, accesibilidad y mantenibilidad

El proyecto deberá considerar:

- Protección de credenciales.
- Privacidad de los estudiantes (RNF-02, RNF-10).
- Validación de datos.
- Seguridad de dependencias.
- Accesibilidad web (RNF-08).
- Diseño responsive y compatibilidad con dispositivos móviles (RNF-01).
- Modularidad.
- Facilidad de mantenimiento (RNF-09).
- Actualización de información académica (RNF-04).
- Trazabilidad de los cambios.
- Identificación de errores y riesgos técnicos.

## 9. Evolución del proyecto

La arquitectura inicial estará orientada a la simplicidad, pero deberá permitir evaluar futuras ampliaciones, tales como:

- Incorporación de otras carreras y sedes.
- Sistemas de autenticación.
- Bases de datos.
- Backend y APIs.
- Sincronización entre dispositivos.
- Servicios en la nube.
- Integraciones institucionales.
- Asistentes inteligentes.
- Automatización avanzada de la gestión de información.

Estas posibilidades corresponden a una evolución futura y no forman parte obligatoria del MVP.

---

## Anexo: contenido por reubicar

Estas secciones describen cómo trabaja el equipo (metodología, herramientas y procesos), no cómo está construido el sistema. Se conservan tal como fueron escritas hasta moverlas a su documento correspondiente.

### A. Origen y planificación → mover a `docs/01-planning.md`

El proyecto comienza con la identificación de una problemática y el planteamiento de interrogantes que permitan comprender las necesidades reales del alumnado.

Las principales preguntas son:

- ¿Qué es StudentFlow-Hub?
- ¿Por qué queremos desarrollar esta plataforma?
- ¿A quién está dirigida?
- ¿Cómo ayudará al alumnado?
- ¿Qué necesidades debe satisfacer?
- ¿Qué funcionalidades son indispensables?
- ¿Qué tecnologías debemos utilizar?
- ¿Cómo garantizaremos su accesibilidad?
- ¿Qué riesgos técnicos podrían presentarse?
- ¿Cómo podrá mantenerse y evolucionar en el futuro?

Estas interrogantes constituyen el punto de partida para la planificación, investigación, recopilación de información y análisis de requisitos.

### B. Metodología de desarrollo → mover a `README.md` (sección "Enfoque de desarrollo")

StudentFlow-Hub se desarrollará mediante la combinación de los siguientes enfoques:

**Software Development Life Cycle (SDLC).** Establece las etapas del ciclo de vida del software:

1. Planificación.
2. Análisis de requisitos.
3. Diseño.
4. Implementación.
5. Pruebas.
6. Despliegue.
7. Mantenimiento y evolución.

El desarrollo será incremental e iterativo, permitiendo regresar a etapas anteriores cuando se identifiquen nuevas necesidades o mejoras.

**Minimum Viable Product (MVP).** Permitirá definir una primera versión funcional del producto, priorizando las necesidades esenciales del alumnado. El objetivo será validar la utilidad de la plataforma antes de incorporar funcionalidades o tecnologías de mayor complejidad.

**C4 Model.** Se utilizará para representar y documentar la arquitectura del sistema mediante distintos niveles de abstracción:

- C1 — System Context: relación entre estudiantes, sistema y recursos externos.
- C2 — Containers: aplicaciones, almacenamiento y servicios que componen el sistema.
- C3 — Components: organización interna de los módulos y sus responsabilidades.
- C4 — Code: implementación detallada de componentes críticos, cuando sea necesario.

**Documentation-Driven Development.** La documentación será desarrollada antes y durante la implementación, estableciendo una fuente de conocimiento centralizada, versionada y verificable. Los requisitos, decisiones, restricciones y objetivos deberán estar documentados antes de implementar funcionalidades.

**AI-Assisted SDLC.** Se incorporarán agentes de inteligencia artificial como asistentes durante las distintas etapas del ciclo de vida del software. Los agentes podrán colaborar en investigación, planificación, análisis de requisitos, diseño arquitectónico, generación de código, revisión de código, pruebas, documentación, identificación de riesgos y mantenimiento. Las decisiones relevantes deberán mantenerse bajo supervisión humana.

**Context Engineering.** Se establecerá un sistema de gestión del contexto que permita a los agentes recuperar el conocimiento del proyecto desde el repositorio, evitando depender exclusivamente del historial de conversaciones.

### C. Arquitectura documental → mover a `README.md` (sección "Documentación")

> Revisar: varios de estos documentos no existen y no están en la estructura del README (`CLAUDE.md`, `SESSION_LOG.md`, `ROADMAP.md`, `BACKLOG.md`, `BRANCHING.md`, `COMMIT_CONVENTIONS.md`). Decidir en equipo si se crean.

La documentación constituirá la fuente principal de conocimiento de StudentFlow-Hub. El repositorio dispondrá de una estructura documental organizada por responsabilidades:

- README.md: presentación general del proyecto.
- AGENTS.md: instrucciones generales para agentes de IA.
- CLAUDE.md: instrucciones específicas para Claude Code.
- CONTRIBUTING.md: normas de colaboración.
- CHANGELOG.md: historial de cambios relevantes.
- docs/: documentación centralizada.
- PROJECT_STATUS.md: estado actual del proyecto.
- SESSION_LOG.md: historial de sesiones de desarrollo.
- ROADMAP.md: planificación de etapas futuras.
- BACKLOG.md: requisitos y tareas pendientes.
- ADR: registro de decisiones arquitectónicas.
- BRANCHING.md: estrategia de ramas.
- COMMIT_CONVENTIONS.md: convenciones de commits.

El agente deberá consultar esta documentación antes de intervenir en el proyecto y actualizar los documentos correspondientes después de cada avance relevante.

### D. Herramientas y entorno de trabajo → mover a `CONTRIBUTING.md` (calidad del software → `docs/05-testing.md`)

**Desarrollo:** Visual Studio Code, Node.js, npm, Git, GitHub, GitHub CLI y Python.

**Inteligencia artificial:** Claude Code, Kiro, GitHub Copilot (si se decide incorporar) y otros agentes compatibles con el flujo documental. Todos los agentes deberán compartir una misma fuente principal de conocimiento.

**Gestión y documentación:** Markdown, Mermaid, GitHub Issues, GitHub Projects, Architecture Decision Records (ADR) y C4 Model.

**Calidad del software.** Se propone evaluar e incorporar progresivamente: ESLint (análisis estático del código), Prettier (estandarización del formato), Vitest (pruebas unitarias), Playwright (pruebas de navegación y comportamiento) y SonarQube (análisis de calidad y deuda técnica). Estas herramientas deberán incorporarse según las necesidades reales del proyecto.

### E. Control de versiones y colaboración → mover a `CONTRIBUTING.md`

> Revisar: la estrategia acordada usa las ramas temporales `feature/`, `docs/`, `fix/` y `refactor/` (y `hotfix/` opcional). Este texto agrega `test/`, `chore/` y `release/`, y propone Conventional Commits, que el equipo aún no usa. Decidir en equipo antes de moverlo.

El proyecto utilizará Git y GitHub mediante una estrategia basada en GitFlow simplificado.

Ramas permanentes: `main` (versión estable) y `develop` (integración de cambios).

Ramas temporales: `feature/*`, `docs/*`, `fix/*`, `hotfix/*`, `refactor/*`, `test/*`, `chore/*` y `release/*`.

Los cambios deberán integrarse mediante Pull Requests, revisión humana y validaciones automatizadas cuando estén configuradas. Se utilizarán Conventional Commits para mantener un historial comprensible y trazable.

### F. Flujo de trabajo de los agentes → mover a `AGENTS.md`

Cada agente deberá seguir un procedimiento definido:

1. Recuperar el contexto del proyecto.
2. Consultar la documentación.
3. Verificar el estado del repositorio.
4. Identificar los requisitos correspondientes.
5. Analizar la tarea asignada.
6. Proponer un plan de implementación.
7. Implementar los cambios autorizados.
8. Ejecutar las validaciones correspondientes.
9. Actualizar la documentación.
10. Registrar las decisiones y avances.
11. Preparar los cambios para revisión humana.
12. Dejar el contexto disponible para futuras sesiones.

El conocimiento del proyecto deberá permanecer en el repositorio y no depender de un agente específico.

### G. Integración y despliegue continuo → mover a `docs/06-deployment.md`

El flujo de CI/CD previsto utilizará GitHub Actions. Proceso general:

1. El desarrollador o agente realiza cambios en una rama temporal.
2. Se crea un Pull Request.
3. Se ejecuta el análisis estático.
4. Se ejecutan las pruebas automatizadas.
5. Se verifica la compilación.
6. Se realiza una revisión humana.
7. Los cambios aprobados se integran a develop.
8. Una versión estable se integra a main.
9. Se genera el artefacto estático de producción.
10. Se publica la aplicación mediante GitHub Pages.

Los cambios que no superen las validaciones deberán corregirse antes de ser integrados.
