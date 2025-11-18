import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({
    include: '**/*.{jsx,js}'
  })],
  build: {
    outDir: 'dist'
  },
  server: {
    host: true,  // Permite acceso externo
    port: 5173
  }
})
