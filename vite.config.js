import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ViteImageOptimizer({
      jpeg: { quality: 78, progressive: true, mozjpeg: true },
      jpg:  { quality: 78, progressive: true, mozjpeg: true },
      png:  { quality: 80 },
      webp: { quality: 78 },
    }),
  ],
})
