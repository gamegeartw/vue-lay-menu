<script setup lang="ts">
import { LayPageHeader, layer } from '@layui/layui-vue'
</script>

<template>
  <LayPageHeader content="明細頁" @back="layer.msg('按了返回')" />
</template>
