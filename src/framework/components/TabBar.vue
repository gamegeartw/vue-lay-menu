<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useText } from '../i18n'
import type { Messages } from '../i18n/messages'
import type { TabInfo } from '../stores/tabs'
import MiniPopover from './MiniPopover.vue'

export type TabAction = 'refresh' | 'close' | 'closeOthers' | 'closeLeft' | 'closeRight' | 'closeAll'

const props = defineProps<{
  tabs: TabInfo[]
  activeKey: string
  homeKey: string
  /** 分頁圖示;不給就不顯示 */
  iconOf?: (key: string) => string
}>()
const emit = defineEmits<{ select: [key: string]; close: [key: string]; action: [name: TabAction] }>()

const text = useText()
const actions: { name: TabAction; label: keyof Messages; icon: string }[] = [
  { name: 'refresh', label: 'tabRefresh', icon: 'refresh' },
  { name: 'close', label: 'tabClose', icon: 'close' },
  { name: 'closeOthers', label: 'tabCloseOthers', icon: 'more' },
  { name: 'closeLeft', label: 'tabCloseLeft', icon: 'left' },
  { name: 'closeRight', label: 'tabCloseRight', icon: 'right' },
  { name: 'closeAll', label: 'tabCloseAll', icon: 'delete' },
]

const list = ref<HTMLElement>()
watch(() => props.activeKey, async () => {
  await nextTick()
  list.value?.querySelector('.is-active')?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
}, { immediate: true })

function scroll(direction: 1 | -1) {
  list.value?.scrollBy({ left: direction * 240, behavior: 'smooth' })
}

function run(name: TabAction, close: () => void) {
  close()
  emit('action', name)
}
</script>

<template>
  <div class="mini-tabs">
    <button type="button" class="mini-icon-button" :aria-label="text.tabPrev" :title="text.tabPrev" @click="scroll(-1)">
      <i class="layui-icon layui-icon-prev" />
    </button>
    <div ref="list" class="mini-tabs-list">
      <div v-for="tab in tabs" :key="tab.key" class="mini-tab" :class="{ 'is-active': tab.key === activeKey }">
        <button
          type="button" class="mini-tab-title" :aria-current="tab.key === activeKey ? 'page' : undefined"
          @click="emit('select', tab.key)"
        ><i v-if="iconOf?.(tab.key)" :class="iconOf(tab.key)" />{{ tab.title }}</button>
        <button
          v-if="homeKey && tab.key !== homeKey" type="button" class="mini-tab-close"
          :aria-label="`${text.closeTab} ${tab.title}`" @click="emit('close', tab.key)"
        ><i class="layui-icon layui-icon-close" /></button>
      </div>
    </div>
    <button type="button" class="mini-icon-button" :aria-label="text.tabNext" :title="text.tabNext" @click="scroll(1)">
      <i class="layui-icon layui-icon-next" />
    </button>
    <MiniPopover v-slot="{ close }" :label="text.tabActions" icon="layui-icon layui-icon-down">
      <button v-for="item in actions" :key="item.name" type="button" class="mini-popover-item" @click="run(item.name, close)">
        <i class="layui-icon" :class="`layui-icon-${item.icon}`" />{{ text[item.label] }}
      </button>
    </MiniPopover>
  </div>
</template>
