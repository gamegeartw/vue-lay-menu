<script setup lang="ts">
import { LayButton, LayPopconfirm, layer } from '@layui/layui-vue'
</script>

<template>
  <LayPopconfirm content="確定要刪除嗎?" @confirm="layer.msg('已刪除')"><LayButton type="danger">刪除</LayButton></LayPopconfirm>
</template>
