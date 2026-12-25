<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

/** 按一下打開、點外面或按 Esc 關閉的小面板 */
defineProps<{ label: string; icon: string }>()

const open = ref(false)
const root = ref<HTMLElement>()
const button = ref<HTMLButtonElement>()

function onPointerDown(event: Event) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

function onEscape() {
  if (!open.value) return
  open.value = false
  button.value?.focus()
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<template>
  <div ref="root" class="mini-popover" @keydown.esc="onEscape">
    <button
      ref="button" type="button" class="mini-icon-button"
      :aria-label="label" :title="label" :aria-expanded="open" @click="open = !open"
    >
      <i :class="icon" />
    </button>
    <div v-if="open" class="mini-popover-panel">
      <slot :close="() => (open = false)" />
    </div>
  </div>
</template>
