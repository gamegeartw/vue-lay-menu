import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { expect, it } from 'vitest'
import GuidePage from '../src/demo/pages/Guide.vue'

it('導覽說明頁的範例來自表單頁的原始碼', () => {
  const w = mount(GuidePage, { global: { plugins: [createPinia()] } })
  expect(w.get('pre').text()).toMatch(/^let typed[\s\S]+useGuide\('form'[\s\S]+\]\)$/)
  w.unmount()
})
