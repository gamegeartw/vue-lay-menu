import { LayMenu, LayMenuItem, LaySubMenu } from '@layui/layui-vue'
import { computed, defineComponent, h, nextTick, ref, watch, withCtx, type PropType, type VNode } from 'vue'
import { ancestorIds, findById } from '../menu/tree'
import type { MenuNode } from '../menu/types'

/** 做成和樣板編譯後一樣的插槽;lay-menu 會在 render 以外呼叫插槽,沒包的話 Vue 會一直警告 */
const slot = (render: () => VNode[]) => withCtx(render) as () => VNode[]

/**
 * 包住官方 lay-menu 的選單,以後要換掉底層元件只改這裡。
 * 用 render 函式而不用樣板:lay-menu 只認得直接放在第一層的子選單。
 */
export default defineComponent({
  name: 'MiniMenu',
  props: {
    nodes: { type: Array as PropType<MenuNode[]>, required: true },
    selectedKey: { type: String, default: '' },
    collapsed: { type: Boolean, default: false },
    /** 橫放在上方,子選單改用彈出的 */
    horizontal: { type: Boolean, default: false },
    dark: { type: Boolean, default: true },
    /** 展開一組時,關閉其他組 */
    accordion: { type: Boolean, default: true },
  },
  emits: { select: (_node: MenuNode) => true },
  setup(props, { emit }) {
    const openKeys = ref<string[]>([])
    const parents = computed(() => ancestorIds(props.nodes, props.selectedKey))

    watch([parents, () => props.nodes, () => props.accordion], () => {
      openKeys.value = props.accordion ? parents.value : [...new Set([...openKeys.value, ...parents.value])]
    }, { immediate: true })

    // 收合切換時 lay-menu 會自己送出舊的展開清單,那不是使用者點的,要忽略
    let switching = false
    watch(() => props.collapsed, async () => {
      switching = true
      await nextTick()
      switching = false
    })

    function onOpenKeys(keys: string[]) {
      if (switching || props.collapsed) return
      const added = keys.find(k => !openKeys.value.includes(k))
      openKeys.value = added && props.accordion ? [...ancestorIds(props.nodes, added), added] : keys
    }

    function onSelect(id: string) {
      const node = findById(props.nodes, id)
      if (node) emit('select', node)
    }

    function renderNode(node: MenuNode, top: boolean): VNode {
      const icon = node.icon || (top && !props.horizontal ? 'layui-icon layui-icon-circle-dot' : '')
      // 目前頁面藏在這一組裡面,收合或橫放時靠它提示位置。
      // 記號放在文字與圖示上,因為彈出式子選單不接受外面給的 class
      const mark = { 'mini-current': top && parents.value[0] === node.id }
      const slots = {
        title: slot(() => [h('span', { class: mark }, node.title)]),
        ...(icon ? { icon: slot(() => [h('i', { class: [icon, mark] })]) } : {}),
      }
      const common = { key: node.id, id: node.id }
      if (!node.children.length) return h(LayMenuItem, common, slots)
      return h(
        LaySubMenu,
        // 第一層的彈出選單要搬到 body,才不會被切掉
        { ...common, teleportProps: { to: 'body', disabled: !top } },
        { ...slots, default: slot(() => node.children.map(child => renderNode(child, false))) },
      )
    }

    return () =>
      h(
        LayMenu,
        {
          tree: !props.horizontal,
          theme: props.dark ? 'dark' : 'light',
          collapse: props.collapsed,
          indent: !props.collapsed && !props.horizontal, // 彈出選單不需要逐層縮排
          selectedKey: props.selectedKey,
          openKeys: openKeys.value,
          'onUpdate:selectedKey': onSelect,
          'onUpdate:openKeys': onOpenKeys,
        },
        slot(() => props.nodes.map(node => renderNode(node, true))),
      )
  },
})
