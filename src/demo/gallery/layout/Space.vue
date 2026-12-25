<script setup lang="ts">
import { LayButton, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace direction="vertical">
    <LaySpace size="lg"><LayButton v-for="n in 4" :key="n">按鈕 {{ n }}</LayButton></LaySpace>
  </LaySpace>
</template>
