<script setup lang="ts">
import { LayTree } from '@layui/layui-vue'
import { ref } from 'vue'

const selected = ref(2)
const checked = ref([4])
const data = [{
  id: 1,
  title: '總公司',
  children: [{ id: 2, title: '資訊課' }, { id: 3, title: '業務課', children: [{ id: 4, title: '國內組' }] }],
}]
</script>

<template>
  <LayTree v-model:selected-key="selected" v-model:checked-keys="checked" :data="data" show-checkbox default-expand-all />
</template>
