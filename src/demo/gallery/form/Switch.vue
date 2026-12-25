<script setup lang="ts">
import { LaySpace, LaySwitch } from '@layui/layui-vue'
import { ref } from 'vue'

const on = ref(true)
</script>

<template>
  <LaySpace>
    <LaySwitch v-model="on" />
    <LaySwitch v-model="on" onswitch-text="開" unswitch-text="關" />
    <LaySwitch v-model="on" disabled />
  </LaySpace>
</template>
