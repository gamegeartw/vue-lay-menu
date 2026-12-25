<script setup lang="ts">
import { useGuide, useMessages } from 'vue-lay-menu'

const text = useMessages({
  'zh-Hant': {
    title: '歡迎',
    menu: '左邊的選單來自 src/demo/menu.ts,改它就會換選單。',
    tip: '試試看:到「表單」打幾個字,切去別的分頁再回來,字還會在。',
  },
  'zh-Hans': {
    title: '欢迎',
    menu: '左侧菜单来自 src/demo/menu.ts,修改它就会更换菜单。',
    tip: '试试看:到“表单”输入几个字,切换到别的标签页再回来,内容还在。',
  },
  'en-US': {
    title: 'Welcome',
    menu: 'The menu comes from src/demo/menu.ts. Edit that file to change it.',
    tip: 'Try it: type in the Form page, switch tabs and come back. Your text is still there.',
  },
})

// 整個網站的導覽寫在首頁;外框的每一塊都有 data-guide 可以指
useGuide('home', [
  { text: { 'zh-Hant': '歡迎使用!\n花一分鐘看看每一塊在做什麼。', 'zh-Hans': '欢迎使用!\n花一分钟看看每一块在做什么。', 'en-US': 'Welcome!\nTake a minute to see what each part does.' } },
  { target: '[data-guide=menu]', text: { 'zh-Hant': '選單在這裡,點一下就打開那一頁。', 'zh-Hans': '菜单在这里,点一下就打开那一页。', 'en-US': 'This is the menu. Choose an item to open its page.' } },
  { target: '[data-guide=top-menu]', text: { 'zh-Hant': '上面是大分類,點了會換左邊的選單。', 'zh-Hans': '上面是大分类,点了会换左边的菜单。', 'en-US': 'Main sections are here. Choosing one changes the side menu.' } },
  { target: '[data-guide=tabs]', text: { 'zh-Hant': '開過的頁面會排在這裡。\n切來切去,填到一半的內容還會在。', 'zh-Hans': '打开过的页面会排在这里。\n切来切去,填到一半的内容还会在。', 'en-US': 'Pages you open line up here.\nUnfinished input stays when you switch.' } },
  { target: '[data-guide=search]', text: { 'zh-Hant': '選單太多?打幾個字直接找。', 'zh-Hans': '菜单太多?输入几个字直接找。', 'en-US': 'Too many menu items? Type to find one.' } },
  { target: '[data-guide=language]', text: { 'zh-Hant': '在這裡換語言。', 'zh-Hans': '在这里换语言。', 'en-US': 'Change the language here.' } },
  { target: '[data-guide=settings]', text: { 'zh-Hant': '在這裡換顏色和選單的樣子。', 'zh-Hans': '在这里换颜色和菜单的样子。', 'en-US': 'Change colors and the menu style here.' } },
  { target: '[data-guide=guide]', text: { 'zh-Hant': '想再看一次,按這裡。', 'zh-Hans': '想再看一次,按这里。', 'en-US': 'Choose this to see the guide again.' } },
])
</script>

<template>
  <section class="demo-card">
    <h1>{{ text.title }}</h1>
    <p>{{ text.menu }}</p>
    <p>{{ text.tip }}</p>
  </section>
</template>
