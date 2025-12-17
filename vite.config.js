import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 2100,
    strictPort: true,
    host: true // This allows you to access it from your phone's browser via 0.0.0.0
  }
})
