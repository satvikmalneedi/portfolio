import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Trailing slash matters: BASE_URL is used to build asset paths (favicon, laptop.glb).
  base: '/portfolio/',
  server: {
    host: true,
  },
  build: {
    // No manualChunks here: hand-splitting React and three.js into separate vendor chunks
    // created a circular import that crashed the page on load (blank screen). The 3D laptop
    // is lazy-loaded in Home.jsx instead, so three.js already lands in its own async chunk.
    chunkSizeWarningLimit: 1000,
  },
})
