import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { defaults } from '../src/demo/settings'
import SettingsPage from '../src/demo/pages/Settings.vue'
import MiniSettings from '../src/framework/components/MiniSettings.vue'
import { useAppStore } from '../src/framework/stores/app'
import { defaultSettings } from '../src/framework/theme'

beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
})
const saved = () => JSON.parse(localStorage.getItem('t:app')!).settings

it('專案可以只改幾項預設值,其他照框架的', () => {
  const app = useAppStore()
  app.useStorage('t', { tabIcon: true, colors: { accent: '#112233' } })
  expect(app.settings).toEqual({
    ...defaultSettings(), tabIcon: true, colors: { ...defaultSettings().colors, accent: '#112233' },
  })
})

it('恢復預設會回到專案的預設值,不是框架的', () => {
  const app = useAppStore()
  app.useStorage('t', { tabIcon: true })
  app.settings.tabIcon = false
  app.resetSettings()
  expect(app.settings.tabIcon).toBe(true)
})

it('只存使用者改過的項目,專案換預設值時其他項目才會跟著變', async () => {
  const app = useAppStore()
  app.useStorage('t', { tabIcon: true })
  app.settings.accordion = false
  app.settings.colors.side = '#abcdef'
  await nextTick()
  expect(saved()).toEqual({ accordion: false, colors: { side: '#abcdef' } })

  setActivePinia(createPinia())
  const next = useAppStore()
  next.useStorage('t', { tabIcon: false, logoFixed: true })
  expect(next.settings).toMatchObject({ accordion: false, tabIcon: false, logoFixed: true })
  expect(next.settings.colors.side).toBe('#abcdef')
})

it('專案預設值寫錯就用框架的', () => {
  const app = useAppStore()
  app.useStorage('t', { anim: 'spin' as never, colors: { logo: 'red' } })
  expect(app.settings).toEqual(defaultSettings())
})

it('面板每個可以調的項目都有說明,而且會跟著語言換', async () => {
  const app = useAppStore()
  app.locale = 'zh-Hant'
  const w = mount(MiniSettings, { props: { autoMenuType: 'left' }, attachTo: document.body })
  const rows = w.findAll('.mini-row')
  expect(rows).toHaveLength(15)
  for (const row of rows) {
    const button = row.get('.mini-help button')
    const tip = document.getElementById(button.attributes('aria-describedby')!)
    expect(tip?.textContent?.trim()).toBeTruthy()
    expect(row.find('input').attributes('id')).toBe(row.get('label').attributes('for'))
  }
  expect(w.text()).toContain('填到一半的內容會不見')
  app.locale = 'en-US'
  await nextTick()
  expect(w.text()).not.toMatch(/[\u4e00-\u9fff]/)
  w.unmount()
})

it('開發者說明頁列出每一個設定,程式碼跟著目前設定變', async () => {
  const app = useAppStore()
  app.locale = 'zh-Hant'
  const w = mount(SettingsPage)
  const { colors, ...rest } = defaultSettings()
  const keys = [...Object.keys(colors).map(k => `colors.${k}`), ...Object.keys(rest)]
  expect(w.findAll('tbody tr').map(r => r.get('code').text()).sort()).toEqual(keys.sort())
  expect(w.get('pre').text()).toContain('tabIcon: false')
  app.settings.tabIcon = true
  await nextTick()
  expect(w.get('pre').text()).toContain('tabIcon: true')
})

it('示範站的設定檔是合法的', () => {
  const app = useAppStore()
  app.useStorage('t', defaults)
  expect(app.settings).toEqual(defaults)
})
