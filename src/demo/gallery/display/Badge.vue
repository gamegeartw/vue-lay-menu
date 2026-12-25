<script setup lang="ts">
import { LayBadge, LayButton, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace :size="30">
    <LayBadge :value="8" />
    <LayBadge :value="120"><LayButton>訊息</LayButton></LayBadge>
    <LayBadge type="dot"><LayButton>通知</LayButton></LayBadge>
  </LaySpace>
</template>
