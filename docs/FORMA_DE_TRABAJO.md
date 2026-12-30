# StudentFlow-Hub — Forma de trabajo

> Human-centered. AI-assisted. Student-driven.

## 0. Contexto rápido para agentes

Esta sección permite retomar el proyecto sin releer toda la documentación. Si algo contradice a la fuente indicada en 0.2, vale la fuente.

### 0.1 Lo esencial

- **Para quién:** estudiantes nuevos de Ingeniería en Computación e Informática de la UNAB, generación de febrero de 2027.
- **Equipo:** una sola persona (confirmado el 23-12-2026). Donde los documentos dicen "el equipo", decide la persona responsable del proyecto.
- **Fecha que no se mueve:** publicación el 12-02-2027. Si falta tiempo, se recorta alcance, nunca lo de prioridad Alta.
- **Qué es:** sitio estático en GitHub Pages, sin backend, sin cuentas y sin base de datos.
- **Nunca:** guardar datos personales o la IP, usar cookies de seguimiento, usar logos o colores oficiales de la UNAB, ni inventar datos universitarios (correos, fechas, ramos, créditos). Si falta un dato oficial, se deja como pendiente y se pregunta.
- **Siempre:** aviso visible de iniciativa no oficial, enlace a la fuente oficial y fecha de verificación en cada sección, contenido en archivos JSON separados del código.

### 0.2 Dónde está la verdad

| Tema | Fuente |
|---|---|
| Alcance, restricciones y glosario | `docs/00-project-context.md` |
| Fechas, hitos (H0 a H9), metas y riesgos | `docs/01-planning.md` |
| Qué se construye y su prioridad (RF y RNF) | `docs/02-requirements.md` |
| Arquitectura (C4, niveles 1 y 2) | `docs/03-architecture.md` |
| Pantallas, mapa del sitio y tono | `docs/04-design.md` |
| Cómo y cuándo se prueba | `docs/05-testing.md` |
| Estado actual y próximo paso | `docs/management/PROJECT_STATUS.md` |
| Orden y estado de los cambios | `docs/management/BACKLOG.md` |
| Detalle de cada cambio | `docs/cambios/` |
| Proceso de trabajo e incrementos (SF) | Este documento |

### 0.3 Qué leer según la tarea

Además de esta sección y `PROJECT_STATUS.md`, leer solo lo necesario:

| Tarea | Leer |
|---|---|
| Interfaz o estilos | Sección 3 y `04-design.md` |
| Funcionalidad | Sus RF y RNF, su pantalla en `04-design.md` y su lista de verificación en `05-testing.md` |
| Datos (JSON) | RNF-03, RNF-04, RNF-09 y sección 2.4 de `05-testing.md` |
| Configuración o arquitectura | Sección 4 y `03-architecture.md` |
| Documentación | El documento que se edita, conservando las palabras de quien lo escribió |

### 0.4 Decisiones por resolver

No asumir una respuesta: si la tarea depende de una de estas, preguntar. Al resolverse, actualizar el documento correspondiente y borrar la fila.

| # | Decisión | Afecta a |
|---|---|---|
| 2 | Tipografía: Space Grotesk y DM Sans, o la fuente del sistema que propone `04-design.md` por velocidad de carga (RNF-11) | SF-002 |
| 5 | Contactos y guías quedan en SF-006. Falta confirmar que ahí se incluyen "¿A quién acudo?" (RF-10) y la guía de toma de ramos (RF-04), ambas de prioridad Alta | SF-006 |
| 6 | Publicar la página vacía en GitHub Pages en H4, como indica el cronograma, o recién en SF-008 | SF-001, SF-008 |
| 7 | Beneficios: está en SF-006, pero no tiene requisito en `02-requirements.md` | SF-006 |

## 1. Propósito

Construir una plataforma tecnológica estudiantil que centralice información, recursos y herramientas académicas, facilitando la adaptación a la vida universitaria. El desarrollo será incremental: cada avance debe poder visualizarse, probarse y revisarse antes de continuar.

El proyecto deberá mantener un equilibrio entre ingeniería de software, creatividad humana, experiencia estudiantil y asistencia mediante inteligencia artificial. Las decisiones visuales, funcionales y arquitectónicas importantes permanecerán bajo supervisión humana.

## 2. Metodología: MC4D

El proyecto sigue **MC4D**, un método propio que junta lo más importante de tres enfoques:

| Pilar | Responde | Dónde vive |
|---|---|---|
| **M: MVP** | ¿Qué se construye y en qué orden? | `02-requirements.md` y `BACKLOG.md`. Solo lo de prioridad Alta es compromiso para febrero. |
| **C4: niveles 1 y 2** | ¿Cómo encaja en el sistema? | `03-architecture.md`. Los niveles 3 y 4 solo si un módulo lo justifica. |
| **D: SDD (Spec-Driven Development)** | ¿Qué hay que hacer y cuándo está listo? | `docs/cambios/`: cada cambio se especifica con escenarios antes de programar. |

**Ciclo de cada cambio:** priorizar (M) → ubicar en la arquitectura (C4) → especificar con escenarios (D) → implementar → verificar contra los escenarios → actualizar la documentación.

**Prácticas de apoyo:** Kanban para organizar tareas pequeñas; Human-in-the-Loop y Human-Centered Design para que el criterio humano y la experiencia estudiantil guíen las decisiones; y la IA como colaboradora, no como sustituto de la dirección creativa o técnica.

Estas metodologías deberán facilitar el desarrollo y no convertirse en una barrera para comenzar a implementar.

**Proceso liviano** (desde el 23-12-2026, porque una sola persona desarrolla el proyecto):

- Solo los incrementos SF-001 a SF-008 llevan carpeta en `docs/cambios/` con propuesta y escenarios. Las decisiones, los datos y los ajustes se resuelven en su Issue, con un comentario.
- No se abren Issues nuevos mientras no se resuelvan los abiertos, salvo errores (bugs).
- `PROJECT_STATUS.md` se actualiza los lunes y cuando cambia un hito.
- Desde el 28-12-2026 la prioridad es programar. Los datos oficiales se cargan a medida que lleguen.

## 3. Identidad visual

StudentFlow-Hub debe sentirse como un producto tecnológico creado por estudiantes, para estudiantes: juvenil, cercano, funcional y reconocible. No debe parecer un portal institucional, un dashboard empresarial ni una plantilla genérica de IA.

### Referencias

- [Educarchile](https://www.educarchile.cl/): organización de recursos y arquitectura de información.
- Referencias móviles aportadas por el equipo: jerarquía, navegación, categorías y composición dinámica.
- Paleta cromática aportada por el equipo: referencia principal de color.

Consultar las referencias disponibles en `docs/design/references/`. Si no están disponibles, informar la limitación. No copiar código, imágenes ni interfaces ajenas.

### Paleta cromática

Paleta definida por el equipo. Podrá modificarse mediante revisión humana.

| Token | Color | HEX | Uso propuesto |
|---|---|---|---|
| `--color-background` | Cream | `#F2EEE9` | Fondo predominante |
| `--color-brand` | Red | `#E85234` | Identidad, acentos y acciones |
| `--color-ink` | Dark Blue | `#00408C` | Contraste, títulos y navegación selectiva |
| `--color-secondary` | Blue | `#96ADD6` | Elementos secundarios y gráficos |
| `--color-highlight` | Peach | `#F9B8AF` | Contenidos destacados |
| `--color-surface-soft` | Pink | `#F2D7D3` | Superficies y agrupaciones |

Como orientación inicial, utilizar aproximadamente 60% de superficies neutras, 30% de tonos secundarios y 10% de acentos. No es una regla rígida. El azul no debe dominar la interfaz. Validar los contrastes antes de aprobar cualquier combinación; el coral con texto blanco no debe asumirse accesible para texto normal.

**Contrastes calculados** (WCAG AA exige 4,5 para texto normal y 3 para texto grande, íconos y bordes de controles):

| Combinación | Contraste | Uso posible |
|---|---|---|
| Dark Blue sobre Cream / Pink / Peach | 8,6 / 7,3 / 5,9 | Texto normal |
| Blanco sobre Dark Blue | 9,9 | Texto normal |
| Dark Blue sobre Blue | 4,4 | Solo texto grande |
| Blanco sobre Red | 3,7 | Solo texto grande |
| Red sobre Cream | 3,2 | Solo texto grande, íconos y bordes |
| Dark Blue sobre Red | 2,7 | No usar para texto |
| Blue, Peach o Pink sobre Cream | Menos de 2 | Solo decoración |

**Tokens iniciales** para `src/styles/tokens.css`:

```css
:root {
  --color-background: #F2EEE9;
  --color-brand: #E85234;
  --color-ink: #00408C;
  --color-secondary: #96ADD6;
  --color-highlight: #F9B8AF;
  --color-surface-soft: #F2D7D3;

  /* Neutros de apoyo, fuera de la paleta */
  --color-text: #292622;
  --color-surface: #FFFFFF;

  /* Propuesta: ver decisión 2 de la sección 0.4 */
  --font-family: "DM Sans", sans-serif;

  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
}
```

### Dirección tecnológica

- Tipografía propuesta: Space Grotesk para títulos y DM Sans para lectura. Evaluar alternativas y fuentes de sistema antes de incorporar recursos externos.
- Diseño Mobile First, retícula responsive, jerarquía tipográfica clara y espaciados consistentes.
- Iconografía lineal, controles reconocibles, estados de foco y retroalimentación funcional.
- Combinar listas, bloques editoriales, categorías y tarjetas solo cuando aporten valor.
- Utilizar fotografías auténticas con autorización o licencia adecuada cuando estén disponibles.
- Evitar neón, glassmorphism excesivo, gradientes decorativos, sombras pronunciadas y componentes repetitivos.
- Usar lenguaje natural y cercano al alumnado chileno, sin afirmaciones institucionales no verificadas.
- Considerar WCAG 2.2 AA como objetivo propuesto, navegación por teclado y reducción de movimiento.

Centralizar los colores, tipografías, espaciados y radios en `src/styles/tokens.css` o su equivalente según la configuración existente. El equipo podrá ajustar los tokens después de revisar la página real.

## 4. Arquitectura tecnológica inicial

Mantener el stack propuesto: HTML5 semántico, CSS, Tailwind CSS, TypeScript sin framework y Vite. Utilizar JSON para datos estructurados y LocalStorage cuando una funcionalidad aprobada requiera persistencia local. Python podrá utilizarse para preparar datos, no como backend inicial.

Herramientas: VS Code, Git, GitHub, Node.js y npm. GitHub Actions y GitHub Pages se incorporarán según las necesidades de integración y publicación. Verificar las versiones y configuraciones existentes antes de instalar dependencias. No incorporar frameworks o servicios adicionales sin justificación y aprobación.

### Estructura de carpetas propuesta

Se crea de forma progresiva, a medida que cada incremento la necesite. Los documentos existentes se mantienen en su ubicación actual.

```text
StudentFlow-Hub/
├── docs/
│   ├── 00-project-context.md … 07-maintenance.md
│   ├── FORMA_DE_TRABAJO.md
│   ├── cambios/
│   ├── decisions/
│   ├── design/
│   │   ├── DESIGN_OVERVIEW.md
│   │   └── references/
│   ├── diagrams/
│   └── management/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── scripts/
├── src/
│   ├── components/
│   │   ├── header.ts
│   │   ├── navigation.ts
│   │   └── footer.ts
│   ├── styles/
│   │   ├── main.css
│   │   └── tokens.css
│   └── main.ts
├── tests/
├── index.html
├── AGENTS.md
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 5. Protocolo de inicio de sesión

1. Leer `AGENTS.md`, este documento, `README.md` y el contexto del proyecto.
2. Consultar `PROJECT_STATUS.md`, las últimas entradas de `SESSION_LOG.md` y los requisitos aplicables.
3. Revisar las decisiones y referencias de diseño pertinentes.
4. Comprobar rama activa, cambios pendientes, estructura y dependencias.
5. Identificar la tarea y sus criterios de aceptación.
6. Presentar un plan breve y solicitar aprobación antes de cambios visuales o arquitectónicos relevantes.

No asumir que el historial del chat refleja el estado real del repositorio. No sobrescribir trabajo ajeno ni documentación existente. Si hay archivos ausentes o contradicciones, informar y resolver con el equipo cuando afecten la tarea.

### Cierre de sesión

Los lunes, o al cerrar una sesión en la que cambió un hito, proponer la actualización de `PROJECT_STATUS.md` con este formato, reemplazando el estado anterior (el historial queda en Git y en `SESSION_LOG.md`, si existe):

```markdown
**Actualizado:** DD-MM-AAAA · **Hito:** H_ · **Incremento:** SF-___ · **Rama:** ___
**Hecho y verificado:** (con qué comando o prueba)
**Implementado sin validar:**
**Bloqueos y preguntas para el equipo:**
**Próximo paso:** (una sola acción concreta)
```

## 6. Ciclo de implementación

Sigue el ciclo MC4D de la sección 2: priorizar → ubicar → especificar → implementar → verificar → actualizar, y luego integrar por Pull Request.

Trabajar una tarea a la vez. Construir componentes de forma deliberada, explicando los cambios importantes y permitiendo al equipo editar manualmente el código y el diseño. Mantener el servidor local disponible cuando sea posible. No generar automáticamente toda la página ni avanzar al incremento siguiente sin revisión humana.

### Registro de cada cambio

Cada incremento se documenta en su carpeta de `docs/cambios/`: propuesta con escenarios antes de empezar, tareas al aprobarla y verificación de cada escenario con resultados reales al terminar. Las plantillas están en `docs/cambios/README.md`.

### Desarrollo visual manual

La interfaz deberá construirse componente por componente. Cada sección deberá ser diseñada y revisada individualmente, considerando su propósito, jerarquía, accesibilidad y relación con las demás secciones.

Los colores, tipografías, imágenes, espaciados y componentes deberán seleccionarse deliberadamente. El equipo humano podrá modificar directamente las propuestas y solicitar ajustes visuales durante el desarrollo. La interfaz deberá revisarse tanto desde computadores como desde dispositivos móviles.

## 7. Incrementos de desarrollo

| ID | Incremento | Resultado esperado | Rama sugerida |
|---|---|---|---|
| SF-001 | Fundamentos | Entorno Vite, TypeScript, Tailwind y página mínima funcionando | `chore/initial-setup` |
| SF-002 | Identidad visual | Tokens, tipografías, estilos globales y contraste revisado | `feature/design-foundation` |
| SF-003 | Estructura | Header, navegación responsive y footer | `feature/site-layout` |
| SF-004 | Inicio | Bienvenida y composición editorial revisadas por el equipo | `feature/homepage` |
| SF-005 | Exploración | Categorías y accesos rápidos con destinos reales | `feature/resource-navigation` |
| SF-006 | FAQ y recursos | Información estructurada, fuentes verificadas y búsqueda | `feature/student-resources` |
| SF-007 | Malla curricular | Asignaturas, créditos y progreso local | `feature/curriculum` |
| SF-008 | Calidad y publicación | Validación, compilación, CI/CD y despliegue del MVP | `chore/mvp-validation` |

Los incrementos posteriores son propuestas sujetas al MVP aprobado. Dividirlos en tareas menores si es necesario. No mostrar controles que aparenten funcionar cuando todavía no están implementados; identificarlos como prototipos o no incorporarlos.

### Actividades por incremento

| ID | Actividades |
|---|---|
| SF-001 | Revisar el repositorio, configurar Vite, TypeScript y Tailwind CSS, establecer la estructura inicial y levantar la aplicación localmente |
| SF-002 | Definir variables de colores, seleccionar tipografías, crear los estilos globales y validar colores y contraste |
| SF-003 | Crear el encabezado, la navegación de escritorio, la navegación móvil y el footer |
| SF-004 | Diseñar la sección principal y el buscador (su funcionamiento llega en SF-006), incorporar textos cercanos al alumnado, seleccionar imágenes apropiadas y revisar la composición visual |
| SF-005 | Crear categorías, incorporar accesos rápidos, diseñar contenidos destacados y organizar recursos estudiantiles |
| SF-006 | Preguntas frecuentes, datos estructurados en JSON, búsqueda de información, guías universitarias, contactos, beneficios y enlaces oficiales |
| SF-007 | Visualización de asignaturas y créditos, registro de asignaturas aprobadas, seguimiento del progreso y persistencia local |
| SF-008 | Pruebas funcionales, revisión de accesibilidad, pruebas responsive, validación con estudiantes, compilación y despliegue |

### Roadmap inicial

**Preparación**

- [x] Guardar `FORMA_DE_TRABAJO.md` en el repositorio
- [ ] Guardar referencias visuales en `docs/design/references/`
- [ ] Revisar documentación existente

**Entorno local (SF-001)**

- [ ] Crear rama `chore/initial-setup`
- [ ] Configurar Vite y TypeScript
- [ ] Configurar Tailwind CSS
- [ ] Levantar localhost

**Identidad visual (SF-002)**

- [ ] Crear design tokens
- [ ] Seleccionar tipografías
- [ ] Validar colores y contraste

**Primera interfaz (SF-003 y SF-004)**

- [ ] Construir encabezado
- [ ] Construir navegación
- [ ] Construir sección de bienvenida
- [ ] Construir footer

**Revisión (en cada incremento)**

- [ ] Probar en escritorio
- [ ] Probar en móvil
- [ ] Revisar con criterio humano
- [ ] Registrar avances en Git

## 8. Control de versiones

Utilizar GitFlow simplificado: `main` para versiones estables y `develop` para integración. Crear ramas temporales desde `develop` según el tipo de tarea (`feature/`, `docs/`, `fix/`, `chore/`, `test/`, `refactor/`). Las correcciones urgentes de producción parten de `main` y deben integrarse también a `develop`.

Usar Conventional Commits y Pull Requests con revisión humana. No realizar force push ni integrar cambios directamente en ramas protegidas. No ejecutar commits, push o merges sin la autorización correspondiente.

## 9. Definition of Ready

Una tarea puede comenzar cuando tiene objetivo, alcance, requisitos aplicables y criterios de aceptación claros. Las decisiones relevantes y dependencias deben estar identificadas.

## 10. Definition of Done

- [ ] Se cumple el alcance acordado.
- [ ] La aplicación funciona localmente cuando corresponde.
- [ ] Se verificaron los estados visuales, el comportamiento responsive y la accesibilidad aplicable.
- [ ] La compilación y las pruebas aplicables fueron ejecutadas sin errores bloqueantes.
- [ ] Se documentaron los resultados reales y las limitaciones.
- [ ] El equipo revisó y aprobó el incremento.
- [ ] Los cambios fueron registrados e integrados conforme al flujo Git.

Si una prueba no pudo ejecutarse, registrarla como pendiente. No confundir una tarea implementada con una tarea validada e integrada.

## 11. Contexto persistente

Actualizar, cuando corresponda, `docs/management/PROJECT_STATUS.md`, `SESSION_LOG.md`, `BACKLOG.md` y los documentos de diseño. Registrar objetivo, archivos modificados, decisiones aprobadas, pruebas reales, errores, bloqueos y próximo paso. Utilizar ADR para decisiones arquitectónicas relevantes. Mantener el historial anterior y evitar duplicar innecesariamente información ya versionada en Git.

## 12. Primera tarea — SF-001

Revisar el repositorio antes de ejecutar cambios. Confirmar las herramientas y dependencias existentes, y presentar un plan breve. Una vez autorizado, configurar únicamente lo que falte para levantar una página mínima con Vite, TypeScript y Tailwind CSS. Conservar la documentación y las configuraciones previas. No inicializar una plantilla sobre archivos existentes sin revisar el impacto.

La página inicial debe permitir comprobar que el entorno funciona, sin implementar todavía navegación completa, buscador, malla curricular ni otros módulos. La identidad visual se trabajará en SF-002 y los componentes en los incrementos siguientes.

Una vez disponible un `package.json` correctamente configurado, ejecutar los comandos correspondientes:

```powershell
npm install
npm run dev
```

Abrir la URL indicada por Vite (habitualmente `http://localhost:5173`). Verificar también:

```powershell
npm run build
```

Al terminar, entregar los archivos modificados, comandos ejecutados, resultados reales, URL local si está disponible y tareas pendientes. Actualizar el contexto y detenerse para revisión humana antes de continuar.

## 13. Principio fundamental

No buscamos construir rápidamente una página completa mediante inteligencia artificial. Buscamos construir progresivamente una plataforma útil, auténtica, mantenible y cercana al alumnado, utilizando la tecnología como apoyo al criterio humano.

La tecnología debe facilitar la experiencia universitaria. La IA debe potenciar la creatividad y el pensamiento crítico del equipo, mientras que el alumnado y la revisión humana orientan el diseño y su evolución.
