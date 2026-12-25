# vue-lay-menu

[![CI](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml/badge.svg)](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![layui-vue](https://img.shields.io/badge/layui--vue-2.23-16baaa)](https://www.layui-vue.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![tested with](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20正體%20%7C%20简体-ff5722)](#多國語系)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)](#參與開發)

[English](./README.md) | **正體中文** | [简体中文](./README.zh-CN.md)

給它一份選單資料,就長出整個後台外殼:左邊選單、上面選單、中間多分頁。
用 Vue 3 和 [layui-vue](https://www.layui-vue.com/) 做的,樣子像 layuimini。

**[線上示範](https://gamegeartw.github.io/vue-lay-menu/)**

![操作導覽](./docs/images/zh-Hant/guide.png)

| 外觀設定 | 元件總覽 |
|---|---|
| ![外觀設定](./docs/images/zh-Hant/settings.png) | ![元件總覽](./docs/images/zh-Hant/components.png) |

## 特色

- **三種選單**:左側、頭部、混合,手機自動變成滑出選單。
- **多分頁**:切來切去,填到一半的內容還在;重新整理後分頁也還在。
- **換外觀**:24 組配色,也能自己挑顏色,每一項都有說明。
- **操作導覽**:第一次打開頁面,一步一步指給使用者看。
- **三種語言**:正體中文、簡體中文、英文,元件文字一起換。
- **舊選單直接用**:layuimini、laymenu 和平面清單的格式都認得。
- **元件總覽**:layui-vue 的元件示範放在同一頁,程式碼可以複製。
- **好部署**:示範站打包後沒有 `.json` 檔,放在 IIS 子資料夾也能用。

## 先看效果

需要 Node.js 22.12 以上(或 24)。

```bash
npm install
npm run dev
```

選單在 `src/demo/menu.ts`,改它就會換選單。

選單不要放成 `.json` 檔:IIS 會擋,請寫成 `.ts` / `.js`,或由後端 API 提供。改了 `.ts` 要重新打包才會生效。

## 元件總覽

示範站上方的「元件總覽」放了 layui-vue 的元件,可以直接操作、搜尋、看程式碼和複製。

- 每個元件一個檔案,放在 `src/demo/gallery/分類/元件.vue`;畫面和程式碼讀同一個檔案。
- 要加一個:新增檔案,再到 `src/demo/gallery/catalog.ts` 加一行名稱。
- layui-vue 升級後多了新元件,`npm test` 會列出還沒有示範的。

## 用在別的專案

這個套件沒有放上 npm,先打包成檔案再安裝:

```bash
npm pack        # 會先自動打包,產生 vue-lay-menu-0.1.0.tgz
# 到你的專案裡
npm install /路徑/vue-lay-menu-0.1.0.tgz vue vue-router pinia @layui/layui-vue
```

```ts
// main.ts
import '@layui/layui-vue/lib/index.css'
import 'vue-lay-menu/style.css'

createApp(App).use(createPinia()).use(router).mount('#app')
```

```vue
<!-- App.vue -->
<MiniLayout :menu="menu" storage-key="my-admin">
  <template #header-right>使用者名稱</template>
</MiniLayout>
```

- `menu`:選單物件直接丟進來(`.ts` 匯入或 API 回傳都可以),還沒載入好先給 `null`。
- `storage-key`:瀏覽器存檔的名字,同網域有多個後台時請各取一個。
- `search`:要不要顯示選單搜尋,預設要。
- `defaults`:外觀的預設值,看下一節。
- 插槽:`logo`(左上角)、`header-right`(右上角)、`footer`(頁尾)。

## 使用者可以自己調的外觀

按右上角的調色盤,改了馬上生效,也會記在瀏覽器裡:

- 主題風格:24 組現成配色,和 laymenu 3.2 一樣;也能自己挑 Logo、頭部、左側選單、主題色。文字顏色會自動配好。
- 選單類型:左側、頭部、混合。使用者沒選過時,layuimini 的多模組選單用混合,其他用左側。
- 標籤頁:開關、圖示、圓角。
- 選單:點擊重新整理、選中圓角、捲軸、一次只展開一組。
- 其他:Logo 固定、換頁動畫。

每一項旁邊的「?」有說明。

### 開發者要改,改哪裡

| 想做的事 | 改這裡 |
|---|---|
| 改網站一開始的樣子 | 傳 `defaults` 給 `MiniLayout`(示範站寫在 `src/demo/settings.ts`) |
| 用程式改目前的設定 | `useAppStore().settings.tabIcon = true` |
| 看使用者改了什麼 | 瀏覽器 localStorage 的 `<storage-key>:app`,只存改過的項目 |
| 改 24 組主題 | `src/framework/theme.ts` 的 `presets` |
| 改面板的項目 | `src/framework/components/MiniSettings.vue` |
| 改名稱和「?」的說明 | `src/framework/i18n/messages.ts`,三種語言都要改 |

```vue
<!-- 只寫想改的項目,其他用框架的 -->
<MiniLayout :menu="menu" :defaults="{ tabIcon: true, colors: { accent: '#1e9fff' } }" />
```

- 使用者自己改過的項目優先;按「恢復預設」會回到 `defaults`。
- 改完 `defaults` 要按 F5 才看得到。
- 全部的設定名稱、可以填的值和效果,在示範站「常規管理 → 外觀設定說明」。那一頁也能把現在調好的樣子複製成 `defaults`。

### 要多加一個設定

1. `src/framework/theme.ts`:`Settings` 加欄位、`defaultSettings` 加預設值、`readSettings` 加檢查。
2. `src/framework/i18n/messages.ts`:三種語言各加名稱和說明(說明的名字是「名稱 + `Hint`」)。
3. `src/framework/components/MiniSettings.vue`:在 `groups` 加一行。
4. 在 `MiniLayout.vue` 或 `style.css` 用 `app.settings.新設定` 做出效果。
5. 示範站的 `src/demo/settings.ts` 和 `src/demo/pages/Settings.vue` 各補一行;漏了型別檢查或測試會提醒。

## 操作導覽(新手提示)

第一次打開頁面時,一步一步指給使用者看。看過就不再出現,右上角的「?」可以重看。概念參考黑暗執行緒的[「新手提示」懶人工具](https://blog.darkthread.net/blog/novice-guide-v11/),改寫成 Vue 版,不需要 jQuery。

在頁面的 `<script setup>` 裡寫:

```ts
import { useGuide } from 'vue-lay-menu'

const guide = useGuide('form', [
  { text: '歡迎!' },                                  // 沒有 target:顯示在畫面中間
  { target: '.form-name', text: '在這裡填名稱' },      // 指著某個元素
  { target: '.form-date', text: { 'zh-Hant': '選日期', 'zh-Hans': '选日期', 'en-US': 'Pick a date' } },
])
```

| 參數 | 說明 |
|---|---|
| 第 1 個 | 導覽的代號,每頁不同。內容大改、想讓大家再看一次,就換代號,例如 `form-v2` |
| `target` | CSS 選擇器,或回傳元素的函式。畫面上找不到或看不到就跳過 |
| `text` | 純文字,`\n` 換行;可以三種語言各一份。不支援 HTML,避免被塞入惡意程式 |
| `before` / `after` | 顯示前、離開後要做的事,例如先展開某一區再收回去;可以是 async |
| `{ auto: false }`(第 3 個) | 不要自動播放,只能按「?」或呼叫 `guide.start()` |
| `{ ready: () => !loading.value }`(第 3 個) | 等資料載入完才播 |

- 一頁一份導覽;整個網站的介紹寫在首頁。
- 外框的位置可以直接指:`[data-guide=menu]`、`top-menu`、`tabs`、`search`、`language`、`guide`、`settings`。
- 鍵盤:← 上一則、→ 下一則、Esc 結束。
- 看過的代號存在瀏覽器 localStorage 的 `<storage-key>:guide`;測試時刪掉它再按 F5,就會重新自動播放。
- 看到一半就換頁不算看過;按「結束導覽」算看過。

完整範例看示範站「常規管理 → 操作導覽說明」。

## 選單格式

四種都認得,外面多包一層 `.data` 也沒關係:

- layuimini:`{ homeInfo, logoInfo, menuInfo: [{ title, icon, child }] }`
- 平面清單:`{ menu: [{ id, title, icon, url, index }] }`,有 `index` 就照它排
- laymenu:`[{ mid, mname, icon: "<i class='...'></i>", url, urlType, children }]`,圖示只取 class;`urlType` 是 1 就另開視窗
- 直接給陣列

每一項的網址寫 `url` 或 `href`,子選單寫 `children` 或 `child`。

- 站內網址要和 Vue Router 的路徑一樣。
- 外部網址(http、https)會另開視窗。
- `javascript:` 這類危險網址會被丟掉,並在主控台留下警告。
- 圖示寫 `layui-icon-home` 就好。寫 `fa fa-xxx` 也可以,但要自己載入 Font Awesome。

## 多國語系

內建正體中文(`zh-Hant`)、簡體中文(`zh-Hans`)、英文(`en-US`),按右上角的地球切換。
第一次打開會照瀏覽器的語言,之後記住使用者選的。`layui-vue` 元件的文字也會一起換。

選單標題有兩種給法:

- 每種語言各一份:`title: { 'zh-Hant': '使用者', 'zh-Hans': '用户', 'en-US': 'Users' }`,缺的語言會用其他語言代替。
- 只給一般字串,由後端翻譯:監看 `useAppStore().locale`,一變就重新抓選單。

```ts
const app = useAppStore()
watch(() => app.locale, async culture => {
  menu.value = await fetchMenu(culture)   // 換成你自己的 API
}, { immediate: true })
```

自己的頁面用 `useMessages`,少翻一句型別檢查就會擋下來:

```ts
const text = useMessages({
  'zh-Hant': { save: '儲存' },
  'zh-Hans': { save: '保存' },
  'en-US': { save: 'Save' },
})
// 樣板裡寫 {{ text.save }}
```

要加新語言,改 `src/framework/i18n/` 裡的 `locale.ts`、`messages.ts` 和 `layui.ts`。

## 路由可以加的設定

- `meta.title`:選單裡沒有的頁面(例如明細頁),用它當分頁標題,也可以每種語言各給一份。
- `meta.tab: false`:不開分頁,例如 404。

## 要記得

- **藏選單不等於有權限**,後端每支 API 還是要自己檢查。
- 不支援 iframe,舊的 Razor 頁要改寫成 Vue。
- 分頁切走時畫面還活著,想在切回來時重抓資料,請用 Vue 的 `onActivated`。

## 放到 IIS

1. 執行 `npm run build:demo`。
2. 把 `dist-demo/` 裡面的檔案全部複製到網站或子資料夾。

示範站的網址是 `/#/users` 這種寫法,所以 IIS 不用另外設定。你自己的專案也要這樣的話:

- 路由用 `createWebHashHistory()`
- `vite.config.ts` 加上 `base: './'`

想要沒有 `#` 的網址,就要在 IIS 安裝 URL Rewrite 模組,並設定 `web.config`。

## 指令

- `npm test`:跑測試
- `npm run typecheck`:檢查型別
- `npm run build`:打包套件到 `dist/`
- `npm run build:demo`:打包示範站到 `dist-demo/`

## 參與開發

歡迎開 Issue 和 Pull Request。送出前請先跑 `npm test` 和 `npm run typecheck`。

- 先寫測試,再改程式。
- 介面文字三種語言都要補。
- 程式註解用正體中文。

## 授權

[MIT](./LICENSE)。可以免費使用、修改和商用,只要保留授權聲明。

## 致謝

- [layui-vue](https://www.layui-vue.com/):元件庫(MIT)。
- [layMenu](https://gitee.com/yuanyongqiang/lay-menu):24 組配色和外觀選項的來源(MIT),聲明在 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- [layuimini](https://github.com/zhongshaofa/layuimini):版面和選單格式的參考(MIT)。
- [黑暗執行緒](https://blog.darkthread.net/blog/novice-guide-v11/):操作導覽的概念,程式是重新寫的。
