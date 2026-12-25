<script setup lang="ts">
import { LayTextarea } from '@layui/layui-vue'
import { ref } from 'vue'

const text = ref('')
</script>

<template>
  <LayTextarea v-model="text" placeholder="請輸入說明" show-count :maxlength="100" />
</template>
