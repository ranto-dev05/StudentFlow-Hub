# Cambios

Cada cambio tiene su propia carpeta, para saber por qué se hizo, cómo se hizo y si funcionó. Es el pilar D (SDD) de MC4D: se especifica antes de programar.

| Archivo | Responde | Cuándo se escribe |
| --- | --- | --- |
| `propuesta.md` | ¿Por qué, qué cambia y cómo se comprueba? | Antes de empezar |
| `diseno.md` | ¿Qué decisiones se tomaron y qué se descartó? | Solo si hay decisiones relevantes |
| `tareas.md` | ¿Qué pasos faltan? | Al aprobar la propuesta |
| `verificacion.md` | ¿Se cumplió cada escenario? | Después de probar, con resultados reales |

**Nombre de la carpeta:** el ID y un nombre corto, por ejemplo `SF-001-fundamentos`. El estado de cada cambio se lleva en el [backlog](../management/BACKLOG.md).

## Plantillas

### propuesta.md

```markdown
# SF-___: nombre

## Por qué
## Qué cambia
## Qué no incluye
## Escenarios

### Escenario: nombre (RF-__)
- **Dado** (situación inicial)
- **Cuando** (acción)
- **Entonces** (resultado que se puede comprobar)

## Dudas abiertas
```

Cada escenario indica el requisito que cumple, para seguir el camino requisito → escenario → verificación.

### diseno.md

```markdown
# Diseño de SF-___

## Decisión 1: nombre
**Elegimos:**
**Por qué:**
**Descartamos:**
```

### verificacion.md

```markdown
# Verificación de SF-___

**Fecha:** · **Rama:** · **Dirección probada:**

| Escenario | Cómo se probó | Resultado |
| --- | --- | --- |

**Conclusión:**
```
