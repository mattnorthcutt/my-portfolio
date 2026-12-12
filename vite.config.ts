import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/my-portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        diy: resolve(import.meta.dirname, 'projects/diy-project-planner/index.html'),
        modforge: resolve(import.meta.dirname, 'projects/modforge/index.html'),
      },
    },
  },
})
