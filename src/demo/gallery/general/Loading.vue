<script setup lang="ts">
import { LayLoading } from '@layui/layui-vue'
</script>

<template>
  <div class="loading-demo">
    <LayLoading />
    <LayLoading :type="1" />
    <LayLoading :type="2" />
  </div>
</template>
