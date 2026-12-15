# Diseño

Diseño de la interfaz y de la experiencia de usuario.

## Principios visuales (borrador)

- **Simple e intuitiva:** que un estudiante nuevo no se pierda al navegar.
- **Limpia y confiable:** sin elementos innecesarios; debe transmitir seguridad.
- **Cercana:** amigable con el alumnado nuevo.
- **Llamativa con moderación:** atractiva, pero sin saturar ni distraer.

## Mapa del sitio

Una sola página con secciones, que se recorre de arriba hacia abajo. Se deben mantener siempre las preguntas después del carrusel.

1. **Encabezado:** nombre de la plataforma, menú y buscador por palabras clave.
2. **Contactos esenciales y "¿A quién acudo?":** en el primer recuadro, para que nunca olviden quiénes son sus contactos (RF-01, RF-10).
3. **Carrusel:** eventos, talleres e información importante de la universidad.
4. **Preguntas frecuentes** (RF-02, RF-03).
5. **Guía de toma de ramos** (RF-04).
6. **Malla curricular interactiva** (RF-05 a RF-07, RF-11).
7. **Comunidad estudiantil:** pendiente de decisión (Issue #6).
8. **Pie de página:** aviso de iniciativa estudiantil no oficial (RNF-05), enlace al formulario de comentarios (RF-08) y fecha de la última verificación (RNF-04).

> Propuesta: el orden de las secciones 5 a 7 puede ajustarse según los resultados de la encuesta de validación (los temas más difíciles de encontrar van primero).

## Pantallas principales

### Buscador

Debe tener un método de búsqueda por palabras clave. Se ubica en el encabezado, para que esté siempre a mano, y busca en las preguntas frecuentes, los contactos y la guía de toma de ramos.

### Carrusel

Tengo pensado hacer un mini carrusel en la parte del centro para colocar eventos, talleres o información importante de la universidad, pero que esté más ambientado a lo que es el alumnado.

Propuesta para que el carrusel sea cómodo y accesible:

- **Máximo cinco tarjetas**, cada una con título, fecha, una frase y un enlace a la fuente oficial.
- **Sin avance automático:** el estudiante pasa las tarjetas con flechas o deslizando el dedo. Los carruseles que avanzan solos impiden leer con calma y dificultan la accesibilidad.
- **Indicadores de posición** (puntos) para saber cuántas tarjetas hay.
- **Contenido en un archivo JSON** (RNF-09), con fecha de término en cada tarjeta, para que los eventos pasados desaparezcan solos.

> Pendiente: el README dejaba los eventos para versiones futuras. Si el carrusel entra en el MVP, hay que agregarlo como requisito en `docs/02-requirements.md`.

### Contactos y "¿A quién acudo?"

Propuesta: tarjetas por situación ("Tengo problemas con la toma de ramos", "Necesito apoyo emocional", "Quiero saber de becas"), cada una con el contacto y un botón para escribir.

### Preguntas frecuentes

Propuesta: agrupadas por tema y desplegables (acordeón): se ve la pregunta y, al tocarla, se abre la respuesta. Así la sección no se hace larga en el celular.

### Guía de toma de ramos

La toma de ramos debe explicar cómo se puede hacer, paso a paso y con imágenes (RF-04).

Propuesta:

- **Pasos numerados**, cada uno con una captura de pantalla y una frase corta: dónde ingresar, cómo buscar un ramo, cómo inscribirlo y cómo confirmar.
- **Antes de empezar:** un recuadro con lo que hay que revisar antes de inscribir (fechas del período, créditos disponibles y prerrequisitos).
- **Errores comunes:** qué hacer si un ramo no aparece, si no hay cupos o si el sistema indica que falta un prerrequisito.
- **Enlace a la fuente oficial** y fecha de la última verificación (RNF-03, RNF-04).

### Malla curricular

La malla curricular es para que los alumnos puedan tachar y ver su progreso, los créditos que se utilizan y con qué ramos va ligado cada uno.

Propuesta:

- **Vista por semestre:** una columna por semestre; cada ramo es una tarjeta con su nombre, su código y sus créditos.
- **Tachar ramos:** con un toque, la tarjeta se marca como aprobada, cambia de color y queda tachada.
- **Progreso:** arriba de la malla, una barra con el porcentaje de avance y el total de créditos aprobados sobre el total de la carrera (por ejemplo, "48 de 240 créditos").
- **Créditos por semestre:** al pie de cada columna, la suma de créditos de ese semestre.
- **Ramos ligados (prerrequisitos):** al tocar un ramo, se resaltan los ramos que lo habilitan y los que se desbloquean al aprobarlo. Los ramos que aún no se pueden tomar se ven atenuados.
- **Leyenda de colores:** aprobado, disponible para tomar y bloqueado por prerrequisito.

Requisitos relacionados: RF-12 (créditos, prioridad Alta) y RF-13 (prerrequisitos, prioridad Media). Los datos de créditos y prerrequisitos de cada ramo deben obtenerse de la malla oficial de la carrera.

## Identidad visual

Que sea con colores que se puedan utilizar para una página y que tengan un despliegue bueno. No se usan los colores ni el logo oficiales de la UNAB, para no confundirla con un sitio oficial (riesgo 5).

**Paleta elegida por el equipo.** Los tokens y los contrastes calculados están en la sección 3 de `docs/FORMA_DE_TRABAJO.md`.

| Color | HEX | Uso |
| --- | --- | --- |
| Cream | `#F2EEE9` | Fondo predominante |
| Red | `#E85234` | Identidad, acentos y acciones |
| Dark Blue | `#00408C` | Contraste, títulos y navegación selectiva |
| Blue | `#96ADD6` | Elementos secundarios y gráficos |
| Peach | `#F9B8AF` | Contenidos destacados |
| Pink | `#F2D7D3` | Superficies y agrupaciones |

> Pendiente: definir los colores de estado de la malla (aprobado, disponible y bloqueado), que la paleta no incluye.

**Propuesta de tipografía:** la fuente del sistema de cada teléfono (San Francisco en iPhone, Roboto en Android). No hay que descargarla, por lo que la página carga más rápido (RNF-11) y se ve natural en cada dispositivo.

**Propuesta de íconos:** un solo conjunto de íconos lineales y simples (por ejemplo, Heroicons, del mismo equipo de Tailwind CSS).

## Tono de comunicación

Propuesta: se le habla al estudiante de **"tú"**, con un tono cercano y claro, sin tecnicismos ni siglas sin explicar.

- Bienvenida: *"¡Te damos la bienvenida a la U! Aquí encontrarás lo que necesitas para tus primeras semanas."*
- "¿A quién acudo?": *"No hay preguntas tontas. Si no sabes a quién escribir, empieza por aquí."*
- Malla: *"Marca los ramos que ya aprobaste y mira cuánto has avanzado."*

## Diseño para celular

Para el diseño visual en el entorno de celular, debe quedar para todo tipo de teléfonos en general, desde iPhone, Samsung, Huawei, Oppo, Redmi, Xiaomi, etc. Debe tener un despliegue que sea para todo tipo y que pueda soportar.

Propuesta para lograrlo:

- **Diseño adaptable por tamaño de pantalla, no por marca:** la página se ajusta al ancho de la pantalla, así funciona en cualquier teléfono, incluso en los que todavía no existen. Se diseña primero para celular y después se amplía para tablet y computador.
- **Anchos de prueba:** 360 px (Android pequeños), 390 a 430 px (iPhone y Android grandes), 768 px (tablet) y 1280 px (computador).
- **Navegadores de prueba:** Safari en iPhone y Chrome en Android, que cubren la gran mayoría de los teléfonos.
- **Menú:** en celular, un botón de menú (☰) en el encabezado que despliega las secciones.
- **Malla en celular:** los semestres se apilan uno debajo del otro, y cada semestre puede abrirse o cerrarse.
- **Botones grandes:** al menos 44 px de alto, para tocarlos con el dedo sin equivocarse.

## Seguridad y calidad

Se deben mantener los secretos junto con la dirección IP del usuario y, lo más importante, evitar bugs.

- **Secretos:** todo lo que está en una página web es visible para cualquiera, por lo que nunca se guardan contraseñas ni claves en el código (`.gitignore` bloquea los archivos `.env`).
- **Dirección IP:** la plataforma no recopila ni guarda la IP de los estudiantes. La medición de visitas debe ser anónima y sin cookies (RNF-10).
- **Bugs:** cada cambio se prueba en los anchos y navegadores indicados antes de pasar a `main`. El detalle irá en `docs/05-testing.md`.

> Pendiente: agregar en `docs/02-requirements.md` un requisito no funcional sobre no recopilar la dirección IP.

## Referencias

- Una referencia de página para guiarnos en el diseño es https://www.educarchile.cl.

> Documento pendiente de elaboración.
