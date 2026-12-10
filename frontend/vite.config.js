import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const normalizeBase = (raw) => {
  const value = (raw || '/').trim()
  if (!value || value === '/') return '/'
  if (/^https?:\/\//i.test(value)) return value.endsWith('/') ? value : `${value}/`
  const stripped = value.replace(/^\/+|\/+$/g, '')
  return stripped ? `/${stripped}/` : '/'
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = normalizeBase(env.VITE_BASE_URL || env.VITE_APP_BASE_URL || env.VITE_BASE_PATH)

  const proxy = {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
    '/uploads': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  }

  if (base.startsWith('/') && base !== '/') {
    const prefix = base.slice(0, -1)
    proxy[`${prefix}/api`] = {
      target: 'http://localhost:5000',
      changeOrigin: true,
      rewrite: (path) => path.replace(prefix, ''),
    }
    proxy[`${prefix}/uploads`] = {
      target: 'http://localhost:5000',
      changeOrigin: true,
      rewrite: (path) => path.replace(prefix, ''),
    }
  }

  return {
    base,
    plugins: [react(), tailwindcss()],
    server: { proxy },
  }
})
