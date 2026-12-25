<script setup lang="ts">
import { useMessages } from 'vue-lay-menu'

const users = [{ id: 1, name: 'Demo A' }, { id: 2, name: 'Demo B' }]
const text = useMessages({
  'zh-Hant': {
    title: '使用者',
    id: '編號',
    name: '名稱',
    action: '操作',
    detail: '看明細',
  },
  'zh-Hans': {
    title: '用户',
    id: '编号',
    name: '名称',
    action: '操作',
    detail: '查看详情',
  },
  'en-US': {
    title: 'Users',
    id: 'ID',
    name: 'Name',
    action: 'Action',
    detail: 'View detail',
  },
})
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <table>
      <thead><tr><th>{{ text.id }}</th><th>{{ text.name }}</th><th>{{ text.action }}</th></tr></thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td><td>{{ user.name }}</td>
          <td><RouterLink :to="`/users/${user.id}`">{{ text.detail }}</RouterLink></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
