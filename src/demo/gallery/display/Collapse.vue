<script setup lang="ts">
import { LayCollapse, LayCollapseItem } from '@layui/layui-vue'
import { ref } from 'vue'

const opened = ref(['1'])
</script>

<template>
  <LayCollapse v-model="opened">
    <LayCollapseItem id="1" title="第一項">第一項的內容</LayCollapseItem>
    <LayCollapseItem id="2" title="第二項">第二項的內容</LayCollapseItem>
  </LayCollapse>
</template>
