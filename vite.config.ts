import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

const 框架入口 = fileURLToPath(new URL('./src/framework/index.ts', import.meta.url))

// 示範站與測試共用的設定;打包套件請看 vite.lib.config.ts
export default defineConfig({
  plugins: [vue()],
  // 示範站用套件名稱引用框架,和真正安裝後的寫法一樣
  resolve: { alias: { 'vue-lay-menu': 框架入口 } },
  // 用相對路徑,放在 IIS 的子資料夾也找得到檔案
  base: './',
  build: { outDir: 'dist-demo' },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    setupFiles: ['tests/setup.ts'],
    server: { deps: { inline: [/@layui/] } },
  },
})
