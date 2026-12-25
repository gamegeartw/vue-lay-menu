import { onActivated, onBeforeUnmount, onDeactivated, onMounted, ref, watch } from 'vue'
import { useGuideStore, type GuideStep } from './stores/guide'

export interface GuideOptions {
  /** 第一次打開頁面時自動播放;預設要 */
  auto?: boolean
  /** 頁面準備好了沒,例如資料載入完;還沒好就先等 */
  ready?: () => boolean
}

/**
 * 頁面的操作導覽:第一次打開自動播放,看過就不再出現,右上角可以重看。
 * 概念參考黑暗執行緒的「新手提示」:https://blog.darkthread.net/blog/novice-guide-v11/
 * @param code 導覽的代號,每頁不同;內容大改想讓大家再看一次,就換個代號
 */
export function useGuide(code: string, steps: GuideStep[], { auto = true, ready = () => true }: GuideOptions = {}) {
  const store = useGuideStore()
  const guide = { code, steps }
  const visible = ref(false)

  function show() {
    visible.value = true
    store.page = guide
  }
  function hide() {
    visible.value = false
    if (store.page !== guide) return
    store.page = null
    store.stop(false)
  }
  // 有開分頁時頁面會保留,切來切去走 activated;沒開分頁只有 mounted
  onMounted(show)
  onActivated(show)
  onDeactivated(hide)
  onBeforeUnmount(hide)

  watch([visible, ready], ([isVisible, isReady], _old, onCleanup) => {
    if (!auto || !isVisible || !isReady || store.read.includes(code)) return
    // 等換頁動畫跑完,位置才準
    const timer = setTimeout(() => store.page === guide && store.start(guide), 500)
    onCleanup(() => clearTimeout(timer))
  })

  return { start: () => store.start(guide) }
}
