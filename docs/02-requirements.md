# Requisitos

Requisitos funcionales y no funcionales.

**Prioridad:** Alta = debe estar en febrero de 2027 · Media = deseable para febrero · Baja = puede quedar para una versión posterior.

## Requisitos funcionales

Lo que el estudiante puede hacer en la plataforma.

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-01 | La información, como el correo de las directoras y el correo de la DGDE, debe estar en el primer recuadro o en un lugar importante, para que nunca olviden quiénes son sus contactos esenciales. | Alta |
| RF-02 | El estudiante puede ver las preguntas frecuentes, agrupadas por tema. | Alta |
| RF-03 | El estudiante puede buscar una pregunta frecuente por palabra clave. | Baja |
| RF-04 | El estudiante puede seguir una guía paso a paso, con imágenes, para la toma de ramos. | Alta |
| RF-05 | El estudiante puede ver su malla curricular organizada por semestre. | Alta |
| RF-06 | El estudiante puede marcar los ramos aprobados. | Alta |
| RF-07 | El estudiante puede tener una barra de porcentaje según lo completado. | Baja |
| RF-08 | El estudiante puede dejar comentarios sobre su experiencia con la página mediante un formulario externo enlazado. | Media |
| RF-09 | El estudiante puede acceder a las redes sociales oficiales y equipos estudiantiles (comunidad estudiantil). | Baja |
| RF-10 | El estudiante puede consultar una sección "¿A quién acudo?", que indica a qué contacto dirigirse según su situación (por ejemplo: problemas con la toma de ramos, dudas sobre becas o apoyo emocional). | Alta |
| RF-11 | El estudiante puede exportar su progreso de la malla a un archivo e importarlo en otro dispositivo o navegador. | Baja |
| RF-12 | El estudiante puede ver los créditos de cada ramo, el total de cada semestre y los créditos aprobados sobre el total de la carrera. | Alta |
| RF-13 | El estudiante puede ver con qué ramos va ligado cada ramo (prerrequisitos): cuáles lo habilitan, cuáles se desbloquean al aprobarlo y cuáles aún no puede tomar. | Baja |

> La comunidad estudiantil (RF-09), exportar el progreso (RF-11) y los prerrequisitos (RF-13) quedan fuera del MVP: se retoman en una versión posterior. RF-11 y RF-13 salieron el 23-12-2026, al confirmarse que una sola persona desarrolla el proyecto.

## Requisitos no funcionales

Cómo debe comportarse la plataforma.

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RNF-01 | Debe verse lo mejor posible en el celular: tiene que verse bien y no tener trabas en cuanto a deslizar ni bugs. | Alta |
| RNF-02 | No debe guardar datos personales. | Alta |
| RNF-03 | Cada sección debe llevar al enlace con la fuente oficial, por lo que se debe distinguir entre las fuentes maliciosas y las fuentes oficiales. El equipo verifica cada enlace a mano antes de publicarlo y usa solo dominios oficiales de la universidad. | Alta |
| RNF-04 | Cada sección debe mostrar la fecha de su última verificación. | Alta |
| RNF-05 | La página debe indicar de forma visible que es una iniciativa estudiantil no oficial. | Alta |
| RNF-06 | El progreso de la malla se guarda solo en el navegador del estudiante (LocalStorage), y la página avisa que no se sincroniza entre dispositivos. | Alta |
| RNF-07 | No debe quedarse en carga congelada; si pasa, mantener siempre algo de respaldo, como: "Página en actualización, por favor espere. ¡Gracias!". | Media |
| RNF-08 | Debe ser accesible: textos legibles, buen contraste de colores y navegable con teclado. | Media |
| RNF-09 | El contenido (preguntas frecuentes, contactos y malla) se guarda en archivos JSON separados del código, para que cualquier integrante pueda actualizarlo sin saber programar. | Alta |
| RNF-10 | La medición de visitas no usa cookies ni rastreadores que identifiquen a los estudiantes; solo se cuentan visitas de forma anónima. | Alta |
| RNF-11 | La página debe cargar en menos de 3 segundos en un celular con datos móviles (4G), medido con la herramienta Lighthouse de Chrome. | Media |
| RNF-12 | La plataforma no recopila ni guarda la dirección IP de los estudiantes. | Alta |

> Documento pendiente de elaboración.
