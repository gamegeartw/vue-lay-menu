<script setup lang="ts">
import { LayRate } from '@layui/layui-vue'
import { ref } from 'vue'

const score = ref(3.5)
</script>

<template>
  <LayRate v-model="score" half text />
</template>
