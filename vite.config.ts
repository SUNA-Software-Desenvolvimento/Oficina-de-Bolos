import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativo: o build funciona em qualquer subcaminho (prévia, CDN ou hospedagem própria).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
