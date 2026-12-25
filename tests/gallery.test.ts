import * as layui from '@layui/layui-vue'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import { demos, groups } from '../src/demo/gallery/catalog'
import Components from '../src/demo/pages/Components.vue'

it('layui-vue 的每個元件都有示範', () => {
  // ConfigProvider 由框架使用;Popper 是其他彈出元件的內部零件,官方文件也沒有列
  const skip = ['LayConfigProvider', 'LayPopper']
  const code = demos.map(d => d.code).join('\n')
  const names = Object.keys(layui).filter(n => /^Lay[A-Z]/.test(n) && !skip.includes(n))
  expect(names.length).toBeGreaterThan(80)
  expect(names.filter(n => !new RegExp(`<${n}[\\s/>]`).test(code))).toEqual([])
})

it('每個示範都有分類和三種語言的名稱', () => {
  for (const d of demos) {
    expect(groups.map(g => g.id)).toContain(d.group)
    for (const id of ['zh-Hant', 'zh-Hans', 'en-US'] as const) expect(d.title[id]).toBeTruthy()
  }
})

it('可以篩選分類、搜尋、看程式碼', async () => {
  // 測試環境沒有畫布,元件本體在瀏覽器驗;這裡只看總覽頁的操作
  for (const d of demos) d.view = { render: () => null }
  const w = mount(Components, { global: { plugins: [createPinia()] } })
  const shown = () => w.findAll('.gallery-item').length
  expect(shown()).toBe(demos.length)
  await w.find('input[type=search]').setValue('按鈕')
  expect(shown()).toBeGreaterThan(0)
  expect(shown()).toBeLessThan(5)
  expect(w.find('.gallery-item pre').exists()).toBe(false)
  await w.find('.gallery-code').trigger('click')
  expect(w.find('.gallery-item pre').text()).toContain('<LayButton')
  await w.find('input[type=search]').setValue('zzzz')
  await nextTick()
  expect(shown()).toBe(0)
  expect(w.text()).toContain('找不到')
  w.unmount()
})

it('框架的樣式不會蓋掉頁面裡的按鈕', () => {
  const style = document.createElement('style')
  style.textContent = `.layui-btn { background-color: rgb(1, 2, 3); padding: 0px 18px }
    ${readFileSync('src/framework/style.css', 'utf8')}`
  document.head.append(style)
  document.body.innerHTML = '<div class="mini-layout"><div class="mini-page"><button class="layui-btn">x</button></div></div>'
  const css = getComputedStyle(document.querySelector('.layui-btn')!)
  expect(css.backgroundColor).toBe('rgb(1, 2, 3)')
  expect(css.paddingLeft).toBe('18px')
  style.remove()
})
