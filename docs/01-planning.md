# Planificación

## Objetivo general

Desarrollar un producto mínimo viable (MVP) de StudentFlow-Hub que, antes del ingreso de febrero de 2027, permita a los estudiantes nuevos de Ingeniería en Computación e Informática de la UNAB encontrar en un solo lugar la información esencial de su primer año y orientarse de forma autónoma.

## Objetivos específicos

Meta 1: Ver cuánta gente ve la página y si esta le entrega una solución concreta. Mantener abajo una barra para que coloquen comentarios acerca de su experiencia con la página.

Meta 2 (la más desafiante): Lograr que la plataforma sea útil de verdad para la generación que ingresa en febrero de 2027. Durante marzo de 2027, al menos 30 estudiantes nuevos de la carrera deben usar la malla interactiva, y al menos el 70 % de quienes respondan la encuesta de satisfacción deben indicar que encontraron lo que buscaban en menos de 5 minutos.

Es la meta más difícil porque no depende solo de construir la página: exige publicarla a tiempo, que los estudiantes la conozcan y la prefieran frente a otros canales, y medir los resultados sin guardar datos personales.

## Objetivos de aprendizaje

Como proyecto académico, el equipo también busca aprender durante su desarrollo. Queremos lograr levantar un producto mínimo viable para mantener un orden en el proyecto y, lo más importante, mantener la lógica de pensar la construcción con los posibles problemas.

- Pensar como un informático para resolver los problemas, transformándolos en problemas pequeños para empezar a resolverlos.
- Mantener metas medibles con el progreso y funcionamiento de este proyecto.

## Validación de la problemática

Mediante una encuesta que habrá en la página, con un bloque para que puedan responder.

## Partes interesadas

La universidad es una entidad interesada, junto con las directoras, los alumnos, la DGDE y el equipo.

## Hitos y cronograma

Primer hito: el día 12-12-2026 se inicia la documentación principal, antes de dar inicio al proyecto con el desarrollo de software.

## Riesgos

Ordenados de mayor a menor gravedad.

| # | Riesgo | Qué tan grave | Cómo evitarlo |
| --- | --- | --- | --- |
| 1 | **Información incorrecta o desactualizada** (fechas de toma de ramos, malla, contactos). Un estudiante podría perder una inscripción por confiar en la página. | Crítico | Cada sección enlaza a su fuente oficial y muestra la fecha de su última verificación. Antes de cada período académico se revisa toda la información. Cada sección tiene una persona responsable. |
| 2 | **No llegar a tiempo para febrero de 2027.** Hay unos dos meses, con vacaciones de por medio. | Alto | Priorizar: primero preguntas frecuentes, contactos y malla; lo demás puede esperar. Definir hitos semanales y recortar alcance antes que atrasar la publicación. |
| 3 | **Exposición de datos personales o credenciales** en el repositorio público. Ya ocurrió casi una vez: un commit iba a publicarse con un correo de trabajo. | Alto | Mantener el `.gitignore` (bloquea `.env`). Revisar con `git status` y `git diff` antes de cada push. Usar solo correos institucionales publicados oficialmente. No publicar datos de estudiantes. |
| 4 | **Baja actividad:** los estudiantes no conocen la página o siguen usando otros canales. | Alto | Difundirla con el centro de alumnos y en la semana de inducción. Mejorarla según la retroalimentación. Proponerla a la universidad como sitio de apoyo oficial. |
| 5 | **Confusión con un sitio oficial** de la UNAB o uso indebido de su marca. | Medio | Indicar de forma visible que es una iniciativa estudiantil no oficial. No usar logos ni marcas de la universidad sin autorización. |
| 6 | **Pérdida del progreso de la malla:** el navegador borra sus datos, el estudiante cambia de dispositivo o la universidad modifica la malla. | Medio | Avisar en la página dónde se guarda el progreso. Permitir exportarlo e importarlo. Versionar los datos de la malla. |
| 7 | **Errores (bugs) o mala estética** que hacen la página difícil de usar. | Medio | Todo cambio pasa por Pull Request hacia `develop` y se prueba antes de pasar a `main`. Seguir los principios visuales de `04-design.md`. |
| 8 | **Dependencia de una sola persona o cuenta:** el repositorio está en una cuenta personal. Si esa persona deja el proyecto, el equipo pierde el acceso. | Medio | Agregar a los integrantes como colaboradores en GitHub. Mantener la documentación al día para que cualquiera pueda continuar. |
| 9 | **Errores introducidos por agentes de IA** (información inventada o código incorrecto). | Medio | Supervisión humana obligatoria: todo cambio hecho con IA se revisa y se verifica con fuentes oficiales antes del merge. |
| 10 | **Caídas de la página.** | Bajo | GitHub Pages es un servicio estable. Si ocurre, se informa por los canales del centro de alumnos. |

> Documento pendiente de elaboración.
