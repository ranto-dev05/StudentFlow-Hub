# Pruebas

Estrategia y casos de prueba: dónde levantar la página, qué probar, cuándo y cómo registrar los errores encontrados.

> Los comandos `npm` de este documento estarán disponibles cuando el proyecto esté configurado con Vite (hito H4).

## 1. Dónde levantar la página

La página se prueba en tres lugares, de menor a mayor parecido con lo que verá el estudiante.

| Entorno | Para qué sirve | Cómo se levanta | Dirección |
| --- | --- | --- | --- |
| **Local (desarrollo)** | Probar mientras se programa. Los cambios se ven al guardar, sin recargar. | `npm run dev` | `http://localhost:5173` |
| **Local en el celular** | Probar en un teléfono real sin publicar nada. El computador y el celular deben estar en la misma red wifi. | `npm run dev -- --host` | La dirección `Network` que muestra la terminal (no se anota en el repositorio) |
| **Vista previa de producción** | Probar la versión compilada, igual a la que se publicará. | `npm run build` y luego `npm run preview` | `http://localhost:4173` |
| **Producción** | La página publicada para los estudiantes. Solo recibe lo que se integra a `main`. | GitHub Pages (automático) | La dirección de GitHub Pages del repositorio |

> **Cuidado con la privacidad.** La dirección `Network` de Vite es la de tu red y no se escribe en archivos, Issues ni capturas que se suban al repositorio. El 31-12-2026, al probar en un celular, una dirección real quedó a la vista en una captura compartida durante el trabajo. Fue un error humano y no llegó al repositorio. Si vuelve a pasar: borrarla antes del commit y, si ya se subió, avisar para limpiar el historial.

**Regla:** nada llega a producción sin haberse probado antes en local y en la vista previa.

## 2. Tipos de prueba

### 2.1 Pruebas manuales (desde el inicio)

Se recorre la página como lo haría un estudiante, siguiendo la lista de verificación de la sección 4. Son las pruebas principales del MVP.

### 2.2 Pruebas en distintos dispositivos

Para cumplir RNF-01 (que funcione en todo tipo de teléfonos):

- **Modo dispositivo de Chrome:** con la página abierta, `F12` y luego el ícono de celular (o `Ctrl + Shift + M`). Permite simular distintos tamaños de pantalla sin tener los teléfonos.
- **Anchos que se prueban:** 360 px, 390 px, 430 px, 768 px y 1280 px (definidos en `docs/04-design.md`).
- **Teléfonos reales:** al menos un iPhone (Safari) y un Android (Chrome), con el entorno "Local en el celular".

### 2.3 Rendimiento y accesibilidad (Lighthouse)

Lighthouse viene incluido en Chrome: `F12` → pestaña **Lighthouse** → modo **Mobile** → **Analyze page load**. Se ejecuta sobre la vista previa de producción (`npm run preview`), no sobre el entorno de desarrollo.

| Métrica | Mínimo esperado | Requisito |
| --- | --- | --- |
| Rendimiento (Performance) | 90 | RNF-11 |
| Accesibilidad (Accessibility) | 90 | RNF-08 |
| Buenas prácticas (Best Practices) | 90 | — |

### 2.4 Validación de los datos

El contenido vive en archivos JSON (RNF-09) en `src/data/`. Un JSON mal escrito detiene la compilación, pero un dato incompleto, como un contacto sin fuente, puede llegar a la página. Un script en Python, ubicado en `scripts/`, revisa antes de cada integración que:

- todos los archivos JSON tengan un formato válido;
- cada ramo tenga nombre, código, semestre y créditos mayores que cero;
- cada prerrequisito apunte a un ramo que exista en la malla;
- cada contacto y cada sección tengan su enlace a la fuente oficial y su fecha de verificación (RNF-03, RNF-04).

### 2.5 Pruebas automatizadas (cuando el código crezca)

Se incorporan de forma progresiva, según las necesidades reales del proyecto:

- **Vitest (pruebas unitarias):** comprueba funciones aisladas. Por ejemplo, que el cálculo de créditos aprobados y del porcentaje de avance sea correcto.
- **Playwright (pruebas de navegación):** simula a un estudiante en el navegador. Por ejemplo, marcar un ramo, recargar la página y comprobar que sigue marcado.

## 3. Cuándo se prueba

| Momento | Quién | Qué se prueba |
| --- | --- | --- |
| **Mientras se programa** | Quien desarrolla | La funcionalidad en curso, en el entorno local. |
| **Antes de abrir un Pull Request hacia `develop`** | Quien desarrolla | La lista de verificación de la funcionalidad modificada y la validación de datos. |
| **Al revisar el Pull Request** | Otra persona del equipo | Que el cambio funcione en su propio computador o celular. |
| **Antes de integrar `develop` en `main`** | Todo el equipo | La lista de verificación completa, los dispositivos y Lighthouse (hito H7). |

## 4. Lista de verificación del MVP

Cada caso indica la acción que se hace y el resultado esperado.

### Contactos y "¿A quién acudo?"

- [ ] Al abrir la página, los contactos esenciales aparecen en el primer recuadro (RF-01).
- [ ] Al elegir una situación en "¿A quién acudo?", aparece el contacto correcto (RF-10).
- [ ] Cada contacto tiene enlace a la fuente oficial y fecha de verificación (RNF-03, RNF-04).

### Preguntas frecuentes

- [ ] Las preguntas aparecen agrupadas por tema y se abren al tocarlas (RF-02).
- [ ] Al buscar una palabra clave, se muestran solo las preguntas relacionadas (RF-03).
- [ ] Al buscar una palabra sin resultados, aparece un mensaje claro y no una página vacía.

### Guía de toma de ramos

- [ ] Los pasos aparecen en orden, cada uno con su imagen (RF-04).
- [ ] Las imágenes se leen bien en un celular de 360 px.

### Malla curricular

- [ ] La malla muestra los ramos por semestre con sus créditos (RF-05, RF-12).
- [ ] Al tocar un ramo, queda marcado como aprobado y tachado (RF-06).
- [ ] La barra de avance y los créditos aprobados se actualizan al marcar o desmarcar (RF-07, RF-12).
- [ ] Al recargar la página, los ramos marcados se mantienen (RNF-06).
- [ ] Al exportar el progreso e importarlo en otro navegador, se recupera igual (RF-11). *Después del MVP.*
- [ ] Al tocar un ramo, se resaltan sus prerrequisitos y los ramos que desbloquea (RF-13). *Después del MVP.*

### General

- [ ] El aviso de iniciativa estudiantil no oficial es visible (RNF-05).
- [ ] El enlace al formulario de comentarios funciona (RF-08).
- [ ] La página no guarda datos personales ni usa cookies de seguimiento (RNF-02, RNF-10). Se revisa en `F12` → **Application** → **Cookies** y **Local Storage**: solo debe aparecer el progreso de la malla.
- [ ] Si un archivo de datos no carga, aparece un mensaje de respaldo y la página no se queda congelada (RNF-07).

## 5. Registro de errores

Cada error encontrado se registra como un Issue en GitHub, con la etiqueta `bug`, y se corrige en una rama `fix/`.

Un buen reporte incluye:

1. **Qué se hizo:** los pasos para reproducir el error.
2. **Qué se esperaba** y **qué pasó en realidad**.
3. **Dónde:** dispositivo, navegador y ancho de pantalla.
4. **Evidencia:** una captura de pantalla.

Ejemplo:

> **Título:** La malla no guarda los ramos marcados en Safari
> **Pasos:** abrir la malla en un iPhone, marcar "Cálculo I", recargar la página.
> **Esperado:** "Cálculo I" sigue marcado.
> **Resultado:** "Cálculo I" aparece sin marcar.
> **Dónde:** iPhone 13, Safari, 390 px.
