<script setup lang="ts">
import { LayAffix, LayButton } from '@layui/layui-vue'
import { ref } from 'vue'

const box = ref<HTMLElement>()
</script>

<template>
  <!-- target 是會捲動的那個框 -->
  <div class="affix-frame">
    <div ref="box" class="affix-scroll">
      <p v-for="n in 3" :key="n">往下捲</p>
      <LayAffix v-if="box" :target="box"><LayButton type="primary">我會黏在上面</LayButton></LayAffix>
      <p v-for="n in 20" :key="n">內容 {{ n }}</p>
    </div>
  </div>
</template>
