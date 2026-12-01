import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { projectHTML } from './scripts/project-html.js'

export default defineConfig({
  plugins: [react(), projectHTML()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
})
