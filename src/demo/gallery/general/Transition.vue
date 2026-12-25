<script setup lang="ts">
import { LayButton, LayCard, LayTransition } from '@layui/layui-vue'
import { ref } from 'vue'

const visible = ref(true)
</script>

<template>
  <LayButton type="primary" @click="visible = !visible">展開/收合</LayButton>
  <LayTransition>
    <LayCard v-if="visible" title="標題">這塊內容會慢慢展開</LayCard>
  </LayTransition>
</template>
