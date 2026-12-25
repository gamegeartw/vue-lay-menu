<script setup lang="ts">
import { LayUpload } from '@layui/layui-vue'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <!-- auto 設為 false 就只選檔、不上傳;正式使用請給 url -->
  <LayUpload v-model="files" :auto="false" multiple>
    <template #preview><p>已選 {{ files.length }} 個檔案</p></template>
  </LayUpload>
</template>
