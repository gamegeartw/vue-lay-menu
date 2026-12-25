<script setup lang="ts">
import { LayMenu, LayMenuItem, LaySubMenu } from '@layui/layui-vue'
import { ref } from 'vue'

const selected = ref('users')
const opened = ref(['system'])
</script>

<template>
  <LayMenu v-model:selected-key="selected" v-model:open-keys="opened" tree style="width: 220px">
    <LayMenuItem id="home"><template #title>首頁</template></LayMenuItem>
    <LaySubMenu id="system">
      <template #title>系統管理</template>
      <LayMenuItem id="users"><template #title>使用者</template></LayMenuItem>
      <LayMenuItem id="roles"><template #title>角色</template></LayMenuItem>
    </LaySubMenu>
  </LayMenu>
</template>
