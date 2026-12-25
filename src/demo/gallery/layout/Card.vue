<script setup lang="ts">
import { LayButton, LayCard } from '@layui/layui-vue'
</script>

<template>
  <LayCard title="標題">
    <template #extra><LayButton size="xs" type="primary">更多</LayButton></template>
    卡片內容
  </LayCard>
</template>
