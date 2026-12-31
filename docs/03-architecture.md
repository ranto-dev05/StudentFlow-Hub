# Arquitectura

Cómo está construido StudentFlow-Hub: un sitio estático, sin servidor ni base de datos, publicado en GitHub Pages. Se documenta con los dos primeros niveles del modelo C4, el pilar C4 de MC4D (sección 2 de [FORMA_DE_TRABAJO.md](FORMA_DE_TRABAJO.md)).

## 1. Datos clave

| Dato | Valor |
| --- | --- |
| Usuarios | Estudiantes nuevos de Ingeniería en Computación e Informática de la UNAB, generación de febrero de 2027 |
| Publicación | 12-02-2027, en GitHub Pages |
| Dirección prevista | `https://ranto-dev05.github.io/StudentFlow-Hub/` (GitHub Pages aún no está activado) |
| Repositorio | `ranto-dev05/StudentFlow-Hub`, público |
| Alcance | Contactos, preguntas frecuentes, guía de toma de ramos y malla curricular ([requisitos](02-requirements.md)) |
| Restricciones | Sin backend, sin cuentas, sin datos personales y sin presupuesto |

## 2. Contexto (C1)

```mermaid
flowchart LR
    E["Estudiante nuevo"]
    EQ["Equipo StudentFlow-Hub"]
    S["StudentFlow-Hub<br/>sitio estático"]
    U["Sitios oficiales de la UNAB"]
    F["Formulario de comentarios"]
    M["Medición de visitas sin cookies"]

    E -->|"consulta y marca ramos"| S
    EQ -->|"publica y actualiza"| S
    S -->|"enlaza como fuente"| U
    S -->|"enlaza"| F
    S -->|"cuenta visitas anónimas"| M
```

| Elemento | Rol |
| --- | --- |
| Estudiante nuevo | Usa la página desde un celular, tablet o computador. |
| Equipo | Mantiene el código y verifica el contenido. |
| Sitios oficiales de la UNAB | Fuente a la que enlaza cada sección (RNF-03). |
| Formulario de comentarios | Servicio externo para dejar comentarios (RF-08). |
| Medición de visitas | Servicio externo, anónimo y sin cookies (RNF-10, RNF-12). |

## 3. Contenedores (C2)

```mermaid
flowchart TB
    subgraph GP["GitHub Pages"]
        A["HTML, CSS y JavaScript<br/>compilados por Vite"]
        J[("Archivos JSON<br/>contenido")]
    end

    subgraph NAV["Navegador del estudiante"]
        W["Aplicación web<br/>TypeScript + Tailwind CSS"]
        L[("LocalStorage<br/>progreso de la malla")]
    end

    X["Archivo de respaldo<br/>del estudiante<br/>(después del MVP)"]

    A -->|"se descarga"| W
    J -->|"se lee"| W
    W <-->|"guarda y lee"| L
    W <-->|"exporta e importa"| X
```

**Flujo de datos:**

1. El navegador descarga la página desde GitHub Pages.
2. La aplicación muestra cada sección con el contenido de los archivos JSON, que vienen incluidos en la página al compilar.
3. Si el estudiante ya había marcado ramos, recupera su progreso desde LocalStorage.
4. Cada ramo marcado o desmarcado se guarda de inmediato en LocalStorage (RNF-06).
5. Para cambiar de dispositivo, el estudiante exporta su progreso a un archivo y lo importa en el otro (RF-11, después del MVP).

El progreso nunca se envía a un servidor.

## 4. Stack

| Capa | Elección | Estado |
| --- | --- | --- |
| Estructura | HTML5 semántico | Confirmado |
| Lógica | TypeScript, sin framework | Confirmado |
| Estilos | Tailwind CSS, con los tokens de `src/styles/tokens.css` | Confirmado |
| Compilación | Vite | Confirmado; la versión se fija en SF-001 |
| Contenido | Archivos JSON | Confirmado (RNF-09) |
| Persistencia | LocalStorage | Confirmado (RNF-06) |
| Entorno | Node.js LTS y npm | Confirmado |
| Pruebas | Manuales primero; Vitest y Playwright cuando el código crezca | Ver [pruebas](05-testing.md) |
| Validación de datos | Scripts en Python | Por confirmar |
| Medición de visitas | Herramienta anónima y sin cookies | Por confirmar (SF-008) |

## 5. Publicación

| Dato | Valor |
| --- | --- |
| Producción | Lo integrado en `main` se publica en GitHub Pages |
| Integración | Los cambios llegan a `develop` por Pull Request |
| Ruta base | `/StudentFlow-Hub/`: se configura como `base` en `vite.config.ts`, o la página publicada se ve en blanco |
| Fuente de Pages | GitHub Actions (por activar) |
| Primera publicación | Página mínima en H4, dentro de SF-001 (decidido el 31-12-2026) |

El proceso paso a paso está en [despliegue](06-deployment.md).

## 6. Mapa de la página

Una sola página que se recorre de arriba hacia abajo. El diseño de cada sección está en [diseño](04-design.md).

```text
/StudentFlow-Hub/
  encabezado        Nombre, menú y buscador (RF-03)
  #contactos        Contactos esenciales y "¿A quién acudo?" (RF-01, RF-10)
  #preguntas        Preguntas frecuentes por tema (RF-02)
  #toma-de-ramos    Guía paso a paso con imágenes (RF-04)
  #malla            Malla, créditos y avance (RF-05 a RF-07, RF-12)
  pie               Aviso no oficial, comentarios y fecha de verificación (RNF-04, RNF-05, RF-08)
```

## 7. Fuentes del contenido

Ningún dato universitario se inventa: si falta, queda como pendiente.

| Contenido | Archivo | Fuente oficial | Estado |
| --- | --- | --- | --- |
| Malla y créditos (prerrequisitos, después del MVP) | `src/data/malla.json` | Malla oficial de la carrera | Pendiente |
| Contactos | `src/data/contactos.json` | Directoras de carrera y DGDE | Pendiente |
| Preguntas frecuentes | `src/data/preguntas.json` | Sitios oficiales de la UNAB; la encuesta sugiere los temas | Pendiente |
| Guía de toma de ramos | `src/data/toma-de-ramos.json` e imágenes en `public/images/` | Proceso oficial de inscripción | Pendiente |

Cada registro incluye el enlace a su fuente y la fecha de verificación (RNF-03, RNF-04).

## 8. Decisiones

| Decisión | Por qué | Relacionado |
| --- | --- | --- |
| Sitio estático, sin backend | La primera versión no necesita cuentas ni datos compartidos; es gratis y más seguro. | Restricciones |
| Contenido en JSON | Se actualiza sin tocar el código. | RNF-09, riesgos 1 y 8 |
| JSON en `src/data/` | Se incluyen al compilar: TypeScript detecta errores en los datos y el workflow no publica una versión rota. Corregir un dato siempre pasa por `main`, así que cargarlos aparte no ahorraba nada. Decidido el 31-12-2026 (#25). | RNF-09 |
| Progreso en LocalStorage | Guarda el avance sin servidor ni datos personales. | RNF-02, RNF-06 |
| Exportar e importar el progreso | Compensa la falta de sincronización. Después del MVP. | RF-11, riesgo 6 |
| Sin framework frontend | El alcance no lo requiere y reduce lo que hay que aprender. | — |
| Formulario y medición externos | Comentarios y visitas sin servidor propio ni cookies. | RF-08, RNF-10 |

Las decisiones que necesiten más detalle se registran como ADR en `docs/decisions/`.

## 9. Fuera de la primera versión

- Cuentas, inicio de sesión y sincronización entre dispositivos.
- Servidor, base de datos o API propia.
- Exportar e importar el progreso (RF-11) y prerrequisitos (RF-13).
- Comunidad estudiantil (RF-09) y carrusel de eventos ([propuesta](cambios/carrusel/propuesta.md)).
- Otras carreras y sedes.
- Integraciones institucionales y asistentes inteligentes.

## 10. Antes de programar

1. Aprobar la [propuesta de SF-001](cambios/SF-001-fundamentos/propuesta.md).
2. Crear la rama `chore/initial-setup` desde `develop`.
3. Configurar la ruta base de Vite (sección 5).
4. Reunir los datos oficiales de la sección 7 antes de H4.
