<script setup lang="ts">
import { LaySpace, LayTag } from '@layui/layui-vue'
</script>

<template>
  <LaySpace>
    <LayTag>預設</LayTag>
    <LayTag type="primary">主要</LayTag>
    <LayTag type="normal">一般</LayTag>
    <LayTag type="warm">暖色</LayTag>
    <LayTag type="danger" closable>可關閉</LayTag>
  </LaySpace>
</template>
