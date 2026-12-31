# Despliegue

Proceso de publicación de la plataforma en GitHub Pages. La arquitectura de publicación está en la sección 5 de [arquitectura](03-architecture.md), y los entornos de prueba, en [pruebas](05-testing.md).

## Flujo previsto

El flujo de CI/CD previsto utilizará GitHub Actions:

1. El desarrollador o agente realiza cambios en una rama temporal.
2. Se crea un Pull Request.
3. Se ejecuta el análisis estático.
4. Se ejecutan las pruebas automatizadas.
5. Se verifica la compilación.
6. Se realiza una revisión humana.
7. Los cambios aprobados se integran a `develop`.
8. Una versión estable se integra a `main`.
9. Se genera el artefacto estático de producción.
10. Se publica la aplicación mediante GitHub Pages.

Los cambios que no superen las validaciones deberán corregirse antes de ser integrados. Los pasos 3 y 4 se incorporan cuando existan esas herramientas; mientras tanto, la revisión es manual.

## Por configurar

- [x] Activar GitHub Pages con GitHub Actions como fuente (Settings → Pages).
- [x] Configurar `base: '/StudentFlow-Hub/'` en `vite.config.ts` (SF-001; se aplica al compilar y en la vista previa).
- [x] Crear el workflow que compila y publica al integrar en `main`.
- [x] Probar la versión publicada en celular y computador.

> Documento pendiente de elaboración: se completa al configurar la publicación.
