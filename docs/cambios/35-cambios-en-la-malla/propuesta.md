# #35: cambios en la malla

Issue: [#35](https://github.com/ranto-dev05/StudentFlow-Hub/issues/35). Es parte de SF-007 (malla curricular).

## Por qué

El progreso de cada estudiante se guarda en su navegador (RNF-06). Si la universidad cambia la malla o se corrige un dato, el progreso podría apuntar a ramos que ya no existen o perderse (riesgo 6 de [01-planning.md](../../01-planning.md)). Además, nadie se entera hoy de que la malla oficial cambió.

## Qué cambia

- Cada ramo se identifica con un código estable, no con su nombre.
- `malla.json` incluye la versión de la malla y la fecha de verificación.
- Si el progreso guardado no coincide con la malla actual, la página conserva lo que coincide y avisa al estudiante, sin borrar nada en silencio.
- La persona responsable del proyecto se mantiene al tanto de los cambios en la página oficial.
- Después del MVP: una revisión automática mensual (GitHub Actions) compara el PDF oficial con la última versión revisada y abre un Issue si cambió.

## Qué no incluye

- Actualizar `malla.json` de forma automática: la detección solo avisa y una persona revisa el cambio.
- Equivalencias entre ramos de una malla antigua y una nueva.
- Sincronizar el progreso entre dispositivos.
- Detectar cambios fuera del PDF oficial (otra página u otra dirección del archivo).
- En el MVP, la revisión automática mensual y la importación del progreso (RF-11) salieron el 23-12-2026. Sus escenarios quedan escritos para cuando se sumen.

## Escenarios

### Escenario: el progreso coincide con la malla (RF-06, RNF-06)
- **Dado** un estudiante con ramos marcados y una malla sin cambios
- **Cuando** abre la malla
- **Entonces** ve los mismos ramos marcados, sin avisos

### Escenario: se corrige el nombre de un ramo (RF-06)
- **Dado** un ramo marcado cuyo nombre se corrigió en `malla.json`, con el mismo código
- **Cuando** el estudiante abre la malla
- **Entonces** el ramo sigue marcado y aparece con el nombre nuevo

### Escenario: un ramo guardado ya no existe (RF-06)
- **Dado** un progreso guardado con un ramo cuyo código ya no está en la malla actual
- **Cuando** el estudiante abre la malla
- **Entonces** los ramos que coinciden siguen marcados, ve un aviso de que la malla cambió, y el progreso guardado no se borra

### Escenario: importar progreso de otra versión de la malla (RF-11, después del MVP)
- **Dado** un archivo de progreso exportado con una versión anterior de la malla
- **Cuando** el estudiante lo importa
- **Entonces** pasa lo mismo que en el escenario anterior: se conserva lo que coincide y aparece el aviso

### Escenario: ver la versión de la malla (RNF-03, RNF-04)
- **Dado** `malla.json` con versión y fecha de verificación
- **Cuando** el estudiante abre la malla
- **Entonces** ve la fecha de la última verificación y el enlace a la malla oficial

### Escenario: el PDF oficial cambió (riesgo 6)
- **Dado** la revisión mensual programada
- **Cuando** el PDF oficial es distinto de la última versión revisada
- **Entonces** se abre un Issue para renovar o actualizar la malla, y `malla.json` no cambia

### Escenario: el PDF oficial no cambió (riesgo 6)
- **Dado** la revisión mensual programada
- **Cuando** el PDF oficial es igual a la última versión revisada
- **Entonces** no se abre ningún Issue

### Escenario: el PDF oficial no se puede descargar (riesgo 6)
- **Dado** la revisión mensual programada
- **Cuando** el PDF no responde o cambió de dirección
- **Entonces** se abre un Issue que avisa que no se pudo revisar la malla

## Dudas abiertas

- ¿Qué código usa cada ramo? El PDF oficial no los trae (#26).
- ¿Los ramos que ya no existen se quedan guardados para siempre, o el estudiante puede descartarlos desde el aviso?
- ¿Dónde se guarda la huella de la última versión revisada del PDF?
