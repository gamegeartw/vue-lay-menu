import { mount } from '@vue/test-utils'
import { LayMenu, LayMenuItem, LaySubMenu } from '@layui/layui-vue'
import { h, nextTick, ref } from 'vue'
import { expect, it } from 'vitest'

it('lay-menu 在目前的 Vue 版本能展開、選取、收合', async () => {
  const selected = ref('')
  const open = ref<string[]>([])
  const collapse = ref(false)
  const w = mount(() =>
    h(LayMenu, {
      tree: true, collapse: collapse.value, selectedKey: selected.value, openKeys: open.value,
      'onUpdate:selectedKey': (k: string) => (selected.value = k),
      'onUpdate:openKeys': (k: string[]) => (open.value = k),
    }, () => [h(LaySubMenu, { id: 'a' }, {
      title: () => '系統', default: () => h(LayMenuItem, { id: 'b' }, { title: () => '使用者' }),
    })]))
  expect(w.text()).not.toContain('使用者')
  await w.find('a').trigger('click')
  expect(open.value).toEqual(['a'])
  await w.findAll('li').find(x => x.text() === '使用者')!.trigger('click')
  expect(selected.value).toBe('b')
  collapse.value = true
  await nextTick()
  expect(w.find('.layui-nav-collapse').exists()).toBe(true)
})
