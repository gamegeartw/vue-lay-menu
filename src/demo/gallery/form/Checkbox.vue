<script setup lang="ts">
import { LayCheckbox, LayCheckboxGroup } from '@layui/layui-vue'
import { ref } from 'vue'

const agree = ref(true)
const likes = ref([1, 2])
</script>

<template>
  <LayCheckbox v-model="agree" name="agree" value="1" skin="primary" label="我同意" />
  <LayCheckboxGroup v-model="likes">
    <LayCheckbox name="like" skin="primary" :value="1" label="寫作" />
    <LayCheckbox name="like" skin="primary" :value="2" label="畫畫" />
    <LayCheckbox name="like" skin="primary" :value="3" label="運動" />
  </LayCheckboxGroup>
</template>
