import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true
      },
      manifest: {
        name: 'Grade-R App', // <--- CHANGED NAME SLIGHTLY TO FORCE UPDATE
        short_name: 'Grade-R',
        description: 'The Ultimate Academic Tracker',
        theme_color: '#0a0a0a',
        background_color: '#0a0a0a',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'grade-r.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'grade-r.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  build: {
    minify: false,
    chunkSizeWarningLimit: 2000,
    sourcemap: false
  },
  server: {
    port: 2100,
    strictPort: true,
    host: true
  }
})
