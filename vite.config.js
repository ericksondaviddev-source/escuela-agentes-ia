import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  // En desarrollo el navegador guardaba módulos viejos (niveles bloqueados / errores fantasma):
  // sin caché, cada recarga trae el código real. Solo afecta a `vite dev`, no al build.
  server: {
    headers: { 'Cache-Control': 'no-store' },
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
  },
});
