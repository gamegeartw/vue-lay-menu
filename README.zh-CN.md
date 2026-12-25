# vue-lay-menu

[![CI](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml/badge.svg)](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![layui-vue](https://img.shields.io/badge/layui--vue-2.23-16baaa)](https://www.layui-vue.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![tested with](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20正體%20%7C%20简体-ff5722)](#多语言)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)](#参与开发)

[English](./README.md) | [正體中文](./README.zh-TW.md) | **简体中文**

给它一份菜单数据,就能生成整个后台外壳:左侧菜单、顶部菜单、中间多标签页。
基于 Vue 3 和 [layui-vue](https://www.layui-vue.com/),外观类似 layuimini。

**[在线示例](https://gamegeartw.github.io/vue-lay-menu/)**

![操作导览](./docs/images/zh-Hans/guide.png)

| 外观设置 | 组件总览 |
|---|---|
| ![外观设置](./docs/images/zh-Hans/settings.png) | ![组件总览](./docs/images/zh-Hans/components.png) |

## 特性

- **三种菜单**:左侧、头部、混合,手机上自动变成滑出菜单。
- **多标签页**:来回切换,填到一半的内容还在;刷新后标签页也还在。
- **换外观**:24 组配色,也能自己选颜色,每一项都有说明。
- **操作导览**:第一次打开页面,一步一步指给用户看。
- **三种语言**:繁体中文、简体中文、英文,组件文字一起切换。
- **旧菜单直接用**:支持 layuimini、laymenu 和扁平列表格式。
- **组件总览**:layui-vue 的组件示例放在同一页,代码可以复制。
- **易部署**:示例站打包后没有 `.json` 文件,放在 IIS 子目录也能用。

## 先看效果

需要 Node.js 22.12 以上(或 24)。

```bash
npm install
npm run dev
```

菜单在 `src/demo/menu.ts`,修改它就会更换菜单。

菜单不要放成 `.json` 文件:有些 IIS 会拦截,请写成 `.ts` / `.js`,或由后端 API 提供。改了 `.ts` 要重新打包才会生效。

## 组件总览

示例站顶部的“组件总览”放了 layui-vue 的组件,可以直接操作、搜索、查看和复制代码。

- 每个组件一个文件,放在 `src/demo/gallery/分类/组件.vue`;页面和代码读取同一个文件。
- 要新增:添加文件,再到 `src/demo/gallery/catalog.ts` 加一行名称。
- layui-vue 升级后多了新组件,`npm test` 会列出还没有示例的。

## 用在别的项目

这个包没有发布到 npm,先打包成文件再安装:

```bash
npm pack        # 会先自动构建,生成 vue-lay-menu-0.1.0.tgz
# 到你的项目里
npm install /路径/vue-lay-menu-0.1.0.tgz vue vue-router pinia @layui/layui-vue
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
  <template #header-right>用户名</template>
</MiniLayout>
```

- `menu`:菜单对象直接传进来(`.ts` 导入或 API 返回都可以),还没加载好先给 `null`。
- `storage-key`:浏览器存储的名字,同域名有多个后台时请各取一个。
- `search`:是否显示菜单搜索,默认显示。
- `defaults`:外观的默认值,见下一节。
- 插槽:`logo`(左上角)、`header-right`(右上角)、`footer`(页脚)。

## 用户可以自己调整的外观

点右上角的调色盘,修改后马上生效,也会记在浏览器里:

- 主题风格:24 组现成配色,和 laymenu 3.2 一样;也能自己选 Logo、头部、左侧菜单、主题色。文字颜色会自动搭配。
- 菜单类型:左侧、头部、混合。用户没选过时,layuimini 的多模块菜单用混合,其他用左侧。
- 标签页:开关、图标、圆角。
- 菜单:点击刷新、选中圆角、滚动条、一次只展开一组。
- 其他:Logo 固定、换页动画。

每一项旁边的“?”有说明。

### 开发者要改,改哪里

| 想做的事 | 改这里 |
|---|---|
| 改网站一开始的样子 | 传 `defaults` 给 `MiniLayout`(示例站写在 `src/demo/settings.ts`) |
| 用代码改当前的设置 | `useAppStore().settings.tabIcon = true` |
| 看用户改了什么 | 浏览器 localStorage 的 `<storage-key>:app`,只存改过的项目 |
| 改 24 组主题 | `src/framework/theme.ts` 的 `presets` |
| 改面板的项目 | `src/framework/components/MiniSettings.vue` |
| 改名称和“?”的说明 | `src/framework/i18n/messages.ts`,三种语言都要改 |

```vue
<!-- 只写想改的项目,其他用框架的 -->
<MiniLayout :menu="menu" :defaults="{ tabIcon: true, colors: { accent: '#1e9fff' } }" />
```

- 用户自己改过的项目优先;点“恢复默认”会回到 `defaults`。
- 改完 `defaults` 要按 F5 才看得到。
- 全部的设置名、可以填的值和效果,在示例站“常规管理 → 外观设置说明”。那一页也能把当前的样子复制成 `defaults`。

### 要新增一个设置

1. `src/framework/theme.ts`:`Settings` 加字段、`defaultSettings` 加默认值、`readSettings` 加检查。
2. `src/framework/i18n/messages.ts`:三种语言各加名称和说明(说明的名字是“名称 + `Hint`”)。
3. `src/framework/components/MiniSettings.vue`:在 `groups` 加一行。
4. 在 `MiniLayout.vue` 或 `style.css` 用 `app.settings.新设置` 做出效果。
5. 示例站的 `src/demo/settings.ts` 和 `src/demo/pages/Settings.vue` 各补一行;漏了类型检查或测试会提醒。

## 操作导览(新手提示)

第一次打开页面时,一步一步指给用户看。看过就不再出现,右上角的“?”可以重看。概念参考黑暗執行緒的[“新手提示”工具](https://blog.darkthread.net/blog/novice-guide-v11/),改写成 Vue 版,不需要 jQuery。

在页面的 `<script setup>` 里写:

```ts
import { useGuide } from 'vue-lay-menu'

const guide = useGuide('form', [
  { text: '欢迎!' },                                  // 没有 target:显示在屏幕中间
  { target: '.form-name', text: '在这里填名称' },      // 指着某个元素
  { target: '.form-date', text: { 'zh-Hant': '選日期', 'zh-Hans': '选日期', 'en-US': 'Pick a date' } },
])
```

| 参数 | 说明 |
|---|---|
| 第 1 个 | 导览的代号,每页不同。内容大改、想让大家再看一次,就换代号,例如 `form-v2` |
| `target` | CSS 选择器,或返回元素的函数。页面上找不到或看不到就跳过 |
| `text` | 纯文本,`\n` 换行;可以三种语言各一份。不支持 HTML,避免被注入恶意代码 |
| `before` / `after` | 显示前、离开后要做的事,例如先展开某一区再收回去;可以是 async |
| `{ auto: false }`(第 3 个) | 不自动播放,只能点“?”或调用 `guide.start()` |
| `{ ready: () => !loading.value }`(第 3 个) | 等数据加载完才播 |

- 一页一份导览;整个网站的介绍写在首页。
- 外框的位置可以直接指:`[data-guide=menu]`、`top-menu`、`tabs`、`search`、`language`、`guide`、`settings`。
- 键盘:← 上一条、→ 下一条、Esc 结束。
- 看过的代号存在浏览器 localStorage 的 `<storage-key>:guide`;测试时删掉它再按 F5,就会重新自动播放。
- 看到一半就换页不算看过;点“结束导览”算看过。

完整示例见示例站“常规管理 → 操作导览说明”。

## 菜单格式

支持四种,外面多包一层 `.data` 也没关系:

- layuimini:`{ homeInfo, logoInfo, menuInfo: [{ title, icon, child }] }`
- 扁平列表:`{ menu: [{ id, title, icon, url, index }] }`,有 `index` 就按它排序
- laymenu:`[{ mid, mname, icon: "<i class='...'></i>", url, urlType, children }]`,图标只取 class;`urlType` 是 1 就打开新窗口
- 直接给数组

每一项的网址写 `url` 或 `href`,子菜单写 `children` 或 `child`。

- 站内网址要和 Vue Router 的路径一样。
- 外部网址(http、https)会打开新窗口。
- `javascript:` 这类危险网址会被丢弃,并在控制台留下警告。
- 图标写 `layui-icon-home` 就好。写 `fa fa-xxx` 也可以,但要自己加载 Font Awesome。

## 多语言

内置繁体中文(`zh-Hant`)、简体中文(`zh-Hans`)、英文(`en-US`),点右上角的地球切换。
第一次打开会按浏览器的语言,之后记住用户选的。`layui-vue` 组件的文字也会一起切换。

菜单标题有两种写法:

- 每种语言各一份:`title: { 'zh-Hant': '使用者', 'zh-Hans': '用户', 'en-US': 'Users' }`,缺的语言会用其他语言代替。
- 只给普通字符串,由后端翻译:监听 `useAppStore().locale`,一变就重新获取菜单。

```ts
const app = useAppStore()
watch(() => app.locale, async culture => {
  menu.value = await fetchMenu(culture)   // 换成你自己的 API
}, { immediate: true })
```

自己的页面用 `useMessages`,少翻一句类型检查就会拦下来:

```ts
const text = useMessages({
  'zh-Hant': { save: '儲存' },
  'zh-Hans': { save: '保存' },
  'en-US': { save: 'Save' },
})
// 模板里写 {{ text.save }}
```

要加新语言,改 `src/framework/i18n/` 里的 `locale.ts`、`messages.ts` 和 `layui.ts`。

## 路由可以加的设置

- `meta.title`:菜单里没有的页面(例如详情页),用它当标签页标题,也可以每种语言各给一份。
- `meta.tab: false`:不开标签页,例如 404。

## 注意事项

- **隐藏菜单不等于有权限**,后端每个 API 还是要自己检查。
- 不支持 iframe,旧的服务端页面要改写成 Vue。
- 标签页切走时页面还活着,想在切回来时重新获取数据,请用 Vue 的 `onActivated`。

## 部署到 IIS

1. 执行 `npm run build:demo`。
2. 把 `dist-demo/` 里面的文件全部复制到网站或子目录。

示例站的网址是 `/#/users` 这种写法,所以 IIS 不用另外设置。你自己的项目也要这样的话:

- 路由用 `createWebHashHistory()`
- `vite.config.ts` 加上 `base: './'`

想要没有 `#` 的网址,就要在 IIS 安装 URL Rewrite 模块,并设置 `web.config`。

## 命令

- `npm test`:运行测试
- `npm run typecheck`:检查类型
- `npm run build`:构建包到 `dist/`
- `npm run build:demo`:构建示例站到 `dist-demo/`

## 参与开发

欢迎提 Issue 和 Pull Request。提交前请先运行 `npm test` 和 `npm run typecheck`。

- 先写测试,再改代码。
- 界面文字三种语言都要补。
- 代码注释用繁体中文。

## 许可证

[MIT](./LICENSE)。可以免费使用、修改和商用,只要保留许可声明。

## 致谢

- [layui-vue](https://www.layui-vue.com/):组件库(MIT)。
- [layMenu](https://gitee.com/yuanyongqiang/lay-menu):24 组配色和外观选项的来源(MIT),声明在 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- [layuimini](https://github.com/zhongshaofa/layuimini):版面和菜单格式的参考(MIT)。
- [黑暗執行緒](https://blog.darkthread.net/blog/novice-guide-v11/):操作导览的概念,代码是重新写的。
