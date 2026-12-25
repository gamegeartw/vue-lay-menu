<script setup lang="ts">
import { LayAutocomplete } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref('')
const words = ['apple', 'apricot', 'banana', 'cherry']
const search = async (keyword: string) =>
  words.filter(w => w.includes(keyword)).map(value => ({ value }))
</script>

<template>
  <LayAutocomplete v-model="value" :fetch-suggestions="search" placeholder="輸入 a 試試" />
</template>
