<script setup lang="ts">
import { LayBacktop } from '@layui/layui-vue'
</script>

<template>
  <!-- target 是會捲動的那個框;要放在後台頁面時,框架已經內建回到頂部 -->
  <div class="backtop-box">
    <div id="backtop-demo" class="backtop-scroll"><p v-for="n in 20" :key="n">往下捲 {{ n }}</p></div>
    <LayBacktop target="#backtop-demo" :show-height="60" position="absolute" :right="20" :bottom="10" size="small" />
  </div>
</template>
