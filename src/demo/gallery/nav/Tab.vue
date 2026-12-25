<script setup lang="ts">
import { LayTab, LayTabItem } from '@layui/layui-vue'
import { ref } from 'vue'

const current = ref('1')
</script>

<template>
  <LayTab v-model="current" type="brief">
    <LayTabItem id="1" title="第一頁"><p>第一頁的內容</p></LayTabItem>
    <LayTabItem id="2" title="第二頁"><p>第二頁的內容</p></LayTabItem>
  </LayTab>
</template>
