import { describe, expect, it } from 'vitest'
import { parseMenuUrl, samePath } from '../src/framework/menu/url'

describe('parseMenuUrl', () => {
  it.each([
    ['/Mdm/Devices', '/Mdm/Devices'],
    ['page/table.html?x=1', '/page/table.html?x=1'],
    ['~/Main', '/Main'],
  ])('站內路徑 %s', (raw, url) => expect(parseMenuUrl(raw)).toEqual({ kind: 'internal', url }))

  it.each([
    ['https://example.com/a', 'https://example.com/a'],
    ['//example.com/a', 'https://example.com/a'],
    ['/\\example.com/a', 'https://example.com/a'],
  ])('外部網址 %s', (raw, url) => expect(parseMenuUrl(raw)).toEqual({ kind: 'external', url }))

  it.each(['', '#', '  ', undefined, null])('沒有網址 %s', raw => expect(parseMenuUrl(raw)).toEqual({ kind: 'none' }))

  it.each(['javascript:alert(1)', ' JaVaScript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,x', 'file:///etc', 'http://'])(
    '擋掉危險或壞掉的網址 %s', raw => expect(parseMenuUrl(raw)).toEqual({ kind: 'blocked' }))
})

it('samePath 忽略中文是否編碼與結尾斜線', () => {
  expect(samePath('/報表/', '/%E5%A0%B1%E8%A1%A8')).toBe(true)
  expect(samePath('/a', '/b')).toBe(false)
  expect(samePath('/%', '/%')).toBe(true)
})
