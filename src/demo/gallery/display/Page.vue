<script setup lang="ts">
import { LayPage } from '@layui/layui-vue'
import { ref } from 'vue'

const current = ref(1)
</script>

<template>
  <LayPage v-model="current" :limit="10" :total="200" :layout="['count', 'prev', 'page', 'next', 'limits', 'skip']" />
</template>
