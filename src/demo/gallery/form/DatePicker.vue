<script setup lang="ts">
import { LayDatePicker, LaySpace } from '@layui/layui-vue'
import { ref } from 'vue'

const date = ref('')
const time = ref('')
const datetime = ref('')
const month = ref('')
const range = ref<string[]>([])
</script>

<template>
  <LaySpace wrap>
    <LayDatePicker v-model="date" placeholder="日期" allow-clear />
    <LayDatePicker v-model="time" type="time" placeholder="時間" allow-clear />
    <LayDatePicker v-model="datetime" type="datetime" placeholder="日期時間" allow-clear />
    <LayDatePicker v-model="month" type="yearmonth" placeholder="年月" allow-clear />
    <LayDatePicker v-model="range" range :placeholder="['開始', '結束']" allow-clear />
  </LaySpace>
</template>
