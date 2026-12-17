# StudentFlow-Hub

> Una experiencia universitaria más conectada, accesible y organizada.

Plataforma web creada por estudiantes para orientar a quienes ingresan a Ingeniería en Computación e Informática de la UNAB. Reúne en un solo lugar contactos, preguntas frecuentes, toma de ramos y malla curricular. Es una iniciativa estudiantil **no oficial**.

| Dato | Valor |
| --- | --- |
| Estado | Encuesta de validación (hito H2), todavía sin código |
| Publicación | 12-02-2027, en GitHub Pages |
| Stack | HTML5, TypeScript, Tailwind CSS y Vite |
| Datos | Contenido en JSON; el avance de la malla queda solo en el navegador |
| Licencia | [MIT](LICENSE), por confirmar con el equipo |

## Qué incluye la primera versión

- **Contactos y "¿A quién acudo?"**
- **Preguntas frecuentes**
- **Guía de toma de ramos**
- **Malla curricular interactiva**, con ramos aprobados y créditos

## Inicio rápido

Disponible cuando se complete [SF-001](docs/cambios/SF-001-fundamentos/propuesta.md). Requiere Node.js LTS.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compila la versión para publicar
```

## Cómo trabajamos

| Paso | Acción |
| --- | --- |
| 1 | Elegir un cambio del [backlog](docs/management/BACKLOG.md) |
| 2 | Escribir su propuesta en [docs/cambios/](docs/cambios/README.md) y aprobarla en equipo |
| 3 | Implementarlo en una rama creada desde `develop` |
| 4 | Probarlo y registrar el resultado |
| 5 | Abrir un Pull Request hacia `develop` |

## Documentos clave

| Documento | Para qué sirve |
| --- | --- |
| [Contexto](docs/00-project-context.md) | Propósito, usuarios y alcance |
| [Planificación](docs/01-planning.md) | Metas, hitos y riesgos |
| [Requisitos](docs/02-requirements.md) | Qué se construye y con qué prioridad |
| [Arquitectura](docs/03-architecture.md) | Modelo C4 |
| [Diseño](docs/04-design.md) | Pantallas e identidad visual |
| [Pruebas](docs/05-testing.md) | Qué se prueba y cuándo |
| [Forma de trabajo](docs/FORMA_DE_TRABAJO.md) | Proceso e incrementos |
| [Estado del proyecto](docs/management/PROJECT_STATUS.md) | Avance y próximo paso |

Para participar, lee [CONTRIBUTING.md](CONTRIBUTING.md). Los agentes de IA parten por [AGENTS.md](AGENTS.md).
