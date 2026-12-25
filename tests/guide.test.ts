import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { MiniLayout, useAppStore, useGuide, type GuideStep } from 'vue-lay-menu'

const log: string[] = []
const loaded = ref(true)
let w: VueWrapper

function page(code: string, steps: GuideStep[], body = '<input class="a"><p class="b" /><p class="hide" />') {
  return defineComponent({
    setup() { useGuide(code, steps, { ready: () => loaded.value }); return () => h('div', { innerHTML: body }) },
  })
}
const steps: GuideStep[] = [
  { text: { 'zh-Hant': '歡迎', 'zh-Hans': '欢迎', 'en-US': 'Welcome' } },
  { target: '.a', text: '第一行\n<b>第二行</b>', before: () => { log.push('a 前') }, after: () => { log.push('a 後') } },
  { target: '.hide', text: '看不到的' },
  { target: '.missing', text: '不存在的' },
  { target: () => document.querySelector('.b'), text: '最後' },
]
async function start(path = '/') {
  const router = createRouter({ history: createMemoryHistory(), routes: [
    { path: '/', component: page('home', steps) },
    { path: '/other', component: page('other', [{ target: '.missing', text: 'x' }]) },
    { path: '/plain', component: { render: () => h('p') } },
  ] })
  await router.push(path)
  w = mount(MiniLayout, { props: { menu: { homeInfo: { title: '首頁', href: '/' }, menuInfo: [] }, storageKey: 'g' }, global: { plugins: [createPinia(), router] }, attachTo: document.body })
  await flushPromises()
  return router
}
const wait = async () => { await vi.advanceTimersByTimeAsync(600); await flushPromises() }
const tip = () => w.find('.mini-guide-tip')
const words = () => (tip().exists() ? tip().get('p').text() : '')
const press = async (name: string) => { await w.get(`.mini-guide-tip button[data-act="${name}"]`).trigger('click'); await flushPromises() }
const read = () => JSON.parse(localStorage.getItem('g:guide') ?? '[]')

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); log.length = 0; loaded.value = true
  vi.spyOn(navigator, 'language', 'get').mockReturnValue('zh-TW')
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  // 測試環境不排版,自己決定誰看得到
  vi.spyOn(Element.prototype, 'getClientRects').mockImplementation(function (this: Element) {
    return (this.className === 'hide' ? [] : [{}]) as unknown as DOMRectList
  })
})
afterEach(() => { w.unmount(); vi.useRealTimers(); vi.restoreAllMocks() })

it('第一次打開自動播放,跳過看不到的,看完就記住', async () => {
  await start(); expect(words()).toBe('')
  await wait(); expect(words()).toBe('歡迎')
  expect(tip().text()).toContain('1 / 3')
  expect(w.find('[data-act=prev]').exists()).toBe(false)
  await press('next')
  expect(words()).toContain('<b>第二行</b>') // 當成文字,不會變成 HTML
  await press('next'); expect(words()).toBe('最後')
  expect(log).toEqual(['a 前', 'a 後'])
  expect(read()).toEqual([])
  await press('next'); expect(tip().exists()).toBe(false)
  expect(read()).toEqual(['home'])
  w.unmount(); await start(); await wait()
  expect(tip().exists()).toBe(false)
})

it('可以回上一則', async () => {
  await start(); await wait()
  await press('next'); await press('next'); await press('prev')
  expect(words()).toContain('第一行')
  expect(log).toEqual(['a 前', 'a 後', 'a 前'])
  await press('prev'); expect(words()).toBe('歡迎')
})

it('回上一則時,前面的目標都不見了就結束,不會卡住', async () => {
  await start(); await wait()
  await w.get('[data-act=close]').trigger('click'); await flushPromises()
  const el = document.querySelector('.a')!
  await w.get('[data-guide=guide]').trigger('click'); await flushPromises()
  await press('next'); await press('next')
  el.remove(); await press('prev')
  expect(words()).toBe('歡迎')
  await press('next'); expect(words()).toBe('最後')
})

it('隨時可以結束,結束也算看過,而且會收尾', async () => {
  await start(); await wait(); await press('next')
  await tip().trigger('keydown', { key: 'Escape' }); await flushPromises()
  expect(tip().exists()).toBe(false)
  expect(log).toEqual(['a 前', 'a 後'])
  expect(read()).toEqual(['home'])
})

it('點過說明文字、焦點跑掉後,鍵盤一樣有用', async () => {
  await start(); await wait()
  const key = async (name: string) => {
    ;(document.activeElement as HTMLElement).blur()
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
    await flushPromises()
  }
  await key('ArrowRight'); expect(words()).toContain('第一行')
  await key('ArrowLeft'); expect(words()).toBe('歡迎')
  await key('Escape'); expect(tip().exists()).toBe(false)
  expect(read()).toEqual(['home'])
})

it('右上角可以重看;沒有導覽的頁面沒有這顆按鈕', async () => {
  localStorage.setItem('g:guide', '["home"]')
  const router = await start(); await wait()
  expect(tip().exists()).toBe(false)
  await w.get('[data-guide=guide]').trigger('click'); await flushPromises()
  expect(words()).toBe('歡迎')
  await router.push('/plain'); await flushPromises()
  expect(w.find('[data-guide=guide]').exists()).toBe(false)
})

it('看到一半就換頁:收掉,而且不算看過,回來會再播', async () => {
  const router = await start(); await wait()
  await press('next'); await router.push('/plain'); await flushPromises()
  expect(tip().exists()).toBe(false)
  expect(log).toEqual(['a 前', 'a 後'])
  expect(read()).toEqual([])
  await router.push('/'); await flushPromises(); await wait()
  expect(words()).toBe('歡迎')
})

it('一步都指不到就不播,也不算看過', async () => {
  await start('/other'); await wait()
  expect(tip().exists()).toBe(false)
  expect(read()).toEqual([])
})

it('資料還沒好就先等', async () => {
  loaded.value = false
  await start(); await wait(); expect(tip().exists()).toBe(false)
  loaded.value = true; await nextTick(); await wait()
  expect(words()).toBe('歡迎')
})

it('文字跟著語言換', async () => {
  await start(); await wait()
  useAppStore().locale = 'en-US'; await nextTick()
  expect(words()).toBe('Welcome')
})
