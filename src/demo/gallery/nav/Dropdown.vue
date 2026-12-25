<script setup lang="ts">
import { LayButton, LayDropdown, LayDropdownMenu, LayDropdownMenuItem, LayDropdownSubMenu } from '@layui/layui-vue'
</script>

<template>
  <LayDropdown>
    <LayButton type="primary">下拉選單</LayButton>
    <template #content>
      <LayDropdownMenu>
        <LayDropdownMenuItem>選項一</LayDropdownMenuItem>
        <LayDropdownMenuItem>選項二</LayDropdownMenuItem>
        <LayDropdownSubMenu>
          更多
          <template #content><LayDropdownMenuItem>子選項</LayDropdownMenuItem></template>
        </LayDropdownSubMenu>
      </LayDropdownMenu>
    </template>
  </LayDropdown>
</template>
