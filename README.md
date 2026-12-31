# StudentFlow-Hub

> Una experiencia universitaria más conectada, accesible y organizada.

Plataforma web creada por estudiantes para orientar a quienes ingresan a Ingeniería en Computación e Informática de la UNAB. Reúne en un solo lugar contactos, preguntas frecuentes, toma de ramos y malla curricular. Es una iniciativa estudiantil **no oficial**.

| Dato | Valor |
| --- | --- |
| Estado | Proyecto configurado con Vite, TypeScript y Tailwind CSS (SF-001, hito H4) |
| Publicación | 12-02-2027, en GitHub Pages. Versión en construcción: https://ranto-dev05.github.io/StudentFlow-Hub/ |
| Stack | HTML5, TypeScript, Tailwind CSS y Vite |
| Datos | Contenido en JSON; el avance de la malla queda solo en el navegador |
| Licencia | [MIT](LICENSE) para el código; los datos universitarios pertenecen a sus fuentes oficiales |

## Por qué existe

Al entrar a la universidad, la información necesaria está repartida entre el sitio de la UNAB, Instagram y grupos de mensajería, y cuesta saber qué canal corresponde a cada tema. Además, muchos estudiantes nuevos no preguntan por vergüenza o porque no saben a quién acudir.

StudentFlow-Hub reúne esa información y enlaza siempre a la fuente oficial. Complementa los canales de la universidad, no los reemplaza.

## Qué puede hacer un estudiante

| Sección | Para qué sirve |
| --- | --- |
| Contactos y "¿A quién acudo?" | Saber a quién escribir según su situación: toma de ramos, becas o apoyo emocional. |
| Preguntas frecuentes | Resolver las dudas habituales del primer año, ordenadas por tema. |
| Guía de toma de ramos | Inscribir asignaturas paso a paso, con imágenes. |
| Malla curricular | Marcar los ramos aprobados y ver sus créditos y su avance en la carrera. |

No necesita crear una cuenta. Su avance se guarda solo en su navegador. Cada sección muestra su fuente oficial y la fecha de su última verificación.

Más detalle en el [contexto del proyecto](docs/00-project-context.md).

## Inicio rápido

Requiere Node.js LTS (22.12 o superior).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compila la versión para publicar
npm run preview  # muestra la versión compilada en http://localhost:4173/StudentFlow-Hub/
```

## Cómo trabajamos

Seguimos **MC4D**: MVP para decidir qué se construye, C4 para ubicarlo en la arquitectura y SDD para especificarlo antes de programar ([detalle](docs/FORMA_DE_TRABAJO.md)).

| Paso | Acción |
| --- | --- |
| 1 | Elegir un cambio del [backlog](docs/management/BACKLOG.md) |
| 2 | Escribir su propuesta con escenarios en [docs/cambios/](docs/cambios/README.md) y aprobarla en equipo |
| 3 | Implementarlo en una rama creada desde `develop` |
| 4 | Verificar cada escenario y registrar el resultado |
| 5 | Abrir un Pull Request hacia `develop` |

## Documentos clave

| Documento | Para qué sirve |
| --- | --- |
| [Contexto](docs/00-project-context.md) | Propósito, usuarios y alcance |
| [Planificación](docs/01-planning.md) | Metas, hitos y riesgos |
| [Requisitos](docs/02-requirements.md) | Qué se construye y con qué prioridad |
| [Arquitectura](docs/03-architecture.md) | Modelo C4, niveles 1 y 2 |
| [Diseño](docs/04-design.md) | Pantallas e identidad visual |
| [Pruebas](docs/05-testing.md) | Qué se prueba y cuándo |
| [Forma de trabajo](docs/FORMA_DE_TRABAJO.md) | Proceso e incrementos |
| [Estado del proyecto](docs/management/PROJECT_STATUS.md) | Avance y próximo paso |

Para participar, lee [CONTRIBUTING.md](CONTRIBUTING.md). Los agentes de IA parten por [AGENTS.md](AGENTS.md); Claude Code, por [CLAUDE.md](CLAUDE.md).
