import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Detail from '../views/Detail.vue'

// 路由配置：
//   /              首页（题目列表 + 搜索 + 模块筛选）
//   /detail/:id   题目详情页
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/detail/:id', name: 'detail', component: Detail },
  { path: '/:pathMatch(.*)*', redirect: '/' } // 兜底：未知路径回首页
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
