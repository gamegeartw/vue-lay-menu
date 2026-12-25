<script setup lang="ts">
import { LayScroll } from '@layui/layui-vue'
</script>

<template>
  <LayScroll height="140px" thumb-color="#999999">
    <p v-for="n in 30" :key="n">第 {{ n }} 行</p>
  </LayScroll>
</template>
