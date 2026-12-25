<script setup lang="ts">
import { LayButton, LayException } from '@layui/layui-vue'
</script>

<template>
  <LayException status="404" title="404" describe="找不到這一頁">
    <template #extra><LayButton type="primary">回首頁</LayButton></template>
  </LayException>
</template>
