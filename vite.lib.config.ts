import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// 打包成可安裝的套件;Vue 等大型套件由使用的專案提供,避免裝兩份
export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    lib: { entry: 'src/framework/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'style' },
    rollupOptions: { external: ['vue', 'vue-router', 'pinia', /^@layui\//] },
  },
})
