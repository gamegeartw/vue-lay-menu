import { LayEmpty } from '@layui/layui-vue'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { defineComponent, h, nextTick, ref } from 'vue'
import { createMemoryHistory, createRouter, onBeforeRouteLeave } from 'vue-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { MiniLayout, useAppStore, useTabStore } from 'vue-lay-menu'

const menu = {
  homeInfo: { title: '首頁', href: '/' },
  logoInfo: { title: 'MINI' },
  menuInfo: [
    { title: '常規', child: [
      { title: '系統', child: [{ title: '使用者', href: '/users' }] },
      { title: '工具', child: [{ title: { 'zh-Hant': '表單', 'zh-Hans': '表单', 'en-US': 'Form' }, href: '/form' }] },
      { title: '官網', href: 'https://example.com/' },
    ] },
    { title: '其他', child: [{ title: '日誌', href: '/logs' }] },
  ],
}
const 頁面 = (name: string) => defineComponent({ render: () => h('p', `內容:${name}`) })
const 表單頁 = defineComponent({
  setup() { const v = ref(''); return () => h('input', { class: 'f', value: v.value, onInput: (e: Event) => (v.value = (e.target as HTMLInputElement).value) }) },
})
let 放行 = true
const 守門頁 = defineComponent({ setup() { onBeforeRouteLeave(() => 放行); return () => h('p', '內容:守門') } })

let w: VueWrapper
async function start(path = '/', menuProp: unknown = menu, ready = true) {
  const router = createRouter({ history: createMemoryHistory(), routes: [
    { path: '/', component: 頁面('首頁') },
    { path: '/users', component: 頁面('使用者') },
    { path: '/users/:id', component: 頁面('明細'), meta: { title: { 'zh-Hant': '使用者明細', 'en-US': 'User detail' } } },
    { path: '/form', component: 表單頁 },
    { path: '/logs', component: 頁面('日誌') },
    { path: '/guard', component: 守門頁, meta: { title: '守門' } },
    { path: '/:all(.*)*', component: 頁面('404'), meta: { tab: false } },
  ] })
  const going = router.push(path)
  if (ready) await going
  w = mount(MiniLayout, { props: { menu: menuProp }, global: { plugins: [createPinia(), router] }, attachTo: document.body })
  await flushPromises()
  return router
}
const tabTitles = () => w.findAll('.mini-tab').map(t => t.text())
const selected = () => w.find('.mini-side .layui-this').exists() ? w.find('.mini-side .layui-this').text() : ''
async function clickMenu(title: string) {
  await w.findAll('.mini-side a').find(a => a.text() === title)!.trigger('click')
  await flushPromises()
}

beforeEach(() => { 放行 = true; localStorage.clear(); sessionStorage.clear() })
afterEach(() => { w.unmount(); vi.restoreAllMocks() })

it('點選單會換頁、開分頁、亮起來', async () => {
  await start()
  await clickMenu('系統')
  await clickMenu('使用者')
  expect(w.text()).toContain('內容:使用者')
  expect(tabTitles()).toEqual(['首頁', '使用者'])
  expect(selected()).toBe('使用者')
})

it('一次只展開一組', async () => {
  await start()
  await clickMenu('系統')
  await clickMenu('工具')
  expect(w.find('.mini-side').text()).toContain('表單')
  expect(w.find('.mini-side').text()).not.toContain('使用者')
})

it('直接貼網址會切到對的模組並亮起來,上一頁也會同步', async () => {
  const router = await start('/logs')
  expect(selected()).toBe('日誌')
  expect(tabTitles()).toEqual(['首頁', '日誌'])
  await router.push('/users')
  await flushPromises()
  expect(selected()).toBe('使用者')
  router.back()
  await flushPromises()
  expect(selected()).toBe('日誌')
  expect(w.find('.mini-tab.is-active').text()).toBe('日誌')
})

it('點模組只換左邊選單,不換頁', async () => {
  const router = await start()
  await w.findAll('.mini-top a').find(b => b.text() === '其他')!.trigger('click')
  expect(w.find('.mini-side').text()).toContain('日誌')
  expect(router.currentRoute.value.path).toBe('/')
})

it('平面選單預設放左邊,不顯示上方選單', async () => {
  await start('/', [{ title: '使用者', url: '/users' }])
  expect(w.find('.mini-top').exists()).toBe(false)
})

it('外部網址另開視窗,不開分頁', async () => {
  const open = vi.spyOn(window, 'open').mockReturnValue(null)
  await start()
  await clickMenu('官網')
  expect(open).toHaveBeenCalledWith('https://example.com/', '_blank', 'noopener')
  expect(tabTitles()).toEqual(['首頁'])
})

it('切換分頁會保留填到一半的內容,重新整理才清空', async () => {
  const router = await start('/form')
  await w.find('.f').setValue('寫一半')
  await router.push('/users'); await flushPromises()
  await router.push('/form'); await flushPromises()
  expect((w.find('.f').element as HTMLInputElement).value).toBe('寫一半')
  await w.find('[aria-label="重新整理目前分頁"]').trigger('click')
  await flushPromises()
  expect((w.find('.f').element as HTMLInputElement).value).toBe('')
})

it('關掉目前分頁會跳到隔壁;首頁沒有關閉鈕', async () => {
  const router = await start('/users')
  expect(w.findAll('.mini-tab')[0]!.find('.mini-tab-close').exists()).toBe(false)
  await w.find('[aria-label="關閉 使用者"]').trigger('click')
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/')
  expect(tabTitles()).toEqual(['首頁'])
})

it('頁面不讓人離開時,分頁也不會被關掉', async () => {
  const router = await start('/guard')
  放行 = false
  await w.find('[aria-label="關閉 守門"]').trigger('click')
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/guard')
  expect(tabTitles()).toEqual(['首頁', '守門'])
})

it('明細頁用 meta.title;404 不開分頁', async () => {
  const router = await start('/users/7')
  expect(tabTitles()).toEqual(['首頁', '使用者明細'])
  await router.push('/nope/x'); await flushPromises()
  expect(w.text()).toContain('內容:404')
  expect(tabTitles()).toEqual(['首頁', '使用者明細'])
  expect(w.find('.mini-tab.is-active').exists()).toBe(false)
})

it('選單比頁面晚到,也不會重建頁面', async () => {
  await start('/form', null)
  await w.find('.f').setValue('先打字')
  await w.setProps({ menu })
  await nextTick()
  expect((w.find('.f').element as HTMLInputElement).value).toBe('先打字')
  expect(tabTitles()).toEqual(['首頁', '表單'])
  expect(selected()).toBe('表單')
})

it('收合再打開,原本展開的還在', async () => {
  await start('/users')
  const app = useAppStore()
  app.collapsed = true; await flushPromises()
  app.collapsed = false; await flushPromises()
  expect(selected()).toBe('使用者')
})

it('主題色套到整頁,換頁後手機選單會收起來', async () => {
  const router = await start()
  const app = useAppStore()
  app.settings.colors.accent = '#1e9fff'; await nextTick()
  expect(document.documentElement.style.getPropertyValue('--global-primary-color')).toBe('#1e9fff')
  app.isMobile = true; app.drawerOpen = true
  await router.push('/users'); await flushPromises()
  expect(app.drawerOpen).toBe(false)
  expect(useTabStore().activeKey).toBe('/users')
})

it('頁面比外殼晚準備好,首頁分頁還是會亮', async () => {
  await start('/', menu, false)
  expect(w.find('.mini-tab.is-active').text()).toBe('首頁')
})

it('左側選單:整棵樹都在左邊,上方顯示麵包屑', async () => {
  await start('/users')
  useAppStore().settings.menuType = 'left'; await flushPromises()
  expect(w.find('.mini-top').exists()).toBe(false)
  expect(w.find('.mini-side').text()).toContain('其他')
  expect(selected()).toBe('使用者')
  expect(w.find('.mini-crumbs').text().replace(/\s/g, '')).toBe('常規/系統/使用者')
})

it('頭部選單:左邊選單整個收掉', async () => {
  await start('/users')
  useAppStore().settings.menuType = 'top'; await flushPromises()
  expect(w.find('.mini-side').exists()).toBe(false)
  expect(w.find('.mini-top').text()).toContain('常規')
  expect(w.find('.mini-top span.mini-current').text()).toBe('常規')
})

it('混合選單:點到沒有子項目的最上層就直接換頁,左邊不留空欄', async () => {
  const router = await start('/', { menuInfo: [...menu.menuInfo, { title: '單頁', href: '/guard' }] })
  await w.findAll('.mini-top a').find(a => a.text() === '單頁')!.trigger('click')
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/guard')
  expect(w.find('.mini-side').exists()).toBe(false)
})

it('可以改成同時展開很多組', async () => {
  await start()
  useAppStore().settings.accordion = false; await nextTick()
  await clickMenu('系統')
  await clickMenu('工具')
  expect(w.find('.mini-side').text()).toContain('使用者')
  expect(w.find('.mini-side').text()).toContain('表單')
})

it('打開「點選單就重新整理」後,再點一次會清空內容', async () => {
  await start('/form')
  await w.find('.f').setValue('舊的')
  await clickMenu('表單')
  expect((w.find('.f').element as HTMLInputElement).value).toBe('舊的')
  useAppStore().settings.clickRefresh = true
  await clickMenu('表單')
  expect((w.find('.f').element as HTMLInputElement).value).toBe('')
})

it('關掉標籤頁功能:分頁列消失,換頁不留舊內容', async () => {
  const router = await start('/form')
  useAppStore().settings.tabs = false; await flushPromises()
  expect(w.find('.mini-tabs').exists()).toBe(false)
  await w.find('.f').setValue('舊的')
  await router.push('/users'); await flushPromises()
  await router.push('/form'); await flushPromises()
  expect((w.find('.f').element as HTMLInputElement).value).toBe('')
  expect(useTabStore().tabs.map(t => t.key)).toEqual(['/', '/form'])
})

it('標籤頁圖示可以開關', async () => {
  await start('/users')
  expect(w.find('.mini-tab-title i').exists()).toBe(false)
  useAppStore().settings.tabIcon = true; await nextTick()
  expect(w.find('.mini-tab-title i').exists()).toBe(true)
})

it('搜尋選單,按 Enter 直接前往', async () => {
  const router = await start()
  const input = w.find('.mini-search input')
  await input.setValue('使用')
  expect(w.findAll('.mini-search [role=option]').map(o => o.text())).toEqual(['常規 / 系統 / 使用者'])
  await input.trigger('keydown', { key: 'Enter' })
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/users')
  expect((input.element as HTMLInputElement).value).toBe('')
})

it('設定面板:選主題、換選單類型都會馬上生效', async () => {
  await start()
  const app = useAppStore()
  await w.find('[aria-label="外觀設定"]').trigger('click')
  expect(w.findAll('.mini-theme')).toHaveLength(24)
  await w.findAll('.mini-theme')[13]!.trigger('click')
  expect(app.settings.colors).toEqual({ logo: '#20a391', header: '#20a391', side: '#131519', accent: '#20a391' })
  await w.find('input[value="top"]').setValue()
  expect(w.find('.mini-side').exists()).toBe(false)
  await w.find('.mini-settings').trigger('keydown', { key: 'Escape' })
  expect(w.find('.mini-settings').exists()).toBe(false)
})

it('切換語言:介面、選單、分頁一起換,打到一半的內容還在', async () => {
  const router = await start('/users/7')
  await router.push('/form'); await flushPromises()
  await w.find('.f').setValue('寫一半')
  await w.find('[aria-label="切換語言"]').trigger('click')
  const items = w.findAll('.mini-popover-item')
  expect(items.map(i => i.text())).toEqual(['正體中文', '简体中文', 'English'])
  await items[2]!.trigger('click'); await flushPromises()
  expect(tabTitles()).toEqual(['首頁', 'User detail', 'Form'])
  expect(selected()).toBe('Form')
  expect(w.find('.mini-search input').attributes('placeholder')).toBe('Search menu')
  expect(document.documentElement.lang).toBe('en-US')
  expect((w.find('.f').element as HTMLInputElement).value).toBe('寫一半')
  useAppStore().locale = 'zh-Hans'; await flushPromises()
  expect(selected()).toBe('表单')
  expect(w.find('.mini-search input').attributes('placeholder')).toBe('搜索菜单')
})

it('layui-vue 元件的文字也跟著換', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: { render: () => h(LayEmpty) } }] })
  await router.push('/')
  w = mount(MiniLayout, { props: { menu }, global: { plugins: [createPinia(), router] } })
  await flushPromises()
  expect(w.text()).toContain('沒有資料')
  useAppStore().locale = 'en-US'; await flushPromises()
  expect(w.text()).toContain('No data')
})
