<script setup lang="ts">
import { LayIconPicker } from '@layui/layui-vue'
import { ref } from 'vue'

const icon = ref('layui-icon-home')
</script>

<template>
  <LayIconPicker v-model="icon" page show-search />
</template>
