# Verificación de SF-001

**Fecha:** 30-12-2026 y 31-12-2026 · **Rama:** `chore/initial-setup` · **Dirección probada:** `http://localhost:5173` (desarrollo)

| Escenario | Cómo se probó | Resultado |
| --- | --- | --- |
| Levantar la página en local | Node.js 24.22 y npm 11.19. `npm install` (0 vulnerabilidades) y `npm run dev`. La página abrió en `http://localhost:5173`. La consola mostró un 404 de `favicon.ico`; se corrigió con `<link rel="icon" href="data:," />` en `index.html`. El 31-12-2026, después de recargar, la consola quedó sin errores. | Aprobado |
| Compilar la versión para publicar | `npm run build` el 31-12-2026, con el código actual: termina sin errores y genera `dist/` con `index.html`, un CSS y un JS. | Aprobado |
| Ver la página en distintos tamaños (RNF-01) | En el computador, a pantalla completa. Con la vista de dispositivo del navegador, a 360 × 557 px: el título se lee completo, sin desplazamiento horizontal. | Aprobado en el navegador. **Pendiente** en un celular real (Issue #43) |
| Publicar la página | Se prueba después de integrar SF-001 en `main`, en `https://ranto-dev05.github.io/StudentFlow-Hub/`. | **Pendiente** |

## Notas

- La prueba en un celular real con el servidor local no se pudo hacer: el firewall de Windows bloquea la conexión porque la red está marcada como Pública. Se hará con la página publicada (Issue #43).
- La vista previa (`npm run preview`) se revisó el 30-12-2026 en `http://localhost:4173/StudentFlow-Hub/`. Así se encontró que la ruta base no se aplicaba en la vista previa, lo que dejaba la página en blanco; se corrigió en `vite.config.ts`.
- Sin `--host`, el servidor solo atiende `localhost`: abrirlo con la dirección de red da `ERR_CONNECTION_REFUSED`, y es lo esperado.
- `npm run dev` levanta un solo servidor por proyecto: si queda otro abierto, Vite no arranca hasta cerrarlo con Ctrl + C.

**Conclusión:** Pendiente. No se encontraron errores abiertos: la página funciona en local y la compilación termina bien. Falta probar en un celular real y publicar.
