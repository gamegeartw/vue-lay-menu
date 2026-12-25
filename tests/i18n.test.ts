import { expect, it } from 'vitest'
import { detectLocale, localText } from '../src/framework/i18n/locale'
import { messages } from '../src/framework/i18n/messages'
import { layuiLocales } from '../src/framework/i18n/layui'
import { normalizeMenu } from '../src/framework/menu/adapter'

it.each([
  [['zh-TW'], 'zh-Hant'], [['zh-HK'], 'zh-Hant'], [['zh-Hant-MO'], 'zh-Hant'],
  [['zh-CN'], 'zh-Hans'], [['zh'], 'zh-Hans'], [['zh-Hans-HK'], 'zh-Hans'],
  [['en-GB'], 'en-US'], [['ja', 'zh-TW'], 'zh-Hant'], [['fr'], 'en-US'], [[], 'en-US'],
])('瀏覽器語言 %j 對應 %s', (list, expected) => expect(detectLocale(list)).toBe(expected))

it('文字可以是一般字串,也可以每種語言各一份;缺的就找替代', () => {
  expect(localText('首頁', 'en-US')).toBe('首頁')
  expect(localText({ 'zh-Hant': '首頁', 'en-US': 'Home' }, 'en-US')).toBe('Home')
  expect(localText({ 'zh-Hant': '首頁', 'en-US': 'Home' }, 'zh-Hans')).toBe('首頁')
  expect(localText({ 'en-US': 'Home' }, 'zh-Hans')).toBe('Home')
  for (const bad of [null, 3.5e400, {}, { 'en-US': 5 }, []]) expect(typeof localText(bad, 'en-US')).toBe('string')
})

const keysOf = (o: object, prefix = ''): string[] =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keysOf(v, `${prefix}${k}.`) : [prefix + k])).sort()

it('三種語言的文字一個都不缺,也沒有空白', () => {
  const all = Object.values(messages)
  expect(all).toHaveLength(3)
  for (const m of all) {
    expect(keysOf(m)).toEqual(keysOf(messages['zh-Hant']))
    for (const text of Object.values(m)) expect(text).not.toBe('')
  }
})

it('補給 layui-vue 的正體中文和它內建的簡中一樣齊全', async () => {
  // @ts-expect-error 套件沒有附這個檔案的型別
  const zhCN = (await import('../node_modules/@layui/layui-vue/es/language/locales/zh_CN.js')).default
  expect(keysOf(layuiLocales[0]!.locale)).toEqual(keysOf(zhCN))
})

it('選單標題照語言顯示,id 不變', () => {
  const raw = { logoInfo: { title: { 'zh-Hant': '後台', 'en-US': 'Admin' } }, menu: [{ title: { 'zh-Hant': '使用者', 'en-US': 'Users' }, url: '/users' }] }
  const zh = normalizeMenu(raw, 'zh-Hant'), en = normalizeMenu(raw, 'en-US')
  expect([zh.nodes[0]!.title, en.nodes[0]!.title, en.logo.title, en.home.title]).toEqual(['使用者', 'Users', 'Admin', 'Users'])
  expect(en.nodes[0]!.id).toBe(zh.nodes[0]!.id)
  expect(normalizeMenu(null, 'en-US').home.title).toBe('Home')
})
