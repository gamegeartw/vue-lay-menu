<script setup lang="ts">
import { LayDescriptions, LayDescriptionsItem } from '@layui/layui-vue'
</script>

<template>
  <LayDescriptions title="使用者資訊" border :column="2">
    <LayDescriptionsItem label="名稱">示範甲</LayDescriptionsItem>
    <LayDescriptionsItem label="部門">資訊課</LayDescriptionsItem>
    <LayDescriptionsItem label="狀態">啟用</LayDescriptionsItem>
  </LayDescriptions>
</template>
