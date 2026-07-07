import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
    allowedHosts: ['localhost', 'frontend'],
    proxy: {
      '/health': {
        target: process.env.VITE_API_TARGET || 'http://backend:8001',
        changeOrigin: true,
      },
    },
  }
})