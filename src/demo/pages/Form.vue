<script setup lang="ts">
import { LayDatePicker, LayInput } from '@layui/layui-vue'
import { ref } from 'vue'
import { useGuide, useMessages } from 'vue-lay-menu'

const name = ref('')
const date = ref('')
const text = useMessages({
  'zh-Hant': {
    title: '表單',
    name: '名稱',
    hint: '打幾個字再切換分頁',
    date: '日期',
  },
  'zh-Hans': {
    title: '表单',
    name: '名称',
    hint: '输入几个字再切换标签页',
    date: '日期',
  },
  'en-US': {
    title: 'Form',
    name: 'Name',
    hint: 'Type something, then switch tabs',
    date: 'Date',
  },
})

let typed = ''
useGuide('form', [
  {
    target: '.form-name',
    text: { 'zh-Hant': '在這裡填名稱,像這樣。', 'zh-Hans': '在这里填名称,像这样。', 'en-US': 'Enter a name here, like this.' },
    // 先填一個例子給人看,離開時還原
    before: () => { typed = name.value; name.value = 'Demo A' },
    after: () => { name.value = typed },
  },
  { target: '.form-date', text: { 'zh-Hant': '點一下就會跳出日曆。', 'zh-Hans': '点一下就会弹出日历。', 'en-US': 'Click to open the calendar.' } },
])
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <label class="form-name">{{ text.name }}<LayInput v-model="name" :placeholder="text.hint" /></label>
    <label class="form-date">{{ text.date }}<LayDatePicker v-model="date" /></label>
  </section>
</template>
