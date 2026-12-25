<script setup lang="ts">
import { LayButton, LaySpace, layer } from '@layui/layui-vue'
import { LayLayer } from '@layui/layer-vue'
import { ref } from 'vue'

const visible = ref(false)
const confirm = () =>
  layer.confirm('確定要刪除嗎?', {
    title: '提示',
    btn: [
      { text: '確定', callback: (id: string) => { layer.close(id); layer.msg('已刪除') } },
      { text: '取消', callback: (id: string) => layer.close(id) },
    ],
  })
</script>

<template>
  <LaySpace wrap>
    <LayButton @click="layer.msg('一般訊息')">訊息</LayButton>
    <LayButton @click="layer.msg('儲存成功', { icon: 1 })">成功</LayButton>
    <LayButton @click="layer.load(0, { time: 1000 })">載入中</LayButton>
    <LayButton @click="confirm">確認框</LayButton>
    <LayButton @click="layer.notify({ title: '通知', content: '有一則新訊息' })">通知</LayButton>
    <LayButton type="primary" @click="visible = true">彈窗</LayButton>
  </LaySpace>
  <LayLayer v-model="visible" title="彈窗" :area="['320px', '180px']"><p style="padding: 20px">彈窗內容</p></LayLayer>
</template>
