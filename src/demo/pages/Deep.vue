<script setup lang="ts">
import { useMessages } from 'vue-lay-menu'

const text = useMessages({
  'zh-Hant': {
    title: '第三層頁面',
    body: '選單可以一層包一層,想放幾層都行。',
  },
  'zh-Hans': {
    title: '第三层页面',
    body: '菜单可以层层嵌套,层数不限。',
  },
  'en-US': {
    title: 'Third level page',
    body: 'Menus can be nested as deep as you like.',
  },
})
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <p>{{ text.body }}</p>
  </section>
</template>
