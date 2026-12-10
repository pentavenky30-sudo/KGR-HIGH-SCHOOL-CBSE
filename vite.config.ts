import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // GitHub Pages project site lives under /KGR-HIGH-SCHOOL-CBSE/.
  // Dev server stays at the root so local URLs remain short.
  base: mode === 'production' ? '/KGR-HIGH-SCHOOL-CBSE/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
}))
