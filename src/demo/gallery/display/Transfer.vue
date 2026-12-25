<script setup lang="ts">
import { LayTransfer } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref<any[]>(['1'])
const rows = [{ id: '1', title: '讀取' }, { id: '2', title: '新增' }, { id: '3', title: '刪除' }]
</script>

<template>
  <LayTransfer v-model="value" :data-source="rows" :title="['可選', '已選']" show-search />
</template>
