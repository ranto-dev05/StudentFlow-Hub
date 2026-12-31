import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages publica la página en /StudentFlow-Hub/ (docs/03-architecture.md).
// La compilación y la vista previa usan esa ruta; el desarrollo usa la raíz.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'serve' && !isPreview ? '/' : '/StudentFlow-Hub/',
  plugins: [tailwindcss()],
}));
