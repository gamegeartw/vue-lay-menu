<script setup lang="ts">
import { LayCol, LayPanel, LayRow } from '@layui/layui-vue'
</script>

<template>
  <LayRow :space="10">
    <LayCol v-for="n in 4" :key="n" :md="6" :xs="12"><LayPanel style="padding: 15px">第 {{ n }} 格</LayPanel></LayCol>
  </LayRow>
</template>
