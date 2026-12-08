/**
 * 面试题数据接口层
 *
 * 【扩展说明 —— 后续替换为真实后端接口的位置】
 * 当前实现直接读取本地 mock 数据，仅用于演示。
 * 接入真实后端时，只需修改本文件，保持返回结构一致：
 *
 *   1. 安装请求库（可选）：npm install axios
 *   2. 将 fetchQuestions / fetchQuestionById 改为：
 *
 *      export async function fetchQuestions() {
 *        const res = await axios.get('/api/questions')
 *        return { list: res.data.list, total: res.data.total }
 *      }
 *
 *      export async function fetchQuestionById(id) {
 *        const res = await axios.get(`/api/questions/${id}`)
 *        return res.data
 *      }
 *
 *   3. vite.config.js 中配置代理：
 *      server: { proxy: { '/api': 'http://localhost:8080' } }
 *
 *   4. store 与页面组件无需任何改动（数据契约不变）。
 *
 * 返回契约：
 *   fetchQuestions()      -> { list: Question[], total: number }
 *   fetchQuestionById(id) -> Question | null
 */

import { mockQuestions } from '../data/questionsData'

// 模拟网络延迟，便于观察加载态
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchQuestions() {
  await delay()
  return { list: mockQuestions, total: mockQuestions.length }
}

export async function fetchQuestionById(id) {
  await delay()
  return mockQuestions.find((q) => String(q.id) === String(id)) || null
}
