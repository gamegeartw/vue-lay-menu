<script setup lang="ts">
import { LayButton, LayButtonContainer, LayButtonGroup } from '@layui/layui-vue'
</script>

<template>
  <LayButtonContainer>
    <LayButton type="primary">儲存</LayButton>
    <LayButton>取消</LayButton>
  </LayButtonContainer>
  <LayButtonGroup>
    <LayButton type="primary">左</LayButton>
    <LayButton type="primary">中</LayButton>
    <LayButton type="primary">右</LayButton>
  </LayButtonGroup>
</template>
