<script setup>
import { computed } from 'vue'

// 难度标签配色
const DIFFICULTY_CLASS = {
  简单: 'easy',
  中等: 'medium',
  困难: 'hard'
}

const props = defineProps({
  question: { type: Object, required: true }
})

// 答案前几行作为摘要预览（跳过代码块行）
const preview = computed(() => {
  const text = (props.question.answer || '')
    .split('\n')
    .filter((l) => !l.trim().startsWith('```') && l.trim())
    .join(' ')
    .replace(/\*\*/g, '')
  return text.length > 80 ? text.slice(0, 80) + '…' : text
})
</script>

<template>
  <router-link :to="`/detail/${question.id}`" class="card" :title="question.title">
    <div class="card-header">
      <span class="module-tag">{{ question.module }}</span>
      <span class="difficulty" :class="DIFFICULTY_CLASS[question.difficulty] || 'medium'">
        {{ question.difficulty }}
      </span>
    </div>
    <h3 class="card-title">{{ question.title }}</h3>
    <p class="card-preview">{{ preview }}</p>
    <span class="card-cta">查看答案 →</span>
  </router-link>
</template>
