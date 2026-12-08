import { defineStore } from 'pinia'
import { fetchQuestions, fetchQuestionById } from '../api/questions'

/**
 * 题目数据 store（Pinia）
 * 管理：题目列表加载、模糊搜索关键词、模块筛选、详情数据
 */
export const useQuestionStore = defineStore('questions', {
  state: () => ({
    // 题目列表
    list: [],
    total: 0,
    loading: false,
    error: null,

    // 筛选状态（搜索 + 模块分类）
    keyword: '',
    activeModule: '全部',

    // 详情页数据
    detail: null,
    detailLoading: false
  }),

  getters: {
    // 模块列表（含"全部"）
    modules: (state) => ['全部', ...new Set(state.list.map((q) => q.module))],

    // 按模块 + 模糊搜索过滤后的列表
    // 模糊搜索同时匹配题目标题、答案内容与所属模块名
    filteredList(state) {
      const kw = state.keyword.trim().toLowerCase()
      return state.list.filter((q) => {
        const matchModule = state.activeModule === '全部' || q.module === state.activeModule
        const matchKeyword =
          !kw ||
          q.title.toLowerCase().includes(kw) ||
          String(q.answer || '').toLowerCase().includes(kw) ||
          q.module.toLowerCase().includes(kw)
        return matchModule && matchKeyword
      })
    },

    // 模块计数（供分类筛选展示）
    moduleCount: (state) => {
      const map = {}
      state.list.forEach((q) => {
        map[q.module] = (map[q.module] || 0) + 1
      })
      return map
    }
  },

  actions: {
    // 加载题目列表（应用启动时调用一次）
    async loadQuestions() {
      this.loading = true
      this.error = null
      try {
        const { list, total } = await fetchQuestions()
        this.list = list
        this.total = total
      } catch (e) {
        this.error = '题目加载失败，请刷新重试'
      } finally {
        this.loading = false
      }
    },

    // 加载详情（按 id）
    async loadDetail(id) {
      this.detailLoading = true
      this.detail = null
      try {
        this.detail = await fetchQuestionById(id)
      } catch (e) {
        this.detail = null
      } finally {
        this.detailLoading = false
      }
    },

    // 设置搜索关键词
    setKeyword(kw) {
      this.keyword = kw
    },

    // 切换模块筛选
    setModule(module) {
      this.activeModule = module
    }
  }
})
