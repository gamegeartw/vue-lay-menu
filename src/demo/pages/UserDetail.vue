<script setup lang="ts">
import { useMessages } from 'vue-lay-menu'

defineProps<{ id: string }>()

const text = useMessages({
  'zh-Hant': {
    title: '使用者明細',
    id: '編號',
  },
  'zh-Hans': {
    title: '用户详情',
    id: '编号',
  },
  'en-US': {
    title: 'User detail',
    id: 'ID',
  },
})
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <p>{{ text.id }}: {{ id }}</p>
  </section>
</template>
