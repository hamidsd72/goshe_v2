import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath, URL } from 'node:url'

const apiTarget = process.env.GOSHE_API_PROXY_TARGET || 'http://127.0.0.1:8000'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { BUCKET_URL_ASSETS } = loadEnv(mode, process.cwd(), 'BUCKET_URL_ASSETS')
  const bucketBase = BUCKET_URL_ASSETS?.trim().replace(/\/+$/, '')
  const imageBase = bucketBase ? bucketBase + '/' : ''

  return {
    plugins: [react(), {
      name: 'bucket-favicon',
      transformIndexHtml() {
        return [{
          tag: 'link',
          attrs: { rel: 'icon', type: 'image/png', href: imageBase + 'logo.png' },
          injectTo: 'head',
        }]
      },
    }],
    define: { 'import.meta.env.BUCKET_URL_ASSETS': JSON.stringify(imageBase) },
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
  }
})
