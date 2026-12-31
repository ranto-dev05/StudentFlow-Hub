# SF-001: fundamentos

## Por qué

Todavía no hay código. Antes de diseñar, el equipo necesita una página mínima que se levante igual en todos los computadores.

## Qué cambia

- Se configuran Vite, TypeScript y Tailwind CSS.
- Se crea la estructura inicial de `src/` y `public/`.
- La página muestra un texto simple que confirma que el entorno funciona.
- La página se publica en GitHub Pages: al integrar en `main`, GitHub Actions la compila y la publica (decidido el 31-12-2026, Issue #43).

## Qué no incluye

Navegación, buscador, malla ni identidad visual. Eso llega desde SF-002.

## Escenarios

### Escenario: levantar la página en local
- **Dado** un computador con Node.js LTS y el repositorio clonado
- **Cuando** se ejecutan `npm install` y `npm run dev`
- **Entonces** la página abre en `http://localhost:5173` y la consola no muestra errores

### Escenario: compilar la versión para publicar
- **Dado** el proyecto configurado
- **Cuando** se ejecuta `npm run build`
- **Entonces** la compilación termina sin errores y genera la carpeta `dist/`

### Escenario: ver la página en distintos tamaños (RNF-01)
- **Dado** la página levantada
- **Cuando** se abre en un computador y en un celular de 360 px de ancho
- **Entonces** el texto se lee completo, sin desplazamiento horizontal

### Escenario: publicar la página
- **Dado** SF-001 integrado en `main` y GitHub Pages activado con GitHub Actions como fuente
- **Cuando** termina el workflow de publicación
- **Entonces** la página abre en `https://ranto-dev05.github.io/StudentFlow-Hub/`, en un computador y en un celular real, sin errores en la consola

## Dudas abiertas

Ninguna. La página se publica en H4, como indica el cronograma de `docs/01-planning.md` (decidido el 31-12-2026).
