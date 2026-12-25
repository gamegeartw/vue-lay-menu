<script setup lang="ts">
import { LaySkeleton, LaySkeletonItem, LaySwitch } from '@layui/layui-vue'
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <LaySwitch v-model="loading" />
  <LaySkeleton :rows="3" :loading="loading" animated>
    <p>資料載入完成後顯示的內容</p>
  </LaySkeleton>
  <LaySkeletonItem type="p" />
</template>
