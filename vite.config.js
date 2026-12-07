import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Vercel's Express integration serves files from /public through its CDN.
  // Keep the existing public/images directory while writing the compiled SPA here.
  publicDir: false,
  build: {
    outDir: 'public',
    emptyOutDir: false,
    assetsDir: 'assets',
  },
})
