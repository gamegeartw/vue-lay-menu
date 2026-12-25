import { defineStore } from 'pinia'
import { computed, nextTick, ref, shallowRef } from 'vue'
import type { LocalText } from '../i18n/locale'
import { readJson, writeJson } from './storage'

export interface GuideStep {
  /** 要指著誰:CSS 選擇器,或回傳元素的函式;不給就顯示在畫面中間 */
  target?: string | (() => Element | null | undefined)
  /** 純文字,可以用 \n 換行;可以每種語言各給一份 */
  text: LocalText
  /** 顯示這一則之前做的事,例如先展開某一區;可以是 async */
  before?: () => unknown
  /** 離開這一則之後做的事,例如復原;一定會執行 */
  after?: () => unknown
}
export interface Guide {
  code: string
  steps: GuideStep[]
}

/** 找出畫面上看得到的那一個;手機收起來的選單不算 */
function findTarget(target: NonNullable<GuideStep['target']>): Element | undefined {
  const found = typeof target === 'string' ? [...document.querySelectorAll(target)] : [target()]
  return found.find((el): el is Element => !!el && el.getClientRects().length > 0 && !el.closest('[inert]'))
}

export const useGuideStore = defineStore('vue-lay-menu/guide', () => {
  /** 目前這一頁的導覽,右上角的重看按鈕用 */
  const page = shallowRef<Guide | null>(null)
  /** 正在播的步驟 */
  const steps = shallowRef<GuideStep[]>([])
  const index = ref(-1)
  const element = shallowRef<Element | null>(null)
  const read = ref<string[]>([])
  const step = computed(() => steps.value[index.value])
  const hasPrev = computed(() => index.value > 0 && past.value.length > 0)

  /** 走過的步驟,「上一則」照這個退回去 */
  const past = ref<number[]>([])
  let code = ''
  let storageKey = ''
  let entered: GuideStep | undefined
  let busy = false
  /** 每次開始或結束就加一,讓還在等待的舊動作知道自己過期了 */
  let turn = 0

  function useStorage(prefix: string) {
    storageKey = `${prefix}:guide`
    const saved = readJson(() => localStorage, storageKey)
    read.value = Array.isArray(saved) ? saved.filter(x => typeof x === 'string') : []
  }

  async function leave() {
    const old = entered
    entered = undefined
    await old?.after?.()
  }

  async function move(nextIndex: () => number) {
    if (busy) return
    busy = true
    const id = turn
    try {
      await leave()
      while (id === turn) {
        const i = nextIndex()
        const next = steps.value[i]
        // 走完了;一則都沒顯示過就不算看過
        if (!next) return void (await stop(index.value >= 0))
        entered = next
        await next.before?.()
        await nextTick()
        if (id !== turn) return
        const found = next.target ? findTarget(next.target) : null
        if (found !== undefined) {
          index.value = i
          element.value = found
          return
        }
        await leave()
      }
    } catch (error) {
      if (id === turn) await stop(false)
      throw error
    } finally {
      if (id === turn) busy = false
    }
  }

  async function start(guide = page.value) {
    if (!guide) return
    await stop(false)
    code = guide.code
    // 先拿掉指不到的,「第幾則」才會準;有 before 的可能等一下才出現,先留著
    steps.value = guide.steps.filter(s => !s.target || s.before || findTarget(s.target))
    let i = -1
    await move(() => ++i)
  }

  function next() {
    let i = index.value
    const from = i
    return move(() => ++i).then(() => {
      if (index.value > from && from >= 0) past.value.push(from)
    })
  }

  function prev() {
    // 前面的都指不到了就結束
    return hasPrev.value ? move(() => past.value.pop() ?? -1) : Promise.resolve()
  }

  async function stop(markRead: boolean) {
    turn++
    busy = false
    const done = code
    steps.value = []
    past.value = []
    index.value = -1
    element.value = null
    code = ''
    if (markRead && done && !read.value.includes(done)) {
      read.value.push(done)
      writeJson(() => localStorage, storageKey, read.value)
    }
    await leave()
  }

  return { page, steps, index, element, read, step, hasPrev, useStorage, start, next, prev, stop }
})
