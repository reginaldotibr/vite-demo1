
// vite.config.js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  // opcional: se seu site ficará numa subpasta no servidor:
  // base: '/minha-subpasta/',
  // opcional: para trocar a pasta de saída do build:
  // build: { outDir: 'build' },
})
