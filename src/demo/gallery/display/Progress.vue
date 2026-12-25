<script setup lang="ts">
import { LayProgress, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace direction="vertical" fill>
    <LayProgress :percent="70" show-text />
    <LayProgress :percent="40" theme="orange" size="big" show-text />
    <LayProgress :percent="80" circle />
  </LaySpace>
</template>
