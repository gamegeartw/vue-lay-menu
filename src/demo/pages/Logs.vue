<script setup lang="ts">
import { useMessages } from 'vue-lay-menu'

const text = useMessages({
  'zh-Hant': {
    title: '操作日誌',
    body: '可以往下捲,切走再回來會停在原位。',
    row: '示範紀錄',
  },
  'zh-Hans': {
    title: '操作日志',
    body: '可以向下滚动,切走再回来会停在原位。',
    row: '示例记录',
  },
  'en-US': {
    title: 'Activity log',
    body: 'Scroll down, switch tabs and come back. You stay where you were.',
    row: 'Sample record',
  },
})
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <p>{{ text.body }}</p>
    <p v-for="n in 60" :key="n">{{ text.row }} {{ n }}</p>
  </section>
</template>
