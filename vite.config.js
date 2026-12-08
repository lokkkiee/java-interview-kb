import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite 配置：Vue3 单页应用，纯前端项目
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    open: true,
    host: '0.0.0.0',
    // 允许反向代理域名访问（云端部署必需）
    allowedHosts: true
  },
  preview: {
    host: '0.0.0.0',
    // 允许反向代理域名访问（云端部署必需）
    allowedHosts: true
  },
  build: {
    outDir: 'dist',
    // 部署到子路径（如 GitHub Pages 项目页）时设置 base
    // 例如 GitHub Pages 项目页：base: '/java-interview-kb/'
    base: '/'
  }
})
