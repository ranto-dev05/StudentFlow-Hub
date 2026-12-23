# Planificación

## Objetivo general

Desarrollar un producto mínimo viable (MVP) de StudentFlow-Hub que, antes del ingreso de febrero de 2027, permita a los estudiantes nuevos de Ingeniería en Computación e Informática de la UNAB encontrar en un solo lugar la información esencial de su primer año y orientarse de forma autónoma.

## Objetivos específicos

Meta 1: Ver cuánta gente ve la página y si esta le entrega una solución concreta. Mantener abajo un enlace a un formulario externo para que dejen comentarios acerca de su experiencia con la página (RF-08). Durante marzo de 2027, la página debe registrar al menos 100 visitas, medidas de forma anónima y sin cookies (RNF-10), y el formulario debe recibir al menos 15 respuestas.

Meta 2 (la más desafiante): Lograr que la plataforma sea útil de verdad para la generación que ingresa en febrero de 2027. Durante marzo de 2027, al menos 30 estudiantes nuevos de la carrera deben usar la malla interactiva, y al menos el 70 % de quienes respondan la encuesta de satisfacción deben indicar que encontraron lo que buscaban en menos de 5 minutos.

Es la meta más difícil porque no depende solo de construir la página: exige publicarla a tiempo, que los estudiantes la conozcan y la prefieran frente a otros canales, y medir los resultados sin guardar datos personales.

**Cómo se miden las metas:** las visitas se cuentan con la herramienta de medición anónima (RNF-10). La satisfacción y el tiempo para encontrar la información se miden con el mismo formulario de comentarios de la Meta 1, que funciona como encuesta de satisfacción. Las cifras de ambas metas son una propuesta inicial y se ajustarán con los resultados de la encuesta de validación.

## Objetivos de aprendizaje

Como proyecto académico, el equipo también busca aprender durante su desarrollo. Queremos lograr levantar un producto mínimo viable para mantener un orden en el proyecto y, lo más importante, mantener la lógica de pensar la construcción con los posibles problemas.

- Pensar como un informático para resolver los problemas, transformándolos en problemas pequeños para empezar a resolverlos.
- Mantener metas medibles con el progreso y funcionamiento de este proyecto.

## Validación de la problemática

La validación se hace en dos momentos: antes de construir, para confirmar que el problema es real, y después de publicar, para medir si la plataforma lo resuelve.

### Antes del desarrollo: encuesta a estudiantes de cursos superiores

Una encuesta corta y anónima a estudiantes que ya vivieron su primer año en la carrera.

| Aspecto | Definición |
| --- | --- |
| **A quién** | Estudiantes de segundo y tercer año de Ingeniería en Computación e Informática. |
| **Cuántas respuestas** | Al menos 20. |
| **Herramienta** | Google Forms, sin recopilar correos ni nombres (RNF-02). |
| **Duración** | Menos de 3 minutos para responder. |
| **Difusión** | Centro de alumnos y grupos de la carrera. |
| **Plazo** | Del 16-12-2026 al 06-01-2027 (se extendió; ver más abajo). |

**Preguntas propuestas:**

1. ¿En qué año ingresaste a la carrera?
2. En tu primer semestre, ¿qué tan difícil fue encontrar la información que necesitabas? (escala de 1 a 5)
3. ¿Qué te costó más encontrar? (toma de ramos, malla curricular, contactos de las directoras o la DGDE, centro de alumnos, becas y beneficios, otro)
4. ¿Dónde buscabas la información? (sitio de la UNAB, Instagram, grupos de WhatsApp, compañeros, otro)
5. ¿Alguna vez dejaste de preguntar algo por vergüenza o por no saber a quién acudir? (sí / no)
6. ¿Usarías una página que reúna toda esta información? (sí / tal vez / no)
7. ¿Qué te habría gustado saber en tu primera semana? (respuesta abierta, opcional)

**Cuándo se considera validado el problema:** si al menos el 60 % de las respuestas califica la búsqueda de información con 3 o más en la escala de dificultad.

**Cómo se usan los resultados:**
- Los temas más difíciles de encontrar (pregunta 3) definen qué contenido va primero y ayudan a revisar las prioridades de los requisitos.
- La pregunta 5 confirma o descarta la barrera de la vergüenza identificada en el contexto, que justifica la sección "¿A quién acudo?" (RF-10).
- Las respuestas abiertas alimentan las preguntas frecuentes.

**Si no se alcanzan las 20 respuestas** (decidido el 23-12-2026, Issue #33): al cierre original, el 23-12-2026, la encuesta no tenía ninguna respuesta. Se aplica este plan:

1. **Se extiende la encuesta hasta el 06-01-2027.** Una semana más no alcanzaba, por Navidad y Año Nuevo. La publicación no se mueve.
2. **Se difunde de verdad** con el plan del Issue #31.
3. **Se hacen entrevistas cortas a 3 o 5 estudiantes** de segundo y tercer año, solo si al 30-12-2026 la encuesta sigue sin respuestas, con las mismas preguntas. Se anotan sin nombres ni datos personales (RNF-02).
4. **Si al 06-01-2027 siguen sin haber datos suficientes,** se mantienen las prioridades actuales y se deja escrito que la validación no se logró. No se cambia ninguna prioridad sin datos.

Los resultados reales se registran aquí al cerrar H3.

### Después de publicar: encuesta en la página

Mediante una encuesta que habrá en la página, con un bloque para que puedan responder. Se aplicará en la Fase 5 (validación con estudiantes) y medirá la Meta 2.

## Partes interesadas

La universidad es una entidad interesada, junto con las directoras, los alumnos, la DGDE y el equipo.

## Hitos y cronograma

Primer hito: el día 12-12-2026 se inicia la documentación principal, antes de dar inicio al proyecto con el desarrollo de software.

**Supuestos:** una sola persona desarrolla el proyecto (confirmado el 23-12-2026), con una disponibilidad aproximada de 8 a 10 horas semanales durante las vacaciones. Si el tiempo cambia, se ajustan las fechas.

**Meta final:** la plataforma publicada el **12-02-2027**, antes del ingreso de la generación 2027.

| Hito | Fechas | Qué se logra | Fase del Roadmap |
| --- | --- | --- | --- |
| **H0. Inicio de la documentación** | 12-12-2026 | Repositorio organizado y documentación base creada. | Fase 0 |
| **H1. Documentación cerrada** | 15-12 al 19-12-2026 | Contexto, planificación, requisitos, arquitectura y diseño en `develop`. Se resuelven los Issues #6 y #7 y las decisiones de diseño (paleta y carrusel). Primera versión de la documentación en `main`. | Fases 1 a 3 |
| **H2. Encuesta de validación** | 16-12-2026 al 06-01-2027 | Encuesta abierta, con al menos 20 respuestas, y, si al 30-12-2026 sigue sin respuestas, entrevistas cortas a 3 o 5 estudiantes. Se extendió el 23-12-2026 porque no tenía respuestas (Issue #33). | Fase 1 |
| **H3. Resultados de la encuesta** | 07-01 al 08-01-2027 | Problema validado o descartado. Se ajustan las prioridades de los requisitos según los resultados. Va en paralelo con H5: ahí se empieza por la malla y las preguntas frecuentes esperan estos resultados. | Fase 2 |
| **H4. Proyecto configurado y datos listos** | 28-12-2026 al 04-01-2027 | Proyecto creado con Vite, TypeScript y Tailwind CSS, publicado en GitHub Pages como página vacía. Datos oficiales de la malla (ramos y créditos), contactos y preguntas frecuentes cargados en archivos JSON. | Fase 4 |
| **H5. Primer bloque de funcionalidades** | 04-01 al 17-01-2027 | Contactos y "¿A quién acudo?" (RF-01, RF-10), preguntas frecuentes (RF-02) y malla con ramos aprobados y créditos (RF-05, RF-06, RF-12). | Fase 4 |
| **H6. Segundo bloque de funcionalidades** | 18-01 al 31-01-2027 | Guía de toma de ramos (RF-04) y requisitos no funcionales de prioridad Alta (celular, aviso no oficial, fecha de verificación, medición anónima). Si hay tiempo, los de prioridad Media: el formulario de comentarios (RF-08). | Fase 4 |
| **H7. Pruebas y verificación** | 01-02 al 07-02-2027 | Pruebas en celulares y navegadores, medición de carga con Lighthouse, corrección de errores y verificación de toda la información con fuentes oficiales. | Fase 4 |
| **H8. Publicación** | 08-02 al 12-02-2027 | Versión 1.0 en `main` y en GitHub Pages. Difusión con el centro de alumnos. | Fase 5 |
| **H9. Medición de resultados** | Marzo de 2027 | Medición de las metas 1 y 2 con la encuesta de satisfacción y el conteo de visitas. | Fase 5 |

**Días sin trabajo planificado:** 24 y 25 de diciembre, y 31 de diciembre y 1 de enero.

### Si el tiempo no alcanza

La fecha de publicación no se mueve; lo que se ajusta es el alcance.

1. **Primero se recorta lo de prioridad Baja:** búsqueda por palabra clave (RF-03) y barra de porcentaje (RF-07).
2. **Después, lo de prioridad Media:** el formulario de comentarios (RF-08). Los prerrequisitos (RF-13) y exportar el progreso (RF-11) ya salieron del MVP el 23-12-2026.
3. **Lo de prioridad Alta no se recorta.** Si un hito de funcionalidades se atrasa más de una semana, se revisa el alcance en equipo antes de seguir.

**Seguimiento:** cada lunes se revisa el avance respecto del hito en curso y se actualiza `docs/management/PROJECT_STATUS.md`.

## Riesgos

Ordenados de mayor a menor gravedad.

| # | Riesgo | Qué tan grave | Cómo evitarlo |
| --- | --- | --- | --- |
| 1 | **Información incorrecta o desactualizada** (fechas de toma de ramos, malla, contactos). Un estudiante podría perder una inscripción por confiar en la página. | Crítico | Cada sección enlaza a su fuente oficial y muestra la fecha de su última verificación. Antes de cada período académico se revisa toda la información. Cada sección tiene una persona responsable. |
| 2 | **No llegar a tiempo para febrero de 2027.** Hay unos dos meses, con vacaciones de por medio. | Alto | Priorizar: primero preguntas frecuentes, contactos y malla; lo demás puede esperar. Definir hitos semanales y recortar alcance antes que atrasar la publicación. |
| 3 | **Exposición de datos personales o credenciales** en el repositorio público. Ya ocurrió casi una vez: un commit iba a publicarse con un correo de trabajo. | Alto | Mantener el `.gitignore` (bloquea `.env`). Revisar con `git status` y `git diff` antes de cada push. Usar solo correos institucionales publicados oficialmente. No publicar datos de estudiantes. |
| 4 | **Baja actividad:** los estudiantes no conocen la página o siguen usando otros canales. | Alto | Difundirla con el centro de alumnos y en la semana de inducción. Mejorarla según la retroalimentación. Proponerla a la universidad como sitio de apoyo oficial. |
| 5 | **Confusión con un sitio oficial** de la UNAB o uso indebido de su marca. | Medio | Indicar de forma visible que es una iniciativa estudiantil no oficial. No usar logos ni marcas de la universidad sin autorización. |
| 6 | **Pérdida del progreso de la malla:** el navegador borra sus datos, el estudiante cambia de dispositivo o la universidad modifica la malla. | Medio | Avisar en la página dónde se guarda el progreso. Permitir exportarlo e importarlo (después del MVP). Versionar los datos de la malla. |
| 7 | **Errores (bugs) o mala estética** que hacen la página difícil de usar. | Medio | Todo cambio pasa por Pull Request hacia `develop` y se prueba antes de pasar a `main`. Seguir los principios visuales de `04-design.md`. |
| 8 | **Dependencia de una sola persona o cuenta:** el repositorio está en una cuenta personal. Si esa persona deja el proyecto, el equipo pierde el acceso. | Medio | Una sola persona desarrolla el proyecto, así que se mantiene la documentación al día para que cualquiera pueda continuar, y se agregan colaboradores en GitHub si alguien se suma. |
| 9 | **Errores introducidos por agentes de IA** (información inventada o código incorrecto). | Medio | Supervisión humana obligatoria: todo cambio hecho con IA se revisa y se verifica con fuentes oficiales antes del merge. |
| 10 | **Caídas de la página.** | Bajo | GitHub Pages es un servicio estable. Si ocurre, se informa por los canales del centro de alumnos. |

> Documento pendiente de elaboración.
