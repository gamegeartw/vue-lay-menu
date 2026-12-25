<script setup lang="ts">
import { LayButton, LayForm, LayFormItem, LayInput, layer } from '@layui/layui-vue'
import { reactive, ref } from 'vue'

const form = ref()
const model = reactive({ account: '', email: '' })
const rules = { email: { type: 'email' as const } }
const submit = () => form.value.validate((ok: boolean) => layer.msg(ok ? '檢查通過' : '還有欄位沒填好'))
</script>

<template>
  <LayForm ref="form" :model="model" :rules="rules" required>
    <LayFormItem label="帳號" prop="account"><LayInput v-model="model.account" /></LayFormItem>
    <LayFormItem label="信箱" prop="email"><LayInput v-model="model.email" /></LayFormItem>
    <LayFormItem>
      <LayButton type="primary" @click="submit">送出</LayButton>
      <LayButton @click="form?.reset()">重設</LayButton>
    </LayFormItem>
  </LayForm>
</template>
