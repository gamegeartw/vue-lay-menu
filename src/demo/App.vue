<script setup lang="ts">
import { MiniLayout, useMessages } from 'vue-lay-menu'
import { menu } from './menu'
import { defaults } from './settings'

const text = useMessages({
  'zh-Hant': { user: '示範帳號', footer: 'vue-lay-menu 示範站' },
  'zh-Hans': { user: '示例账号', footer: 'vue-lay-menu 示例站' },
  'en-US': { user: 'Demo user', footer: 'vue-lay-menu demo' },
})
</script>

<template>
  <MiniLayout :menu="menu" storage-key="demo" :defaults="defaults">
    <template #header-right><span class="demo-user">{{ text.user }}</span></template>
    <template #footer>{{ text.footer }}</template>
  </MiniLayout>
</template>
