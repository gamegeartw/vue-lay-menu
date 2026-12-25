<script setup lang="ts">
import { LayCountUp } from '@layui/layui-vue'
</script>

<template>
  <h2><LayCountUp :start-val="0" :end-val="3600" /></h2>
</template>
