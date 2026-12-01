import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      'lottie-web': path.resolve(
        import.meta.dirname,
        './node_modules/lottie-web/build/player/lottie_light.js',
      ),
    },
  },
  build: {
    chunkSizeWarningLimit: 750,
  },
})
