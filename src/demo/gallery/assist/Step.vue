<script setup lang="ts">
import { LayButton, LayStep, LayStepItem } from '@layui/layui-vue'
import { ref } from 'vue'

const active = ref(1)
</script>

<template>
  <LayStep :active="active">
    <LayStepItem title="填資料" />
    <LayStepItem title="確認" />
    <LayStepItem title="完成" />
  </LayStep>
  <LayButton size="sm" @click="active = (active + 1) % 3">下一步</LayButton>
</template>
