import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite 配置：Vue3 单页应用，纯前端项目
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    // 部署到子路径（如 GitHub Pages 项目页）时设置 base
    // 例如 GitHub Pages 项目页：base: '/java-interview-kb/'
    base: '/'
  }
})
