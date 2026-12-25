<script setup lang="ts">
import { LayButton, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace wrap>
    <LayButton>預設</LayButton>
    <LayButton type="primary">主要</LayButton>
    <LayButton type="normal">一般</LayButton>
    <LayButton type="warm">暖色</LayButton>
    <LayButton type="danger">危險</LayButton>
    <LayButton disabled>停用</LayButton>
    <LayButton type="primary" :loading="true">載入中</LayButton>
    <LayButton type="primary" size="xs">迷你</LayButton>
    <LayButton type="primary" radius>圓角</LayButton>
  </LaySpace>
</template>
