<script setup lang="ts">
import { LaySegmented } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref('日')
const options = [{ label: '日' }, { label: '週' }, { label: '月' }]
</script>

<template>
  <LaySegmented v-model="value" :options="options" />
</template>
