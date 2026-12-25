<script setup lang="ts">
import { LayColorPicker } from '@layui/layui-vue'
import { ref } from 'vue'

const color = ref('#16baaa')
</script>

<template>
  <LayColorPicker v-model="color" />
</template>
