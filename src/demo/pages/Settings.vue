<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore, useMessages } from 'vue-lay-menu'
// 名稱和說明直接用面板那一份,才不會兩邊寫得不一樣
import { useText } from '../../framework/i18n'
import { copyText } from '../copy'
import { defaults } from '../settings'

const app = useAppStore()
const panel = useText()
const text = useMessages({
  'zh-Hant': {
    title: '外觀設定說明(給開發者)', where: '要改哪裡', want: '想做的事', file: '改這裡',
    all: '每一個設定', name: '名稱', key: '設定名稱', values: '可以填', initial: '預設', now: '現在', effect: '效果',
    code: '把現在的樣子變成預設值', codeTip: '先用右上角的調色盤調到滿意,再把下面這段貼到 src/demo/settings.ts 蓋掉原本的 defaults。',
    copy: '複製', copied: '已複製', failed: '複製失敗,請自己選取', auto: '自動',
    note: '改了預設值卻沒變?先按 F5。你自己在面板改過的項目會優先,按面板最下面的「恢復預設」就會看到新的預設值。',
    places: [
      ['改網站一開始的樣子', 'src/demo/settings.ts', '用 <MiniLayout :defaults="defaults"> 傳進去'],
      ['用程式改目前的設定', 'useAppStore().settings', '例如 useAppStore().settings.tabIcon = true'],
      ['看使用者改了什麼', 'localStorage 的 demo:app', '前半段是 storage-key,只存改過的項目'],
      ['改 24 組主題', 'src/framework/theme.ts', 'presets'],
      ['改面板的項目', 'src/framework/components/MiniSettings.vue', ''],
      ['改名稱和「?」的說明', 'src/framework/i18n/messages.ts', '三種語言都要改'],
    ],
  },
  'zh-Hans': {
    title: '外观设置说明(给开发者)', where: '要改哪里', want: '想做的事', file: '改这里',
    all: '每一个设置', name: '名称', key: '设置名', values: '可以填', initial: '默认', now: '现在', effect: '效果',
    code: '把现在的样子变成默认值', codeTip: '先用右上角的调色盘调到满意,再把下面这段贴到 src/demo/settings.ts 覆盖原来的 defaults。',
    copy: '复制', copied: '已复制', failed: '复制失败,请手动选取', auto: '自动',
    note: '改了默认值却没变?先按 F5。你自己在面板改过的项目会优先,按面板最下面的“恢复默认”就会看到新的默认值。',
    places: [
      ['改网站一开始的样子', 'src/demo/settings.ts', '用 <MiniLayout :defaults="defaults"> 传进去'],
      ['用代码改当前的设置', 'useAppStore().settings', '例如 useAppStore().settings.tabIcon = true'],
      ['看用户改了什么', 'localStorage 的 demo:app', '前半段是 storage-key,只存改过的项目'],
      ['改 24 组主题', 'src/framework/theme.ts', 'presets'],
      ['改面板的项目', 'src/framework/components/MiniSettings.vue', ''],
      ['改名称和“?”的说明', 'src/framework/i18n/messages.ts', '三种语言都要改'],
    ],
  },
  'en-US': {
    title: 'Appearance settings for developers', where: 'Where to change things', want: 'I want to', file: 'Change this',
    all: 'All settings', name: 'Name', key: 'Key', values: 'Values', initial: 'Default', now: 'Current', effect: 'Effect',
    code: 'Make the current look the default', codeTip: 'Adjust the look with the palette button at the top right, then paste this over defaults in src/demo/settings.ts.',
    copy: 'Copy', copied: 'Copied', failed: 'Could not copy. Select the code instead.', auto: 'Automatic',
    note: 'Changed a default but nothing happened? Reload the page. Anything you changed in the panel takes priority; choose Reset to default at the bottom of the panel to see the new defaults.',
    places: [
      ['Change the initial look', 'src/demo/settings.ts', 'Passed in with <MiniLayout :defaults="defaults">'],
      ['Change a setting from code', 'useAppStore().settings', 'For example useAppStore().settings.tabIcon = true'],
      ['See what a user changed', 'demo:app in localStorage', 'The first part is storage-key; only changed settings are stored'],
      ['Change the 24 themes', 'src/framework/theme.ts', 'presets'],
      ['Change the panel options', 'src/framework/components/MiniSettings.vue', ''],
      ['Change names and help text', 'src/framework/i18n/messages.ts', 'Update all three languages'],
    ],
  },
})

const rows = computed(() => {
  const t = panel.value
  const now = app.settings
  const color = (key: keyof typeof now.colors, name: string, effect: string) =>
    ({ key: `colors.${key}`, name, effect, values: '#rrggbb', initial: defaults.colors[key], now: now.colors[key] })
  const toggle = (
    key: 'tabs' | 'tabIcon' | 'tabRound' | 'clickRefresh' | 'menuRadius' | 'menuScrollbar' | 'accordion' | 'logoFixed',
  ) => ({ key, name: t[key], effect: t[`${key}Hint`], values: 'true / false', initial: String(defaults[key]), now: String(now[key]) })
  return [
    color('logo', t.colorLogo, t.colorLogoHint),
    color('header', t.colorHeader, t.colorHeaderHint),
    color('side', t.colorSide, t.colorSideHint),
    color('accent', t.colorAccent, t.colorAccentHint),
    {
      key: 'menuType', name: t.menuType, effect: t.menuTypeHint, values: "'' / left / top / mixed",
      initial: defaults.menuType || text.value.auto, now: now.menuType || text.value.auto,
    },
    toggle('tabs'), toggle('tabIcon'), toggle('tabRound'),
    toggle('clickRefresh'), toggle('menuRadius'), toggle('menuScrollbar'), toggle('accordion'),
    toggle('logoFixed'),
    { key: 'anim', name: t.anim, effect: t.animHint, values: 'none / fade / down / up / left / right', initial: defaults.anim, now: now.anim },
  ]
})

const code = computed(() => {
  const body = JSON.stringify(app.settings, null, 2).replace(/"(\w+)":/g, '$1:').replace(/"/g, "'").replace(/(['\w])\n/g, '$1,\n').replace(/\}\n/g, '},\n')
  return `export const defaults: Settings = ${body}`
})
</script>

<template>
  <section class="demo-card demo-settings">
    <h1>{{ text.title }}</h1>

    <h2>{{ text.where }}</h2>
    <div class="demo-scroll">
      <table class="demo-places">
        <thead><tr><th>{{ text.want }}</th><th>{{ text.file }}</th></tr></thead>
        <tr v-for="[want, file, more] in text.places" :key="file">
          <td>{{ want }}</td><td><code>{{ file }}</code><small v-if="more">{{ more }}</small></td>
        </tr>
      </table>
    </div>
    <p>{{ text.note }}</p>

    <h2>{{ text.all }}</h2>
    <div class="demo-scroll">
      <table>
        <thead>
          <tr>
            <th>{{ text.name }}</th><th>{{ text.key }}</th><th>{{ text.values }}</th>
            <th>{{ text.initial }}</th><th>{{ text.now }}</th><th>{{ text.effect }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.key">
            <td>{{ row.name }}</td><td><code>{{ row.key }}</code></td><td>{{ row.values }}</td>
            <td>{{ row.initial }}</td><td :class="{ 'is-changed': row.now !== row.initial }">{{ row.now }}</td><td>{{ row.effect }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>{{ text.code }}</h2>
    <p>{{ text.codeTip }}</p>
    <button type="button" class="demo-copy" @click="copyText(code, text)">{{ text.copy }}</button>
    <pre>{{ code }}</pre>
  </section>
</template>
