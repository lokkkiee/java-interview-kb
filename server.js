/**
 * 生产环境静态服务器（云端部署入口）
 * 直接读取 PORT 环境变量并绑定 0.0.0.0，托管 dist/ 构建产物，
 * 未命中的路由回退到 index.html（SPAhistory 模式）。
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const PORT = Number(process.env.PORT || 3000)
const ROOT = fileURLToPath(new URL('./dist/', import.meta.url))

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8'
}

const server = createServer(async (req, res) => {
  try {
    // 只取路径部分，去掉查询串
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    // 防目录穿越
    pathname = normalize(pathname).replace(/^(\.\.[/\\])+/, '')
    let file = join(ROOT, pathname)
    if (pathname.endsWith('/')) file = join(file, 'index.html')

    let body
    try {
      body = await readFile(file)
    } catch {
      // SPA 回退：未知路径交给 index.html
      file = join(ROOT, 'index.html')
      body = await readFile(file)
    }

    res.writeHead(200, {
      'Content-Type': MIME[extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    })
    res.end(body)
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('500 Internal Server Error')
  }
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`java-interview-kb serving dist/ on http://0.0.0.0:${PORT}`)
})
