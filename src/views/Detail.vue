<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import hljs from 'highlight.js/lib/core'
import java from 'highlight.js/lib/languages/java'
import { useQuestionStore } from '../stores/questions'
import { renderMarkdown } from '../utils/markdown'

hljs.registerLanguage('java', java)

const route = useRoute()
const router = useRouter()
const store = useQuestionStore()

const answerHtml = ref('')

// 答案渲染为 HTML，并对代码块做 Java 高亮
const renderedAnswer = computed(() => {
  answerHtml.value = renderMarkdown(store.detail?.answer || '')
  return answerHtml.value
})

// v-html 更新后对 pre code 元素执行高亮
async function highlightCode() {
  await nextTick()
  document.querySelectorAll('.answer-body pre code').forEach((el) => {
    if (!el.dataset.highlighted) {
      hljs.highlightElement(el)
      el.dataset.highlighted = 'true'
    }
  })
}

const DIFFICULTY_CLASS = { 简单: 'easy', 中等: 'medium', 困难: 'hard' }

onMounted(() => {
  store.loadDetail(route.params.id)
})

// id 变化时重新加载（同一组件内跳转）
watch(
  () => route.params.id,
  (id) => {
    store.loadDetail(id)
  }
)

watch(renderedAnswer, () => {
  highlightCode()
})
</script>

<template>
  <div class="detail">
    <!-- 返回列表 -->
    <button class="back-btn" @click="router.push('/')">← 返回列表</button>

    <!-- 加载态 -->
    <div v-if="store.detailLoading" class="state-box">
      <div class="spinner"></div>
      <p>正在加载题目…</p>
    </div>

    <!-- 未找到 -->
    <div v-else-if="!store.detail" class="state-box error">
      <p>题目不存在或已被移除</p>
      <button class="btn" @click="router.push('/')">返回列表</button>
    </div>

    <!-- 题目详情 -->
    <article v-else class="question">
      <div class="question-meta">
        <span class="module-tag">{{ store.detail.module }}</span>
        <span
          class="difficulty"
          :class="DIFFICULTY_CLASS[store.detail.difficulty] || 'medium'"
        >
          {{ store.detail.difficulty }}
        </span>
      </div>
      <h1 class="question-title">{{ store.detail.title }}</h1>

      <div class="answer-body" v-html="renderedAnswer"></div>
    </article>
  </div>
</template>
