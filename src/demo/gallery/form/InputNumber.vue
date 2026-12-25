<script setup lang="ts">
import { LayInputNumber, LaySpace } from '@layui/layui-vue'
import { ref } from 'vue'

const count = ref(1)
</script>

<template>
  <LaySpace>
    <LayInputNumber v-model="count" :min="0" :max="10" />
    <LayInputNumber v-model="count" position="right" />
  </LaySpace>
</template>
