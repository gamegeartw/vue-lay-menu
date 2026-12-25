import { readdirSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('框架用到的圖示在 layui-vue 裡都存在', () => {
  const css = readFileSync('node_modules/@layui/layui-vue/lib/index.css', 'utf8')
  const dir = 'src/framework/components'
  const source = readdirSync(dir).map(f => readFileSync(`${dir}/${f}`, 'utf8')).join('\n')
  const icons = [...new Set(source.match(/layui-icon-[a-z\d-]+/g))]
  expect(icons.length).toBeGreaterThan(5)
  expect(icons.filter(i => !css.includes(`.${i}:before`))).toEqual([])
})
