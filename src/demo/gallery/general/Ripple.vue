<script setup lang="ts">
import { LayButton, LayRipple, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace>
    <LayRipple><LayButton>點我(往內)</LayButton></LayRipple>
    <LayRipple type="out" border-radius="2px"><LayButton>點我(往外)</LayButton></LayRipple>
  </LaySpace>
</template>
