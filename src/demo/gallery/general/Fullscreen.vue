<script setup lang="ts">
import { LayButton, LayFullscreen } from '@layui/layui-vue'
</script>

<template>
  <LayFullscreen v-slot="{ toggle, isFullscreen }">
    <LayButton type="primary" @click="toggle()">{{ isFullscreen ? '離開全螢幕' : '進入全螢幕' }}</LayButton>
  </LayFullscreen>
</template>
