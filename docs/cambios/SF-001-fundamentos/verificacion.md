# Verificación de SF-001

**Fecha:** 30-12-2026 y 31-12-2026 · **Rama:** `chore/initial-setup` · **Dirección probada:** `http://localhost:5173` (desarrollo) y `https://ranto-dev05.github.io/StudentFlow-Hub/` (publicada)

| Escenario | Cómo se probó | Resultado |
| --- | --- | --- |
| Levantar la página en local | Node.js 24.22 y npm 11.19. `npm install` (0 vulnerabilidades) y `npm run dev`. La página abrió en `http://localhost:5173`. La consola mostró un 404 de `favicon.ico`; se corrigió con `<link rel="icon" href="data:," />` en `index.html`. El 31-12-2026, después de recargar, la consola quedó sin errores. | Aprobado |
| Compilar la versión para publicar | `npm run build` el 31-12-2026, con el código actual: termina sin errores y genera `dist/` con `index.html`, un CSS y un JS. | Aprobado |
| Ver la página en distintos tamaños (RNF-01) | En el computador, a pantalla completa. Con la vista de dispositivo del navegador, a 360 × 557 px: el título se lee completo, sin desplazamiento horizontal. | Aprobado. Con la página publicada, en el computador a 360 × 557 px y en un celular real (31-12-2026). |
| Publicar la página | Integrado en `main` con el Pull Request #45. El primer intento del workflow falló: la regla del entorno `github-pages` solo permitía publicar desde `develop`. Se cambió para permitir solo `main` y se relanzó. La página abrió en el computador y en un celular real, sin errores en la consola. | Aprobado |

## Notas

- No se pudo con el servidor local (firewall de Windows, red Pública); se hizo con la página publicada.
- La vista previa (`npm run preview`) se revisó el 30-12-2026 en `http://localhost:4173/StudentFlow-Hub/`. Así se encontró que la ruta base no se aplicaba en la vista previa, lo que dejaba la página en blanco; se corrigió en `vite.config.ts`.
- Sin `--host`, el servidor solo atiende `localhost`: abrirlo con la dirección de red da `ERR_CONNECTION_REFUSED`, y es lo esperado.
- `npm run dev` levanta un solo servidor por proyecto: si queda otro abierto, Vite no arranca hasta cerrarlo con Ctrl + C.

**Conclusión:** Aprobado. Los cuatro escenarios se cumplen.
