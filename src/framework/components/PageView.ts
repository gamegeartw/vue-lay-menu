import {
  defineComponent, h, KeepAlive, onActivated, ref, type Component, type PropType, type VNode,
} from 'vue'
import { RouterView, type RouteLocationNormalizedLoaded } from 'vue-router'
import { useText } from '../i18n'
import { tabKeyOf } from '../router'
import { useTabStore } from '../stores/tabs'

/** 頁面容器:每個分頁各有一個外框,切走時畫面收起來,關掉分頁才真的丟掉 */
export default defineComponent({
  name: 'PageView',
  props: {
    /** 關掉標籤頁功能時,離開的頁面就不保留 */
    keep: { type: Boolean, default: true },
  },
  setup(props) {
    const tabs = useTabStore()
    const frames = new Map<string, Component>()

    function frameOf(name: string): Component {
      for (const old of frames.keys()) {
        if (old !== name && !tabs.cacheNames.includes(old)) frames.delete(old)
      }
      let frame = frames.get(name)
      if (!frame) frames.set(name, (frame = createFrame(name)))
      return frame
    }

    return () =>
      h(RouterView, null, {
        default: ({ Component: view, route }: { Component?: VNode; route: RouteLocationNormalizedLoaded }) => {
          // 不開分頁的頁面(例如 404)沒有快取名稱,離開就丟掉
          const name = tabs.cacheNameOf(tabKeyOf(route)) ?? `MiniPlain:${route.path}`
          return h(KeepAlive, { include: props.keep ? tabs.cacheNames : [] }, () =>
            view ? [h(frameOf(name), { key: name, view })] : [])
        },
      })
  },
})

function createFrame(name: string): Component {
  return defineComponent({
    name,
    props: { view: { type: Object as PropType<VNode>, required: true } },
    setup(props) {
      const box = ref<HTMLElement>()
      const top = ref(0)
      const text = useText()
      // 畫面收起來時瀏覽器會忘記捲到哪,自己記
      onActivated(() => {
        if (box.value) box.value.scrollTop = top.value
      })
      return () =>
        h('div', { ref: box, class: 'mini-page', onScrollPassive: () => (top.value = box.value?.scrollTop ?? 0) }, [
          props.view,
          top.value >= 500
            ? h('button', {
                type: 'button', class: 'mini-to-top', title: text.value.backToTop, 'aria-label': text.value.backToTop,
                onClick: () => box.value?.scrollTo({ top: 0, behavior: 'smooth' }),
              }, [h('i', { class: 'layui-icon layui-icon-up' })])
            : null,
        ])
    },
  })
}
