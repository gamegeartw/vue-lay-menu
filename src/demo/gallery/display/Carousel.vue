<script setup lang="ts">
import { LayCarousel, LayCarouselItem } from '@layui/layui-vue'
import { ref } from 'vue'

const current = ref('0')
const colors = ['#16baaa', '#1e9fff', '#ff5722']
</script>

<template>
  <LayCarousel v-model="current" height="160px">
    <LayCarouselItem v-for="(color, i) in colors" :id="String(i)" :key="color">
      <div class="slide" :style="{ background: color }">第 {{ i + 1 }} 張</div>
    </LayCarouselItem>
  </LayCarousel>
</template>
