<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useText } from '../i18n'
import { pagesOf, titlesTo } from '../menu/tree'
import type { MenuNode } from '../menu/types'

/** 搜尋選單:打字、上下鍵挑選、Enter 前往 */
const props = defineProps<{ nodes: MenuNode[] }>()
const emit = defineEmits<{ select: [node: MenuNode] }>()

const text = useText()
const listId = useId()
const keyword = ref('')
const focused = ref(false)
const at = ref(0)

const pages = computed(() =>
  pagesOf(props.nodes).map(node => ({ node, path: titlesTo(props.nodes, node.id).join(' / ') })))
const results = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  return word ? pages.value.filter(p => p.path.toLowerCase().includes(word)).slice(0, 10) : []
})
const open = computed(() => focused.value && keyword.value.trim() !== '')
watch(results, () => (at.value = 0))

function move(step: number) {
  const count = results.value.length
  if (count) at.value = (at.value + step + count) % count
}

function choose(node?: MenuNode) {
  if (!node) return
  keyword.value = ''
  emit('select', node)
}

function onEnter(event: KeyboardEvent) {
  // 中文輸入法選字也會按 Enter,那時不要跳頁
  if (!event.isComposing) choose(results.value[at.value]?.node)
}
</script>

<template>
  <div class="mini-search">
    <i class="layui-icon layui-icon-search" />
    <input
      v-model="keyword" type="text" :placeholder="text.search" :aria-label="text.search" autocomplete="off"
      role="combobox" :aria-expanded="open" :aria-controls="listId"
      :aria-activedescendant="open && results.length ? `${listId}-${at}` : undefined"
      @focus="focused = true" @blur="focused = false" @input="focused = true"
      @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)"
      @keydown.enter="onEnter" @keydown.esc="keyword = ''"
    >
    <ul v-show="open" :id="listId" role="listbox" :aria-label="text.searchResult">
      <li
        v-for="(item, i) in results" :id="`${listId}-${i}`" :key="item.node.id" role="option"
        :aria-selected="i === at" @pointerdown.prevent="choose(item.node)"
      >{{ item.path }}</li>
      <li v-if="!results.length" class="is-empty" role="presentation">{{ text.searchEmpty }}</li>
    </ul>
  </div>
</template>
