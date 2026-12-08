<script setup>
import { storeToRefs } from 'pinia'
import { useQuestionStore } from '../stores/questions'

const store = useQuestionStore()
const { modules, activeModule } = storeToRefs(store)
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner">
      <!-- Logo -->
      <router-link to="/" class="logo" aria-label="返回首页">
        <span class="logo-mark">J</span>
        <span class="logo-text">Java 面试题知识库</span>
      </router-link>

      <!-- 模块分类下拉筛选 -->
      <select
        v-model="activeModule"
        class="module-select"
        aria-label="按模块筛选"
      >
        <option v-for="m in modules" :key="m" :value="m">{{ m }}</option>
      </select>

      <!-- 模糊搜索框 -->
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm10 17l-5.5-5.5"
          />
        </svg>
        <input
          :value="store.keyword"
          type="text"
          placeholder="搜索题目或答案…"
          aria-label="搜索题目"
          @input="store.setKeyword($event.target.value)"
        />
        <button
          v-if="store.keyword"
          class="search-clear"
          aria-label="清空搜索"
          @click="store.setKeyword('')"
        >
          ×
        </button>
      </div>
    </div>
  </header>
</template>
