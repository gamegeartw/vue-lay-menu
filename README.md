# vue-lay-menu

[![CI](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml/badge.svg)](https://github.com/gamegeartw/vue-lay-menu/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![layui-vue](https://img.shields.io/badge/layui--vue-2.23-16baaa)](https://www.layui-vue.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![tested with](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20正體%20%7C%20简体-ff5722)](#languages)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)](#contributing)

**English** | [正體中文](./README.zh-TW.md) | [简体中文](./README.zh-CN.md)

Give it your menu data and get a complete admin layout: side menu, top menu, and tabbed pages.
Built with Vue 3 and [layui-vue](https://www.layui-vue.com/), with a look similar to layuimini.

**[Live demo](https://gamegeartw.github.io/vue-lay-menu/)**

![Page guide](./docs/images/en-US/guide.png)

| Appearance settings | Component overview |
|---|---|
| ![Appearance settings](./docs/images/en-US/settings.png) | ![Component overview](./docs/images/en-US/components.png) |

## Features

- **Three menu types**: side, top, and mixed. Phones get a slide-out menu.
- **Tabbed pages**: unfinished input stays when you switch tabs, and open tabs survive a reload.
- **Appearance settings**: 24 color themes plus custom colors, with help text for every option.
- **Page guides**: walk people through a page the first time they open it.
- **Three languages**: Traditional Chinese, Simplified Chinese, and English, including component text.
- **Existing menus work**: reads layuimini, laymenu, and flat list formats.
- **Component overview**: layui-vue component demos on one page, with code you can copy.
- **Simple hosting**: the built demo has no `.json` files and runs from an IIS subfolder.

## Quick start

Requires Node.js 22.12 or later in the 22 series, or 24.

```bash
npm install
npm run dev
```

The menu is in `src/demo/menu.ts`. Edit it to change the menu.

Avoid putting the menu in a `.json` file, because some IIS servers block them. Use `.ts` or `.js`, or return it from your API. Changes to a `.ts` file take effect after a rebuild.

## Component overview

**All components** at the top of the demo shows the layui-vue components. You can try them, search, and view or copy the code.

- Each component has one file in `src/demo/gallery/<group>/<Component>.vue`. The demo and the code shown come from the same file.
- To add one, create the file and add a line to `src/demo/gallery/catalog.ts`.
- When a layui-vue upgrade adds components, `npm test` lists the ones without a demo.

## Use it in your project

The package is not on npm. Build a package file and install that:

```bash
npm pack        # builds first, then creates vue-lay-menu-0.1.0.tgz
# in your project
npm install /path/to/vue-lay-menu-0.1.0.tgz vue vue-router pinia @layui/layui-vue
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
  <template #header-right>User name</template>
</MiniLayout>
```

- `menu`: your menu object, imported from a `.ts` file or returned by an API. Pass `null` until it has loaded.
- `storage-key`: the name used in browser storage. Use a different one for each admin site on the same domain.
- `search`: whether to show menu search. On by default.
- `defaults`: the initial appearance. See the next section.
- Slots: `logo` (top left), `header-right` (top right), and `footer`.

## Appearance settings

The palette button at the top right opens the settings. Changes apply immediately and are saved in the browser.

- Theme: the 24 color sets from laymenu 3.2, or your own logo, header, side menu, and accent colors. Text color adjusts to match.
- Menu type: side, top, or mixed. Until the user picks one, layuimini menus with several modules use mixed and all others use side.
- Tabs: on or off, icons, rounded corners.
- Menu: refresh on click, rounded selection, scrollbar, one open submenu at a time.
- Other: fixed logo, page animation.

The ? next to each option explains what it does.

### Where to change things

| I want to | Change this |
|---|---|
| Change the initial look | Pass `defaults` to `MiniLayout` (the demo keeps it in `src/demo/settings.ts`) |
| Change a setting from code | `useAppStore().settings.tabIcon = true` |
| See what a user changed | `<storage-key>:app` in localStorage. Only changed settings are stored |
| Change the 24 themes | `presets` in `src/framework/theme.ts` |
| Change the panel options | `src/framework/components/MiniSettings.vue` |
| Change names and help text | `src/framework/i18n/messages.ts`, in all three languages |

```vue
<!-- Only list what you want to change -->
<MiniLayout :menu="menu" :defaults="{ tabIcon: true, colors: { accent: '#1e9fff' } }" />
```

- A user's own changes take priority. **Reset to default** goes back to `defaults`.
- Reload the page after editing `defaults`.
- The demo page **General → Appearance settings** lists every setting, its values, and its effect. It can also copy the current look as `defaults`.

### Add a setting

1. `src/framework/theme.ts`: add the field to `Settings`, its default to `defaultSettings`, and a check to `readSettings`.
2. `src/framework/i18n/messages.ts`: add a name and help text in all three languages. The help text key is the name plus `Hint`.
3. `src/framework/components/MiniSettings.vue`: add a line to `groups`.
4. Use `app.settings.yourSetting` in `MiniLayout.vue` or `style.css`.
5. Add a line to `src/demo/settings.ts` and `src/demo/pages/Settings.vue`. The type check or tests fail if you miss one.

## Page guides

A guide walks people through a page the first time they open it. It does not appear again, and the ? button at the top right replays it. The idea comes from the [Darkthread novice guide](https://blog.darkthread.net/blog/novice-guide-v11/) (in Chinese), rewritten for Vue without jQuery.

In the page's `<script setup>`:

```ts
import { useGuide } from 'vue-lay-menu'

const guide = useGuide('form', [
  { text: 'Welcome!' },                                    // no target: middle of the screen
  { target: '.form-name', text: 'Enter a name here' },     // points at an element
  { target: '.form-date', text: { 'zh-Hant': '選日期', 'zh-Hans': '选日期', 'en-US': 'Pick a date' } },
])
```

| Parameter | Description |
|---|---|
| First argument | A code for the guide, different for each page. Change it, for example to `form-v2`, to show an updated guide to everyone again |
| `target` | A CSS selector or a function that returns an element. Steps whose target is not visible are skipped |
| `text` | Plain text, with `\n` for a new line. Can be given in all three languages. HTML is not supported, which prevents script injection |
| `before` / `after` | Runs before the step appears and after it closes, for example to open and close a section. Can be async |
| `{ auto: false }` (third argument) | Does not play on its own. Use the ? button or `guide.start()` |
| `{ ready: () => !loading.value }` (third argument) | Waits until data has loaded |

- Each page has one guide. Put the tour of the whole site on the home page.
- Parts of the layout you can point at: `[data-guide=menu]`, `top-menu`, `tabs`, `search`, `language`, `guide`, and `settings`.
- Keyboard: ← back, → next, Esc to end.
- Seen guides are stored in `<storage-key>:guide` in localStorage. Delete it and reload to test automatic play again.
- Leaving the page partway does not count as seen. Choosing **End guide** does.

The demo page **General → Page guides** has a full example.

## Menu formats

Four formats are supported, with or without an outer `.data`:

- layuimini: `{ homeInfo, logoInfo, menuInfo: [{ title, icon, child }] }`
- Flat list: `{ menu: [{ id, title, icon, url, index }] }`, sorted by `index` when present
- laymenu: `[{ mid, mname, icon: "<i class='...'></i>", url, urlType, children }]`. Only the icon's class is used, and `urlType` 1 opens a new window
- A plain array

Each item's address is `url` or `href`, and its submenu is `children` or `child`.

- Internal addresses must match your Vue Router paths.
- External addresses (http and https) open in a new window.
- Unsafe addresses such as `javascript:` are dropped with a console warning.
- Write icons as `layui-icon-home`. `fa fa-xxx` also works if you load Font Awesome yourself.

## Languages

Traditional Chinese (`zh-Hant`), Simplified Chinese (`zh-Hans`), and English (`en-US`) are built in. The globe at the top right switches between them.
The first visit uses the browser's language, and the user's choice is remembered. Text inside `layui-vue` components changes too.

Menu titles can be written in two ways:

- One per language: `title: { 'zh-Hant': '使用者', 'zh-Hans': '用户', 'en-US': 'Users' }`. A missing language falls back to another one.
- A plain string translated by your server. Watch `useAppStore().locale` and reload the menu when it changes.

```ts
const app = useAppStore()
watch(() => app.locale, async culture => {
  menu.value = await fetchMenu(culture)   // your own API
}, { immediate: true })
```

Use `useMessages` in your own pages. The type check fails if a translation is missing:

```ts
const text = useMessages({
  'zh-Hant': { save: '儲存' },
  'zh-Hans': { save: '保存' },
  'en-US': { save: 'Save' },
})
// in the template: {{ text.save }}
```

To add a language, edit `locale.ts`, `messages.ts`, and `layui.ts` in `src/framework/i18n/`.

## Route options

- `meta.title`: the tab title for pages that are not in the menu, such as a detail page. Can be given per language.
- `meta.tab: false`: does not open a tab, for example for a 404 page.

## Good to know

- **Hiding a menu item is not access control.** Your server must still check every API call.
- iframes are not supported. Existing server-rendered pages need to be rewritten in Vue.
- Pages stay alive when you switch tabs. Use Vue's `onActivated` to reload data when a tab is shown again.

## Host on IIS

1. Run `npm run build:demo`.
2. Copy everything in `dist-demo/` to your site or a subfolder.

The demo uses addresses like `/#/users`, so IIS needs no extra setup. To do the same in your project:

- Use `createWebHashHistory()` for the router
- Add `base: './'` to `vite.config.ts`

For addresses without `#`, install the IIS URL Rewrite module and configure `web.config`.

## Commands

- `npm test`: run the tests
- `npm run typecheck`: check types
- `npm run build`: build the package into `dist/`
- `npm run build:demo`: build the demo into `dist-demo/`

## Contributing

Issues and pull requests are welcome. Run `npm test` and `npm run typecheck` before sending one.

- Write the test first, then the code.
- Add interface text in all three languages.
- Code comments are in Traditional Chinese.

## License

[MIT](./LICENSE). You can use, change, and sell software that includes it, as long as you keep the license notice.

## Credits

- [layui-vue](https://www.layui-vue.com/): component library (MIT).
- [layMenu](https://gitee.com/yuanyongqiang/lay-menu): source of the 24 color sets and the appearance options (MIT). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- [layuimini](https://github.com/zhongshaofa/layuimini): reference for the layout and menu format (MIT).
- [Darkthread](https://blog.darkthread.net/blog/novice-guide-v11/): the idea for page guides. The code was written from scratch.
