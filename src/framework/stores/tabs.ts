import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { readJson, writeJson } from './storage'

export interface TabInfo {
  /** 分頁的身分證,就是路由的完整路徑 */
  key: string
  title: string
}

interface Tab extends TabInfo {
  /** 給 KeepAlive 認的名字,換名字就等於丟掉舊畫面 */
  cacheName: string
}

let serial = 0
const nextCacheName = () => `MiniTab${++serial}`

export const useTabStore = defineStore('vue-lay-menu/tabs', () => {
  const tabs = ref<Tab[]>([])
  const activeKey = ref('')
  const homeKey = ref('')
  const cacheNames = computed(() => tabs.value.map(t => t.cacheName))

  /** 設定不能關的首頁;首頁換網址時,舊的首頁會變成一般分頁 */
  function setHome(home: TabInfo) {
    homeKey.value = home.key
    const old = tabs.value.find(t => t.key === home.key)
    const rest = tabs.value.filter(t => t.key !== home.key)
    tabs.value = [{ cacheName: old?.cacheName ?? nextCacheName(), ...home }, ...rest]
  }

  function open(info: TabInfo) {
    const tab = tabs.value.find(t => t.key === info.key)
    if (tab) tab.title = info.title
    else tabs.value.push({ ...info, cacheName: nextCacheName() })
    activeKey.value = info.key
  }

  /** 關掉某頁後該顯示誰:先右邊,再左邊,都沒有就回首頁 */
  function neighborOf(key: string): string {
    const at = tabs.value.findIndex(t => t.key === key)
    return (tabs.value[at + 1] ?? tabs.value[at - 1])?.key ?? homeKey.value
  }

  /** 關閉分頁,回傳接下來應該顯示哪一頁 */
  function close(key: string): string {
    const at = tabs.value.findIndex(t => t.key === key)
    if (at < 0 || key === homeKey.value) return activeKey.value
    if (key === activeKey.value) activeKey.value = neighborOf(key)
    tabs.value.splice(at, 1)
    return activeKey.value
  }

  function closeOthers(key: string): string {
    tabs.value = tabs.value.filter(t => t.key === key || t.key === homeKey.value)
    activeKey.value = tabs.value.some(t => t.key === key) ? key : homeKey.value
    return activeKey.value
  }

  /** 關掉某頁左邊或右邊的分頁,首頁留著 */
  function closeSide(key: string, side: 'left' | 'right') {
    const at = tabs.value.findIndex(t => t.key === key)
    if (at < 0) return
    tabs.value = tabs.value.filter((t, i) =>
      t.key === homeKey.value || i === at || (side === 'left' ? i > at : i < at))
  }

  function closeAll(): string {
    return closeOthers(homeKey.value)
  }

  function refresh(key: string) {
    const tab = tabs.value.find(t => t.key === key)
    if (tab) tab.cacheName = nextCacheName()
  }

  function cacheNameOf(key: string): string | undefined {
    return tabs.value.find(t => t.key === key)?.cacheName
  }

  /** 還原上次的分頁並開始自動存檔;用 sessionStorage,兩個瀏覽器視窗才不會互相干擾 */
  function useStorage(prefix: string, isValid: (key: string) => boolean) {
    const storageKey = `${prefix}:tabs`
    const saved = readJson(() => sessionStorage, storageKey)
    if (Array.isArray(saved)) {
      for (const item of saved) {
        if (!isTabInfo(item) || tabs.value.some(t => t.key === item.key) || !isValid(item.key)) continue
        tabs.value.push({ key: item.key, title: item.title, cacheName: nextCacheName() })
      }
    }
    return watch(
      () => tabs.value.map(({ key, title }) => ({ key, title })),
      list => writeJson(() => sessionStorage, storageKey, list),
    )
  }

  return {
    tabs, activeKey, homeKey, cacheNames,
    setHome, open, neighborOf, close, closeOthers, closeSide, closeAll, refresh, cacheNameOf, useStorage,
  }
})

function isTabInfo(raw: unknown): raw is TabInfo {
  const item = raw as Partial<TabInfo> | null
  return typeof item?.key === 'string' && /^\/(?![/\\])/.test(item.key) && typeof item.title === 'string'
}
