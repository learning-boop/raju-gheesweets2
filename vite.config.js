import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The white, ivory and champagne-gold homepage (src/home/). It is served at
// "/" and, for sharing as "v3", at "/v3/" too (v3/index.html, same code,
// hidden from search engines).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        v3: resolve(import.meta.dirname, 'v3/index.html'),
      },
    },
  },
})
