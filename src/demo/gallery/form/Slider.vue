<script setup lang="ts">
import { LaySlider } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref(40)
</script>

<template>
  <LaySlider v-model="value" />
</template>
