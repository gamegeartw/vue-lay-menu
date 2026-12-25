import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAppStore } from '../src/framework/stores/app'
import { defaultSettings } from '../src/framework/theme'
import { useTabStore } from '../src/framework/stores/tabs'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  setActivePinia(createPinia())
})

function openTabs() {
  const s = useTabStore()
  s.setHome({ key: '/', title: '首頁' })
  s.open({ key: '/a', title: 'A' })
  s.open({ key: '/b', title: 'B' })
  s.open({ key: '/c', title: 'C' })
  return s
}
const keys = (s: ReturnType<typeof useTabStore>) => s.tabs.map(t => t.key)

describe('分頁', () => {
  it('首頁永遠在最前面,重複開啟不會多一個', () => {
    const s = openTabs()
    s.open({ key: '/a', title: 'A2' })
    expect(keys(s)).toEqual(['/', '/a', '/b', '/c'])
    expect(s.activeKey).toBe('/a')
    expect(s.tabs[1]!.title).toBe('A2')
  })
  it('關掉目前分頁會跳到右邊,沒有右邊就跳左邊', () => {
    const s = openTabs()
    s.open({ key: '/b', title: 'B' })
    expect(s.close('/b')).toBe('/c')
    s.open({ key: '/c', title: 'C' })
    expect(s.close('/c')).toBe('/a')
  })
  it('關掉別的分頁不會換頁', () => {
    const s = openTabs()
    expect(s.close('/a')).toBe('/c')
  })
  it('首頁關不掉', () => {
    const s = openTabs()
    s.close('/')
    expect(keys(s)).toContain('/')
  })
  it('關其他與關全部都留下首頁', () => {
    const s = openTabs()
    expect(s.closeOthers('/b')).toBe('/b')
    expect(keys(s)).toEqual(['/', '/b'])
    expect(s.closeAll()).toBe('/')
    expect(keys(s)).toEqual(['/'])
  })
  it('關左邊、關右邊,首頁都留著', () => {
    const s = openTabs()
    s.closeSide('/b', 'left')
    expect(keys(s)).toEqual(['/', '/b', '/c'])
    s.closeSide('/b', 'right')
    expect(keys(s)).toEqual(['/', '/b'])
    s.closeSide('/none', 'right')
    expect(keys(s)).toEqual(['/', '/b'])
  })
  it('重新整理會換掉快取名稱,關掉重開也是新的', () => {
    const s = openTabs()
    const before = s.cacheNameOf('/a')
    s.refresh('/a')
    expect(s.cacheNameOf('/a')).not.toBe(before)
    const again = s.cacheNameOf('/b')
    s.close('/b')
    s.open({ key: '/b', title: 'B' })
    expect(s.cacheNameOf('/b')).not.toBe(again)
    expect(new Set(s.cacheNames).size).toBe(s.tabs.length)
  })
  it('瀏覽器重新整理後還原,並濾掉已不存在的頁面', async () => {
    const s = openTabs()
    s.useStorage('t', () => true)
    s.open({ key: '/d', title: 'D' })
    await nextTick()
    setActivePinia(createPinia())
    const again = useTabStore()
    again.setHome({ key: '/', title: '首頁' })
    again.useStorage('t', key => key !== '/a')
    expect(keys(again)).toEqual(['/', '/b', '/c', '/d'])
  })
  it('存檔壞掉就當作沒有', () => {
    for (const bad of ['{', 'null', '[1,{"key":"//evil.com","title":"x"}]']) {
      setActivePinia(createPinia())
      sessionStorage.setItem('t:tabs', bad)
      const s = useTabStore()
      s.useStorage('t', () => true)
      expect(s.tabs).toEqual([])
    }
  })
})

describe('外觀', () => {
  it('會記住設定', async () => {
    const s = useAppStore()
    s.useStorage('t')
    s.collapsed = true
    s.settings.menuType = 'top'
    s.settings.colors.side = '#336699'
    await nextTick()
    setActivePinia(createPinia())
    const again = useAppStore()
    again.useStorage('t')
    expect(again.collapsed).toBe(true)
    expect(again.settings.menuType).toBe('top')
    expect(again.settings.colors.side).toBe('#336699')
  })
  it('壞掉的設定用預設值,好的照收', () => {
    localStorage.setItem('t:app', JSON.stringify({
      collapsed: 'x',
      settings: { menuType: 'pink', tabs: 'no', tabIcon: true, anim: 9, colors: { side: 'url(x)', accent: '#123456' } },
    }))
    const s = useAppStore()
    s.useStorage('t')
    expect(s.collapsed).toBe(false)
    expect(s.settings).toEqual({ ...defaultSettings(), tabIcon: true, colors: { ...defaultSettings().colors, accent: '#123456' } })
  })
  it('記住語言;存檔裡是不認得的語言就照瀏覽器', async () => {
    const s = useAppStore()
    expect(s.locale).toBe('zh-Hant')
    s.useStorage('t')
    s.locale = 'en-US'
    await nextTick()
    setActivePinia(createPinia())
    const again = useAppStore()
    again.useStorage('t')
    expect(again.locale).toBe('en-US')
    localStorage.setItem('x:app', '{"locale":"xx"}')
    setActivePinia(createPinia())
    const bad = useAppStore()
    bad.useStorage('x')
    expect(bad.locale).toBe('zh-Hant')
  })
  it('一鍵回到預設', () => {
    const s = useAppStore()
    s.settings.tabs = false
    s.settings.colors.side = '#336699'
    s.resetSettings()
    expect(s.settings).toEqual(defaultSettings())
  })
  it('瀏覽器不給存也不會掛掉', async () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('滿了') })
    const s = useAppStore()
    s.useStorage('t')
    s.collapsed = true
    await nextTick()
    expect(s.collapsed).toBe(true)
    spy.mockRestore()
  })
  it('手機上的按鈕開關滑出選單,桌機上則是收合', () => {
    const s = useAppStore()
    s.toggleMenu()
    expect([s.collapsed, s.drawerOpen]).toEqual([true, false])
    s.isMobile = true
    s.toggleMenu()
    expect([s.collapsed, s.drawerOpen]).toEqual([true, true])
  })
})
