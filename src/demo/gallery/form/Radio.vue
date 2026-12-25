<script setup lang="ts">
import { LayRadio, LayRadioGroup } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <LayRadioGroup v-model="value" name="radio-demo">
    <LayRadio :value="1" label="寫作" />
    <LayRadio :value="2" label="畫畫" />
    <LayRadio :value="3" label="停用" disabled />
  </LayRadioGroup>
</template>
