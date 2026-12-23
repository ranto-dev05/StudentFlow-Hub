---
name: verificar-pagina
description: Compila la página, la levanta en la vista previa de producción, revisa la lista de verificación aplicable y escribe verificacion.md con resultados reales. Usar después de cambiar la interfaz, los datos o la publicación.
---

# Verificar la página

**Entrada:** la carpeta del cambio (por ejemplo, `SF-001-fundamentos`).

## Pasos

1. Leer `propuesta.md` del cambio y la lista de verificación de `docs/05-testing.md` que corresponda.
2. Ejecutar y anotar el resultado de cada comando que exista en `package.json`:
   ```bash
   npm run build
   npm run preview   # http://localhost:4173/StudentFlow-Hub/
   ```
3. Revisar en la vista previa:
   - La página carga sin errores en la consola.
   - Cada escenario de la propuesta, uno por uno.
   - Anchos de 360 px y 1280 px.
   - Ningún dato personal visible y aviso de iniciativa no oficial (RNF-05), cuando exista.
4. Escribir `docs/cambios/<cambio>/verificacion.md` con la plantilla de `docs/cambios/README.md`: una fila por escenario.
5. Informar el resultado: **Aprobado** o **Con errores**, con el detalle.

## Reglas

- Registrar solo lo que realmente se ejecutó. Lo que no se pudo probar queda como **Pendiente**, nunca como aprobado.
- Las pruebas en celulares reales y Lighthouse las hace una persona; anotarlas como pendientes si no se hicieron.
- Detener el servidor de vista previa al terminar.
