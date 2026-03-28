import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    // Proxy API requests to avoid CORS issues
    proxy: {
      '/api-proxy': {
        target: 'https://api.dfkz.xo.je',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-proxy/, '/egydead')
      }
    }
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true
  }
})