<script setup lang="ts">
import { useMessages } from 'vue-lay-menu'

const text = useMessages({
  'zh-Hant': {
    title: '404 找不到這一頁',
    body: '這種頁面不會開分頁。',
    back: '回首頁',
  },
  'zh-Hans': {
    title: '404 找不到此页面',
    body: '这种页面不会打开标签页。',
    back: '返回首页',
  },
  'en-US': {
    title: '404 Page not found',
    body: 'This kind of page does not open a tab.',
    back: 'Back to home',
  },
})
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <p>{{ text.body }}</p>
    <RouterLink to="/">{{ text.back }}</RouterLink>
  </section>
</template>
