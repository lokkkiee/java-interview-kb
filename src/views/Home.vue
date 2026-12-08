<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuestionStore } from '../stores/questions'
import QuestionCard from '../components/QuestionCard.vue'

const store = useQuestionStore()
const { filteredList, loading, error, keyword, activeModule, modules, moduleCount } =
  storeToRefs(store)

onMounted(() => {
  store.loadQuestions()
})
</script>

<template>
  <div class="home">
    <!-- 模块分类筛选条 -->
    <nav class="module-tabs" aria-label="模块分类">
      <button
        class="module-tab"
        :class="{ active: activeModule === '全部' }"
        @click="store.setModule('全部')"
      >
        全部 <span class="count">{{ store.total }}</span>
      </button>
      <button
        v-for="m in modules.filter((m) => m !== '全部')"
        :key="m"
        class="module-tab"
        :class="{ active: activeModule === m }"
        @click="store.setModule(m)"
      >
        {{ m }} <span class="count">{{ moduleCount[m] || 0 }}</span>
      </button>
    </nav>

    <!-- 结果统计 -->
    <div class="result-bar">
      <span v-if="!loading">
        共 {{ filteredList.length }} 道题
        <template v-if="activeModule !== '全部'">· {{ activeModule }}</template>
        <template v-if="keyword">· 关键词「{{ keyword }}」</template>
      </span>
    </div>

    <!-- 加载态 -->
    <div v-if="loading" class="state-box">
      <div class="spinner"></div>
      <p>正在加载面试题…</p>
    </div>

    <!-- 错误态 -->
    <div v-else-if="error" class="state-box error">
      <p>{{ error }}</p>
      <button class="btn" @click="store.loadQuestions()">重新加载</button>
    </div>

    <!-- 空态 -->
    <div v-else-if="filteredList.length === 0" class="state-box">
      <p v-if="keyword">没有找到与「{{ keyword }}」相关的题目，换个关键词试试</p>
      <p v-else>该模块下暂无题目</p>
    </div>

    <!-- 题目卡片列表 -->
    <div v-else class="card-list">
      <QuestionCard
        v-for="q in filteredList"
        :key="q.id"
        :question="q"
      />
    </div>
  </div>
</template>
