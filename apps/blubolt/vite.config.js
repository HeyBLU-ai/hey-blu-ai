import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  base: '/blubolt/',
  css: { postcss: { plugins: [] } },
  build: {
    outDir: fileURLToPath(new URL('../../blubolt', import.meta.url)),
    emptyOutDir: true,
  },
})
