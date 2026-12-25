<script setup lang="ts">
import { LayContainer, LayPanel } from '@layui/layui-vue'
</script>

<template>
  <LayContainer><LayPanel style="padding: 15px">內容會置中,寬度跟著螢幕調整</LayPanel></LayContainer>
  <LayContainer fluid><LayPanel style="padding: 15px">fluid:永遠佔滿寬度</LayPanel></LayContainer>
</template>
