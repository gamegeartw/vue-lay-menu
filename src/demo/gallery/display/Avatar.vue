<script setup lang="ts">
import { LayAvatar, LayAvatarList, LaySpace } from '@layui/layui-vue'
</script>

<template>
  <LaySpace>
    <LayAvatar>甲</LayAvatar>
    <LayAvatar icon="layui-icon-username" radius />
    <LayAvatarList><LayAvatar v-for="n in 3" :key="n" radius>{{ n }}</LayAvatar></LayAvatarList>
  </LaySpace>
</template>
