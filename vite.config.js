import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      // 端口固定为 5173：后端 CORS 白名单只放行了 http://localhost:5173，
      // 端口漂移到 5174/5175 会导致浏览器请求被后端判为跨域并返回 403。
      // strictPort 开启后端口被占用时直接报错，不会自动换端口。
      port: 5173,
      strictPort: true,
    },
  }
})
