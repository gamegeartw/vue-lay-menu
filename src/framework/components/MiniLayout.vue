<script setup lang="ts">
import { LayConfigProvider } from '@layui/layui-vue'
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useText } from '../i18n'
import { layuiLocaleOf, layuiLocales } from '../i18n/layui'
import { localeNames, locales, localText } from '../i18n/locale'
import { normalizeMenu } from '../menu/adapter'
import { findById, findByPath, titlesTo, topOf } from '../menu/tree'
import type { MenuNode } from '../menu/types'
import { hasTab, tabKeyOf, tabKeyOfUrl } from '../router'
import { useAppStore } from '../stores/app'
import { useGuideStore } from '../stores/guide'
import { useTabStore } from '../stores/tabs'
import { isLight, themeVars, type SettingsDefaults } from '../theme'
import MenuSearch from './MenuSearch.vue'
import MiniGuide from './MiniGuide.vue'
import MiniMenu from './MiniMenu'
import MiniPopover from './MiniPopover.vue'
import MiniSettings from './MiniSettings.vue'
import PageView from './PageView'
import TabBar, { type TabAction } from './TabBar.vue'
import '../style.css'

const props = withDefaults(defineProps<{
  /** 後端給的選單,原封不動丟進來;還沒載入好可以先給 null */
  menu: unknown
  /** 瀏覽器存檔的前綴;同網域有多個後台時請各取一個 */
  storageKey?: string
  /** 要不要顯示選單搜尋 */
  search?: boolean
  /** 外觀的預設值,只寫想改的項目;使用者改過的以使用者為準 */
  defaults?: SettingsDefaults
}>(), { storageKey: 'vue-lay-menu', search: true })

defineSlots<{
  /** 換掉左上角的 Logo */
  logo?(props: { title: string; image: string; collapsed: boolean }): unknown
  /** 右上角,例如使用者名稱與登出 */
  'header-right'?(): unknown
  /** 頁尾;不給就不顯示 */
  footer?(): unknown
}>()

const route = useRoute()
const router = useRouter()
const app = useAppStore()
const tabs = useTabStore()
const guide = useGuideStore()
const text = useText()

const data = computed(() => normalizeMenu(props.menu, app.locale))
const selectedNode = computed(() => findByPath(data.value.nodes, route.fullPath))
const topId = ref('')
const activeTop = computed(() => findById(data.value.nodes, topId.value) ?? data.value.nodes[0])

// 手機一律用滑出的左側選單
const menuType = computed(() => (app.isMobile ? 'left' : app.settings.menuType || data.value.menuType))
const sideNodes = computed(() =>
  menuType.value === 'left' ? data.value.nodes : menuType.value === 'mixed' ? activeTop.value?.children ?? [] : [])
/** 混合選單的上方只放最上層,子項目交給左邊 */
const topNodes = computed(() =>
  menuType.value === 'top' ? data.value.nodes : data.value.nodes.map(n => ({ ...n, children: [] })))
const showSide = computed(() => sideNodes.value.length > 0 || app.isMobile)
const crumbs = computed(() => (selectedNode.value ? titlesTo(data.value.nodes, selectedNode.value.id) : [titleOf(tabKeyOf(route)) || route.path]))
const collapsed = computed(() => app.collapsed && !app.isMobile)
const logoSmall = computed(() => collapsed.value && showSide.value && !app.settings.logoFixed)

app.useStorage(props.storageKey, props.defaults)
guide.useStorage(props.storageKey)
tabs.useStorage(props.storageKey, key => hasTab(router.resolve(key)))

// ---- 路由 → 分頁與選單:網址是唯一的真相,點選單、上一頁、貼網址都走這裡 ----

watch(data, ({ home }) => {
  if (props.menu != null) tabs.setHome({ key: tabKeyOfUrl(router, home.url), title: home.title })
  // 選單晚到或換了語言,已經開著的分頁也要換標題
  for (const tab of tabs.tabs) tab.title = titleOf(tab.key) || tab.title
}, { immediate: true })

// 也要看 matched:剛打開網站時路由還沒準備好,網址卻已經是 /
watch([() => route.fullPath, () => route.matched, data, () => app.settings.tabs], () => {
  const key = tabKeyOf(route)
  if (hasTab(route)) {
    tabs.open({ key, title: titleOf(key) || route.path })
    if (!app.settings.tabs) tabs.closeOthers(key)
  } else {
    tabs.activeKey = ''
  }
  if (selectedNode.value) topId.value = topOf(data.value.nodes, selectedNode.value.id)?.id ?? ''
  app.drawerOpen = false
}, { immediate: true })

/** 選單裡的標題,沒有就用路由的 meta.title,都沒有就是空字串 */
function titleOf(key: string): string {
  if (key === tabs.homeKey) return data.value.home.title
  return findByPath(data.value.nodes, key)?.title || localText(router.resolve(key).meta.title, app.locale)
}

// ---- 使用者操作 ----

function iconOf(key: string): string {
  const icon = findByPath(data.value.nodes, key)?.icon
  return icon || (key === tabs.homeKey ? data.value.home.icon : 'layui-icon layui-icon-file')
}

async function openNode(node: MenuNode) {
  if (!node.url) return
  if (node.target === '_blank') {
    window.open(node.external ? node.url : router.resolve(node.url).href, '_blank', 'noopener')
    return
  }
  const key = tabKeyOfUrl(router, node.url)
  const opened = tabs.cacheNameOf(key) !== undefined
  if (key === tabKeyOf(route)) app.drawerOpen = false
  if (await leaveTo(key) && opened && app.settings.clickRefresh) tabs.refresh(key)
}

function selectTop(node: MenuNode) {
  // 混合選單傳回來的是沒有子項目的複製品,要拿原本的來看
  const origin = findById(data.value.nodes, node.id)
  if (menuType.value === 'mixed' && origin?.children.length) topId.value = node.id
  else openNode(node)
}

/** 先換頁成功,才准關分頁;頁面擋住離開時,填到一半的內容才不會不見 */
async function leaveTo(key: string): Promise<boolean> {
  return key === tabKeyOf(route) || !(await router.push(key))
}

async function closeTab(key: string) {
  if (key === tabs.homeKey) return
  if (key !== tabs.activeKey || await leaveTo(tabs.neighborOf(key))) tabs.close(key)
}

async function runTabAction(name: TabAction) {
  const key = tabs.activeKey
  if (name === 'refresh') tabs.refresh(key)
  else if (name === 'close') await closeTab(key)
  else if (name === 'closeOthers') tabs.closeOthers(key)
  else if (name === 'closeLeft') tabs.closeSide(key, 'left')
  else if (name === 'closeRight') tabs.closeSide(key, 'right')
  else if (tabs.homeKey && await leaveTo(tabs.homeKey)) tabs.closeAll()
}

// ---- 外觀 ----

// 變數放在 html 上,搬到 body 的彈出選單才吃得到
const settingsOpen = ref(false)
const vars = computed(() => themeVars(app.settings.colors))
const rootStyle = document.documentElement.style
watchEffect(() => Object.entries(vars.value).forEach(([name, value]) => rootStyle.setProperty(name, value)))

watchEffect(() => (document.documentElement.lang = app.locale))

const isFullscreen = ref(false)
const canFullscreen = document.fullscreenEnabled
const onFullscreenChange = () => (isFullscreen.value = !!document.fullscreenElement)

async function toggleFullscreen() {
  try {
    await (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
  } catch {
    // 瀏覽器不允許就維持原樣
  }
}

const mobileQuery = window.matchMedia?.('(max-width: 768px)')
const onMobileChange = () => {
  app.isMobile = !!mobileQuery?.matches
  app.drawerOpen = false
}

onMounted(() => {
  onMobileChange()
  mobileQuery?.addEventListener('change', onMobileChange)
  document.addEventListener('fullscreenchange', onFullscreenChange)
})
onBeforeUnmount(() => {
  mobileQuery?.removeEventListener('change', onMobileChange)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  Object.keys(vars.value).forEach(name => rootStyle.removeProperty(name))
})
</script>

<template>
  <div
    class="mini-layout"
    :class="{
      'is-collapsed': collapsed, 'is-mobile': app.isMobile, 'is-drawer-open': app.drawerOpen,
      'is-logo-fixed': app.settings.logoFixed || !showSide, 'is-tab-round': app.settings.tabRound,
      'is-menu-radius': app.settings.menuRadius, 'is-menu-scrollbar': app.settings.menuScrollbar,
    }"
    @keydown.esc="app.drawerOpen = false"
  >
    <LayConfigProvider :locale="layuiLocaleOf[app.locale]" :locales="layuiLocales">
      <header class="mini-header">
        <div v-if="!app.isMobile" class="mini-logo">
          <slot name="logo" v-bind="data.logo" :collapsed="logoSmall">
            <img v-if="data.logo.image" :src="data.logo.image" alt="">
            <span v-if="!logoSmall || !data.logo.image">{{ logoSmall ? data.logo.title.slice(0, 1) : data.logo.title }}</span>
          </slot>
        </div>
        <button
          v-if="showSide" type="button" class="mini-icon-button" :aria-label="text.toggleMenu" :title="text.toggleMenu"
          @click="app.toggleMenu()"
        >
          <i class="layui-icon" :class="collapsed || app.isMobile ? 'layui-icon-spread-left' : 'layui-icon-shrink-right'" />
        </button>
        <button type="button" class="mini-icon-button" :aria-label="text.refreshTab" :title="text.refreshTab" @click="runTabAction('refresh')">
          <i class="layui-icon layui-icon-refresh" />
        </button>
        <nav v-if="menuType === 'left'" class="mini-crumbs" :aria-label="text.position">
          <template v-for="(title, i) in crumbs" :key="i"><span v-if="i" class="mini-crumb-line">/</span><span>{{ title }}</span></template>
        </nav>
        <nav v-else class="mini-top" data-guide="top-menu" :aria-label="text.topMenu">
          <MiniMenu
            :key="menuType" horizontal :nodes="topNodes" :dark="false"
            :selected-key="menuType === 'mixed' ? activeTop?.id ?? '' : selectedNode?.id ?? ''" @select="selectTop"
          />
        </nav>
        <div class="mini-header-right">
          <MenuSearch v-if="search && !app.isMobile" data-guide="search" :nodes="data.nodes" @select="openNode" />
          <slot name="header-right" />
          <MiniPopover v-slot="{ close }" data-guide="language" :label="text.language" icon="layui-icon layui-icon-website">
            <button
              v-for="id in locales" :key="id" type="button" class="mini-popover-item" :class="{ 'is-active': id === app.locale }"
              :lang="id" :aria-pressed="id === app.locale" @click="app.locale = id; close()"
            >{{ localeNames[id] }}</button>
          </MiniPopover>
          <button
            v-if="canFullscreen" type="button" class="mini-icon-button"
            :aria-label="text.fullscreen" :title="text.fullscreen" @click="toggleFullscreen"
          >
            <i class="layui-icon" :class="isFullscreen ? 'layui-icon-screen-restore' : 'layui-icon-screen-full'" />
          </button>
          <button
            v-if="guide.page" type="button" class="mini-icon-button" data-guide="guide"
            :aria-label="text.guideReplay" :title="text.guideReplay" @click="guide.start()"
          >
            <i class="layui-icon layui-icon-help" />
          </button>
          <button type="button" class="mini-icon-button" data-guide="settings" :aria-label="text.settings" :title="text.settings" @click="settingsOpen = true">
            <i class="layui-icon layui-icon-theme" />
          </button>
        </div>
      </header>

      <div class="mini-content">
        <aside v-if="showSide" class="mini-side" data-guide="menu" :inert="app.isMobile && !app.drawerOpen">
          <template v-if="app.isMobile">
            <div class="mini-logo">
              <slot name="logo" v-bind="data.logo" :collapsed="false">
                <img v-if="data.logo.image" :src="data.logo.image" alt=""><span>{{ data.logo.title }}</span>
              </slot>
            </div>
            <MenuSearch v-if="search" :nodes="data.nodes" @select="openNode" />
          </template>
          <div class="mini-side-scroll">
            <MiniMenu
              :nodes="sideNodes" :selected-key="selectedNode?.id ?? ''" :collapsed="collapsed"
              :dark="!isLight(app.settings.colors.side)" :accordion="app.settings.accordion" @select="openNode"
            />
          </div>
        </aside>
        <div v-if="app.isMobile && app.drawerOpen" class="mini-mask" @click="app.drawerOpen = false" />

        <div class="mini-main">
          <TabBar
            v-if="app.settings.tabs" data-guide="tabs"
            :tabs="tabs.tabs" :active-key="tabs.activeKey" :home-key="tabs.homeKey"
            :icon-of="app.settings.tabIcon ? iconOf : undefined"
            @select="router.push($event)" @close="closeTab" @action="runTabAction"
          />
          <main class="mini-body" :data-anim="app.settings.anim"><PageView :keep="app.settings.tabs" /></main>
          <footer v-if="$slots.footer" class="mini-footer"><slot name="footer" /></footer>
        </div>
      </div>
      <MiniSettings v-if="settingsOpen" :auto-menu-type="data.menuType" @close="settingsOpen = false" />
      <MiniGuide v-if="guide.step" />
    </LayConfigProvider>
  </div>
</template>
