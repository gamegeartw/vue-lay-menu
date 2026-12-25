<script setup lang="ts">
import { LayButton } from '@layui/layui-vue'
import { LayLayer } from '@layui/layer-vue'
import { ref } from 'vue'

const visible = ref(false)
</script>

<template>
  <LayButton type="primary" @click="visible = true">打開抽屜</LayButton>
  <LayLayer v-model="visible" type="drawer" title="抽屜" area="320px"><p style="padding: 20px">抽屜內容</p></LayLayer>
</template>
