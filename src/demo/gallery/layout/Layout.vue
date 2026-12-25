<script setup lang="ts">
import { LayBody, LayFooter, LayHeader, LayLayout, LayLogo, LaySide } from '@layui/layui-vue'
</script>

<template>
  <LayLayout class="layout-demo">
    <LayHeader>頭部</LayHeader>
    <LayLayout>
      <LaySide width="120"><LayLogo>Logo</LayLogo></LaySide>
      <LayBody>內容</LayBody>
    </LayLayout>
    <LayFooter>頁尾</LayFooter>
  </LayLayout>
</template>
