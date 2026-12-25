<script setup lang="ts">
import { LayButton, LayTable, LayTag, layer } from '@layui/layui-vue'
import { reactive, ref } from 'vue'

const page = reactive({ current: 1, limit: 5, total: 23, limits: [5, 10, 20], change: load })
const selected = ref<string[]>([])
const loading = ref(false)
const columns = [
  { type: 'checkbox', title: '', width: '50px' },
  { title: '編號', key: 'id', width: '90px', sort: true },
  { title: '名稱', key: 'name' },
  { title: '狀態', key: 'on', width: '90px', customSlot: 'status' },
  { title: '操作', key: 'action', width: '90px', customSlot: 'action' },
]
const all = Array.from({ length: 23 }, (_, i) => ({ id: String(i + 1), name: `裝置 ${i + 1}`, on: i % 3 > 0 }))
const rows = ref(all.slice(0, 5))

function load({ current, limit }: { current: number; limit: number }) {
  loading.value = true
  setTimeout(() => {
    rows.value = all.slice((current - 1) * limit, current * limit)
    loading.value = false
  }, 300)
}
</script>

<template>
  <LayTable
    v-model:selected-keys="selected" :columns="columns" :data-source="rows" :page="page" :loading="loading"
    :default-toolbar="true"
  >
    <template #toolbar><LayButton size="sm" type="primary">已選 {{ selected.length }} 筆</LayButton></template>
    <template #status="{ row }"><LayTag :type="row.on ? 'primary' : 'danger'">{{ row.on ? '啟用' : '停用' }}</LayTag></template>
    <template #action="{ row }"><LayButton size="xs" @click="layer.msg(row.name)">查看</LayButton></template>
  </LayTable>
</template>
