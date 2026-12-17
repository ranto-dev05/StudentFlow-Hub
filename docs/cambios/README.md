# Cambios

Cada cambio tiene su propia carpeta, para saber por qué se hizo, cómo se hizo y si funcionó.

| Archivo | Responde | Cuándo se escribe |
| --- | --- | --- |
| `propuesta.md` | ¿Por qué y qué cambia? | Antes de empezar |
| `diseno.md` | ¿Qué decisiones se tomaron y qué se descartó? | Solo si hay decisiones relevantes |
| `tareas.md` | ¿Qué pasos faltan? | Al aprobar la propuesta |
| `verificacion.md` | ¿Qué se probó y qué resultó? | Después de probar, con resultados reales |

**Nombre de la carpeta:** el ID y un nombre corto, por ejemplo `SF-001-fundamentos`. El estado de cada cambio se lleva en el [backlog](../management/BACKLOG.md).

## Plantillas

### propuesta.md

```markdown
# SF-___: nombre

## Por qué
## Qué cambia
## Qué no incluye
## Cómo se sabe que está listo
## Dudas abiertas
```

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

| Qué se probó | Resultado |
| --- | --- |

**Conclusión:**
```
