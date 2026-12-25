import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { normalizeMenu } from '../src/framework/menu/adapter'
import { ancestorIds, findById, findByPath, topOf } from '../src/framework/menu/tree'

const mini = {
  homeInfo: { title: '首頁', href: 'page/welcome.html' },
  logoInfo: { title: 'MINI', image: '/logo.png', href: '' },
  menuInfo: [
    { title: '常規', icon: 'fa fa-address-book', child: [
      { title: '系統', child: [{ title: '使用者', href: '/users', target: '_self' }] },
      { title: '官網', href: 'https://example.com', target: '_blank' },
    ] },
    { title: '其他', child: [{ title: '日誌', href: '/logs' }] },
  ],
}

beforeEach(() => { vi.spyOn(console, 'warn').mockImplementation(() => {}) })
afterEach(() => { vi.restoreAllMocks() })

describe('normalizeMenu', () => {
  it('讀得懂 layuimini 格式', () => {
    const m = normalizeMenu(mini)
    expect(m.home).toMatchObject({ title: '首頁', url: '/page/welcome.html' })
    expect(m.logo).toEqual({ title: 'MINI', image: '/logo.png' })
    expect(m.nodes.map(x => x.title)).toEqual(['常規', '其他'])
    expect(m.nodes[0]!.children[0]!.children[0]).toMatchObject({ title: '使用者', url: '/users' })
    expect(m.nodes[0]!.children[1]).toMatchObject({ external: true, target: '_blank' })
  })

  it('讀得懂平面 Menu.json:照 index 排序、id 轉字串、第一項當首頁', () => {
    const m = normalizeMenu({ menu: [
      { id: 2, title: '裝置', icon: 'layui-icon-cellphone', url: '/Devices', index: 2 },
      { id: 1, title: '總覽', icon: 'layui-icon-home', url: '/Main', index: 1 },
    ] })
    expect(m.nodes).toHaveLength(2)
    expect(m.menuType).toBe('left')
    expect(m.nodes.map(x => x.id)).toEqual(['1', '2'])
    expect(m.nodes[0]!.icon).toBe('layui-icon layui-icon-home')
    expect(m.home).toMatchObject({ title: '總覽', url: '/Main' })
  })

  it('多個模組預設用混合選單;只有一個模組就拆掉那層外殼', () => {
    expect(normalizeMenu(mini).menuType).toBe('mixed')
    const one = normalizeMenu({ menuInfo: [mini.menuInfo[1]] })
    expect(one.menuType).toBe('left')
    expect(one.nodes.map(x => x.title)).toEqual(['日誌'])
  })

  it('讀得懂 laymenu 後端格式:mid、mname、HTML 圖示、urlType', () => {
    const m = normalizeMenu({ code: 0, data: [
      { mid: 1, mname: '裝置', icon: "<i class='layui-icon lay-icon layui-icon-cellphone'></i>", url: '/Devices' },
      { mid: 2, mname: '新視窗', icon: '<img src=x onerror=alert(1)>', url: '/x', urlType: 1 },
    ] })
    expect(m.nodes[0]).toMatchObject({ id: '1', title: '裝置', icon: 'layui-icon layui-icon-cellphone' })
    expect(m.nodes[1]).toMatchObject({ icon: '', target: '_blank' })
  })

  it('自動拆開後端統一包裝,也接受直接給陣列', () => {
    const list = [{ id: 1, title: 'A', url: '/a' }]
    for (const raw of [{ code: 200, data: { menu: list } }, { data: list }, list])
      expect(normalizeMenu(raw).nodes[0]!.title).toBe('A')
  })

  it('重複或缺少的 id 會補成唯一值', () => {
    const m = normalizeMenu([{ id: 1, title: 'A', url: '/a' }, { id: 1, title: 'B', url: '/b' }, { title: 'C', url: '/c' }])
    const ids = m.nodes.map(x => x.id)
    expect(new Set(ids).size).toBe(3)
  })

  it('丟掉危險網址並留下警告', () => {
    const m = normalizeMenu([{ title: '壞', url: 'javascript:alert(1)' }, { title: '好', url: '/ok' }])
    expect(m.nodes.map(x => x.title)).toEqual(['好'])
    expect(console.warn).toHaveBeenCalled()
  })

  it.each([null, undefined, 'x', {}, { menu: null }, [null, 3]])('壞資料 %s 不會讓畫面掛掉', raw => {
    const m = normalizeMenu(raw)
    expect(m.nodes).toEqual([])
    expect(m.home.url).toBe('/')
  })
})

describe('樹狀查找', () => {
  const m = normalizeMenu(mini)
  it('用路徑找項目、祖先與最上層', () => {
    const user = findByPath(m.nodes, '/users')!
    expect(user.title).toBe('使用者')
    expect(ancestorIds(m.nodes, user.id).map(id => findById(m.nodes, id)!.title)).toEqual(['常規', '系統'])
    expect(topOf(m.nodes, user.id)!.title).toBe('常規')
    expect(findByPath(m.nodes, '/none')).toBeUndefined()
  })
  it('有帶查詢字串的項目優先完全符合,否則比對路徑', () => {
    const q = normalizeMenu([{ title: '全部', url: '/list' }, { title: '進行中', url: '/list?s=1' }]).nodes
    expect(findByPath(q, '/list?s=1')!.title).toBe('進行中')
    expect(findByPath(q, '/list?s=9')!.title).toBe('全部')
  })
})
