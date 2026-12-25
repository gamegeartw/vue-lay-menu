import { expect, it } from 'vitest'
import { presets, themeVars } from '../src/framework/theme'

it('24 組主題都是合法顏色', () => {
  expect(presets).toHaveLength(24)
  for (const p of presets) for (const c of Object.values(p)) expect(c).toMatch(/^#[\da-f]{6}$/)
})

it('底色深就配淺字,底色淺就配深字', () => {
  const v = themeVars({ logo: '#131519', header: '#ffffff', side: '#ffffff', accent: '#3b91ff' })
  expect(v['--mini-logo-text']).toBe('#ffffff')
  expect(v['--mini-header-text']).toBe('#333333')
  expect(v['--mini-side-text']).toBe('#333333')
  expect(v['--global-primary-color']).toBe('#3b91ff')
})

it('淺色選單選中時用淡底色配主題色字,深色選單用實心底色', () => {
  const base = { logo: '#131519', header: '#ffffff', accent: '#3b91ff' }
  expect(themeVars({ ...base, side: '#ffffff' })['--mini-active-text']).toBe('#3b91ff')
  expect(themeVars({ ...base, side: '#131519' })['--mini-active-bg']).toBe('#3b91ff')
})
