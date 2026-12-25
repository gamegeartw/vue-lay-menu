<script setup lang="ts">
import { LayTimeSelect } from '@layui/layui-vue'
import { ref } from 'vue'

const time = ref('08:00:00')
</script>

<template>
  <LayTimeSelect v-model="time" start="08:00:00" end="18:00:00" interval="30:00" input-format="H:i" format="H:i:s" allow-clear />
</template>
