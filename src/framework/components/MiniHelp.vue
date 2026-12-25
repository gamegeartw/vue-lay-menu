<script setup lang="ts">
import { nextTick, ref, useId } from 'vue'
import { useText } from '../i18n'

/** 「?」:滑過、點一下或用鍵盤移到上面,就在這一列下方顯示說明 */
defineProps<{ tip: string }>()
const id = useId()
const text = useText()
const tipBox = ref<HTMLElement>()

/** 靠近面板底部時,把說明捲進來才不會被切掉 */
async function reveal() {
  await nextTick()
  tipBox.value?.scrollIntoView?.({ block: 'nearest' })
}
</script>

<template>
  <span class="mini-help" @mouseenter="reveal" @focusin="reveal">
    <button type="button" :aria-label="text.help" :aria-describedby="id">?</button>
    <span :id="id" ref="tipBox" role="tooltip" class="mini-help-tip">{{ tip }}</span>
  </span>
</template>
