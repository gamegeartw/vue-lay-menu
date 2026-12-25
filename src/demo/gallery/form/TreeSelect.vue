<script setup lang="ts">
import { LayTreeSelect } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref(2)
const data = [{
  id: 1,
  title: '總公司',
  children: [{ id: 2, title: '資訊課' }, { id: 3, title: '業務課', children: [{ id: 4, title: '國內組' }] }],
}]
</script>

<template>
  <LayTreeSelect v-model="value" :data="data" placeholder="選擇部門" allow-clear />
</template>
