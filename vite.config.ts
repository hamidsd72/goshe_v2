import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

const apiTarget = process.env.GOSHE_API_PROXY_TARGET || 'http://127.0.0.1:8000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '^/api-backend(?:/|$)': {
        target: apiTarget,
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api-backend/, ''),
      },
    },
  },
})
