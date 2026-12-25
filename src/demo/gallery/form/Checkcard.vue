<script setup lang="ts">
import { LayCheckcard, LayCheckcardGroup } from '@layui/layui-vue'
import { ref } from 'vue'

const value = ref<any>([1])
</script>

<template>
  <LayCheckcardGroup v-model="value">
    <LayCheckcard :value="1" title="標準版" description="適合小團隊" />
    <LayCheckcard :value="2" title="企業版" description="適合大公司" />
  </LayCheckcardGroup>
</template>
