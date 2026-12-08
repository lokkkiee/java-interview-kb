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
    // 相对路径 base：根路径部署（WorkBuddy 云端）与子路径部署（GitHub Pages 项目页）都兼容
    base: './'
  }
})
