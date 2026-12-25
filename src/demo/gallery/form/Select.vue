<script setup lang="ts">
import { LaySelect, LaySelectOption, LaySelectOptionGroup, LaySpace } from '@layui/layui-vue'
import { ref } from 'vue'

const one = ref()
const many = ref<number[]>([1])
const options = [{ value: 1, label: '紅色' }, { value: 2, label: '綠色' }, { value: 3, label: '藍色' }]
</script>

<template>
  <LaySpace wrap>
    <LaySelect v-model="one" placeholder="單選" allow-clear>
      <LaySelectOptionGroup label="水果">
        <LaySelectOption :value="1" label="蘋果" />
        <LaySelectOption :value="2" label="香蕉" />
      </LaySelectOptionGroup>
      <LaySelectOption :value="3" label="其他" />
    </LaySelect>
    <LaySelect v-model="many" multiple show-search placeholder="多選,可搜尋" :options="options" />
  </LaySpace>
</template>
