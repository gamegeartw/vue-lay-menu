<script setup lang="ts">
import { LayRadioButton, LayRadioGroup } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <LayRadioGroup v-model="value" name="radio-button-demo">
    <LayRadioButton :value="1" label="日" />
    <LayRadioButton :value="2" label="週" />
    <LayRadioButton :value="3" label="月" />
  </LayRadioGroup>
</template>
