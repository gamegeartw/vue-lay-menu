<script setup lang="ts">
import { ref } from 'vue'
import { useGuide, useMessages } from 'vue-lay-menu'
import { copyText } from '../copy'
// 直接讀表單頁的原始碼,範例才不會和實際的不一樣
import formSource from './Form.vue?raw'

const example = formSource.slice(formSource.indexOf('let typed'), formSource.indexOf('<\/script>')).trim()
const opened = ref(false)

const guide = useGuide('guide-page', [
  { text: { 'zh-Hant': '這就是操作導覽。\n沒有指定位置時,會顯示在中間。', 'zh-Hans': '这就是操作导览。\n没有指定位置时,会显示在中间。', 'en-US': 'This is a page guide.\nA step without a target appears in the middle.' } },
  { target: '.guide-start', text: { 'zh-Hant': '指定位置時,那一塊會亮起來。', 'zh-Hans': '指定位置时,那一块会亮起来。', 'en-US': 'A step with a target highlights that part.' } },
  {
    target: '.guide-hidden',
    text: { 'zh-Hant': '這一塊平常是收起來的。\n播放時先打開,離開後再收回去。', 'zh-Hans': '这一块平时是收起来的。\n播放时先打开,离开后再收回去。', 'en-US': 'This part is normally closed.\nThe guide opens it, then closes it again.' },
    before: () => { opened.value = true },
    after: () => { opened.value = false },
  },
], { auto: false })

const text = useMessages({
  'zh-Hant': {
    title: '操作導覽說明(給開發者)',
    intro: '第一次打開頁面時,一步一步指給使用者看。看過就不再出現,右上角的「?」可以重看。',
    play: '播放這一頁的導覽', hidden: '平常看不到的區塊', how: '怎麼做', code: '範例:表單頁的導覽', copy: '複製', copied: '已複製', failed: '複製失敗,請自己選取',
    steps: [
      '在頁面的 <script setup> 呼叫 useGuide(代號, 步驟)。',
      '每一步寫 target(要指誰)和 text(要說什麼)。',
      '存檔後打開那一頁,就會自動播放。',
    ],
    params: '可以寫什麼', name: '名稱', effect: '效果',
    rows: [
      ['代號', '每頁不同。內容大改、想讓大家再看一次,就換代號,例如 form-v2。'],
      ['target', 'CSS 選擇器,或回傳元素的函式。不寫就顯示在中間;畫面上看不到就跳過。'],
      ['text', '純文字,\\n 換行,可以三種語言各一份。'],
      ['before / after', '顯示前、離開後要做的事,例如先展開再收回。'],
      ['{ auto: false }', '不自動播放。這一頁就是這樣。'],
      ['{ ready: () => !loading.value }', '等資料載入完才播。'],
      ['guide.start()', '用程式播放。'],
    ],
    parts: '外框可以指的位置', partsTip: '寫法:target: \'[data-guide=menu]\'',
    again: '想重新測試自動播放:按 F12(Mac 是 ⌘ + Option + I)→ Application → Local Storage,刪掉 demo:guide,再按 F5。',
    where: '框架的程式在 src/framework/guide.ts、stores/guide.ts、components/MiniGuide.vue;按鈕文字在 i18n/messages.ts。',
    credit: '概念參考:黑暗執行緒「新手提示」懶人工具',
  },
  'zh-Hans': {
    title: '操作导览说明(给开发者)',
    intro: '第一次打开页面时,一步一步指给用户看。看过就不再出现,右上角的“?”可以重看。',
    play: '播放这一页的导览', hidden: '平时看不到的区块', how: '怎么做', code: '示例:表单页的导览', copy: '复制', copied: '已复制', failed: '复制失败,请手动选取',
    steps: [
      '在页面的 <script setup> 调用 useGuide(代号, 步骤)。',
      '每一步写 target(要指谁)和 text(要说什么)。',
      '保存后打开那一页,就会自动播放。',
    ],
    params: '可以写什么', name: '名称', effect: '效果',
    rows: [
      ['代号', '每页不同。内容大改、想让大家再看一次,就换代号,例如 form-v2。'],
      ['target', 'CSS 选择器,或返回元素的函数。不写就显示在中间;页面上看不到就跳过。'],
      ['text', '纯文本,\\n 换行,可以三种语言各一份。'],
      ['before / after', '显示前、离开后要做的事,例如先展开再收回。'],
      ['{ auto: false }', '不自动播放。这一页就是这样。'],
      ['{ ready: () => !loading.value }', '等数据加载完才播。'],
      ['guide.start()', '用代码播放。'],
    ],
    parts: '外框可以指的位置', partsTip: '写法:target: \'[data-guide=menu]\'',
    again: '想重新测试自动播放:按 F12(Mac 是 ⌘ + Option + I)→ Application → Local Storage,删掉 demo:guide,再按 F5。',
    where: '框架的代码在 src/framework/guide.ts、stores/guide.ts、components/MiniGuide.vue;按钮文字在 i18n/messages.ts。',
    credit: '概念参考:黑暗執行緒“新手提示”工具',
  },
  'en-US': {
    title: 'Page guides for developers',
    intro: 'Walks people through a page the first time they open it. It does not appear again, and the ? button at the top right replays it.',
    play: 'Play the guide for this page', hidden: 'A part that is normally hidden', how: 'How to add one', code: 'Example: the guide on the Form page', copy: 'Copy', copied: 'Copied', failed: 'Could not copy. Select the code instead.',
    steps: [
      'Call useGuide(code, steps) in the page\'s <script setup>.',
      'Give each step a target (what to point at) and text (what to say).',
      'Save and open the page. The guide plays on its own.',
    ],
    params: 'What you can set', name: 'Name', effect: 'Effect',
    rows: [
      ['code', 'Different for each page. Change it, for example to form-v2, to show an updated guide to everyone again.'],
      ['target', 'A CSS selector or a function that returns an element. Leave it out to use the middle of the screen. Targets that are not visible are skipped.'],
      ['text', 'Plain text. Use \\n for a new line. Can be given in all three languages.'],
      ['before / after', 'Runs before the step appears and after it closes, for example to open and close a section.'],
      ['{ auto: false }', 'Does not play on its own. This page uses it.'],
      ['{ ready: () => !loading.value }', 'Waits until data has loaded.'],
      ['guide.start()', 'Plays the guide from code.'],
    ],
    parts: 'Parts of the layout you can point at', partsTip: 'Write it as target: \'[data-guide=menu]\'',
    again: 'To test automatic play again, open the browser developer tools, go to Application, Local Storage, delete demo:guide, and reload.',
    where: 'The framework code is in src/framework/guide.ts, stores/guide.ts, and components/MiniGuide.vue. Button text is in i18n/messages.ts.',
    credit: 'Based on the idea of the Darkthread novice guide',
  },
})
const parts = ['menu', 'top-menu', 'tabs', 'search', 'language', 'guide', 'settings']
</script>

<template>
  <section class="demo-card demo-settings">
    <h1>{{ text.title }}</h1>
    <p>{{ text.intro }}</p>
    <button type="button" class="demo-copy guide-start" @click="guide.start()">{{ text.play }}</button>
    <p v-if="opened" class="guide-hidden">{{ text.hidden }}</p>

    <h2>{{ text.how }}</h2>
    <ol><li v-for="step in text.steps" :key="step">{{ step }}</li></ol>

    <h2>{{ text.code }}</h2>
    <button type="button" class="demo-copy" @click="copyText(example, text)">{{ text.copy }}</button>
    <pre>{{ example }}</pre>

    <h2>{{ text.params }}</h2>
    <div class="demo-scroll">
      <table>
        <thead><tr><th>{{ text.name }}</th><th>{{ text.effect }}</th></tr></thead>
        <tbody><tr v-for="[name, effect] in text.rows" :key="name"><td><code>{{ name }}</code></td><td>{{ effect }}</td></tr></tbody>
      </table>
    </div>

    <h2>{{ text.parts }}</h2>
    <p><template v-for="(part, i) in parts" :key="part"><template v-if="i">, </template><code>{{ part }}</code></template></p>
    <p>{{ text.partsTip }}</p>

    <p>{{ text.again }}</p>
    <p>{{ text.where }}</p>
    <p><a href="https://blog.darkthread.net/blog/novice-guide-v11/" target="_blank" rel="noopener">{{ text.credit }}</a></p>
  </section>
</template>
