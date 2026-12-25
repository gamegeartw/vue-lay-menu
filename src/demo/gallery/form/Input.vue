<script setup lang="ts">
import { LayInput, LaySpace } from '@layui/layui-vue'
import { ref } from 'vue'

const text = ref('')
const password = ref('')
</script>

<template>
  <LaySpace direction="vertical" fill>
    <LayInput v-model="text" placeholder="請輸入" allow-clear />
    <LayInput v-model="password" type="password" password placeholder="密碼" />
    <LayInput v-model="text" disabled />
    <LayInput v-model="text" prefix-icon="layui-icon-search" />
  </LaySpace>
</template>
