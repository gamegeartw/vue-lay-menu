<script setup lang="ts">
import { LayCascader, LayCascaderPanel } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref('')
const panel = ref('')
const options = [
  { value: 'tw', label: '台灣', children: [{ value: 'tpe', label: '台北' }, { value: 'khh', label: '高雄' }] },
  { value: 'jp', label: '日本', children: [{ value: 'tyo', label: '東京' }] },
]
</script>

<template>
  <LayCascader v-model="value" :options="options" placeholder="請選擇" allow-clear />
  <LayCascaderPanel v-model="panel" :options="options" />
</template>
