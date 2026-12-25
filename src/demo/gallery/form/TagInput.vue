<script setup lang="ts">
import { LayTagInput } from '@layui/layui-vue'
import { ref } from 'vue'

const tags = ref(['Vue', 'TypeScript'])
const text = ref('')
</script>

<template>
  <LayTagInput v-model="tags" v-model:input-value="text" allow-clear placeholder="輸入後按 Enter" />
</template>
