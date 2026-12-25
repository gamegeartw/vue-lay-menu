<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useText } from '../i18n'
import type { Messages } from '../i18n/messages'
import { useAppStore } from '../stores/app'
import { presets, type PageAnim, type Settings, type ThemeColors } from '../theme'
import MiniHelp from './MiniHelp.vue'

/** 右邊滑出的外觀設定 */
const props = defineProps<{ autoMenuType: 'left' | 'mixed' }>()
const emit = defineEmits<{ close: [] }>()
const app = useAppStore()
const text = useText()
type TextKey = keyof Messages
/** 有配說明(xxxHint)的文字;漏寫說明,型別檢查就不會過 */
type Label = { [K in TextKey]: `${K}Hint` extends TextKey ? K : never }[TextKey]
const hint = (label: Label) => text.value[`${label}Hint` as const]

const menuType = computed({
  get: () => app.settings.menuType || props.autoMenuType,
  set: value => (app.settings.menuType = value),
})

const colorNames: { key: keyof ThemeColors; label: Label }[] = [
  { key: 'logo', label: 'colorLogo' },
  { key: 'header', label: 'colorHeader' },
  { key: 'side', label: 'colorSide' },
  { key: 'accent', label: 'colorAccent' },
]
const menuTypes: { value: string; label: Label }[] = [
  { value: 'left', label: 'menuLeft' },
  { value: 'top', label: 'menuTop' },
  { value: 'mixed', label: 'menuMixed' },
]
type SwitchKey = { [K in keyof Settings]: Settings[K] extends boolean ? K : never }[keyof Settings]
const groups: { title: TextKey; items: { key: SwitchKey; label: Label }[] }[] = [
  { title: 'tabGroup', items: [
    { key: 'tabs', label: 'tabs' },
    { key: 'tabIcon', label: 'tabIcon' },
    { key: 'tabRound', label: 'tabRound' },
  ] },
  { title: 'menuGroup', items: [
    { key: 'clickRefresh', label: 'clickRefresh' },
    { key: 'menuRadius', label: 'menuRadius' },
    { key: 'menuScrollbar', label: 'menuScrollbar' },
    { key: 'accordion', label: 'accordion' },
  ] },
  { title: 'otherGroup', items: [{ key: 'logoFixed', label: 'logoFixed' }] },
]
const anims: { value: PageAnim; label: TextKey }[] = [
  { value: 'none', label: 'animNone' },
  { value: 'fade', label: 'animFade' },
  { value: 'down', label: 'animDown' },
  { value: 'up', label: 'animUp' },
  { value: 'left', label: 'animLeft' },
  { value: 'right', label: 'animRight' },
]

const isCurrent = (p: ThemeColors) => colorNames.every(({ key }) => p[key] === app.settings.colors[key])

const id = useId()
const panel = ref<HTMLElement>()
let opener: Element | null = null
onMounted(() => {
  opener = document.activeElement
  panel.value?.focus()
})
onBeforeUnmount(() => (opener as HTMLElement | null)?.focus?.())
</script>

<template>
  <div class="mini-settings-mask" @click="emit('close')" />
  <section ref="panel" class="mini-settings" role="dialog" :aria-label="text.settings" tabindex="-1" @keydown.esc.stop="emit('close')">
    <h2>{{ text.theme }}<MiniHelp :tip="text.themeHint" /></h2>
    <div class="mini-themes">
      <button
        v-for="(p, i) in presets" :key="i" type="button" class="mini-theme" :class="{ 'is-active': isCurrent(p) }"
        :aria-label="`${text.themeItem} ${i + 1}`" :aria-pressed="isCurrent(p)" @click="app.settings.colors = { ...p }"
      >
        <span :style="{ background: p.logo }" /><span :style="{ background: p.header }" />
        <span :style="{ background: p.side }" /><span><i :style="{ background: p.accent }" /></span>
      </button>
    </div>

    <h2>{{ text.customColor }}</h2>
    <div v-for="item in colorNames" :key="item.key" class="mini-row">
      <label :for="`${id}-${item.key}`">{{ text[item.label] }}</label><MiniHelp :tip="hint(item.label)" />
      <input :id="`${id}-${item.key}`" v-model="app.settings.colors[item.key]" type="color">
    </div>

    <h2>{{ text.menuType }}<MiniHelp :tip="text.menuTypeHint" /></h2>
    <div v-for="item in menuTypes" :key="item.value" class="mini-row">
      <label :for="`${id}-${item.value}`">{{ text[item.label] }}</label><MiniHelp :tip="hint(item.label)" />
      <input :id="`${id}-${item.value}`" v-model="menuType" type="radio" name="mini-menu-type" :value="item.value">
    </div>

    <template v-for="group in groups" :key="group.title">
      <h2>{{ text[group.title] }}</h2>
      <div v-for="item in group.items" :key="item.key" class="mini-row">
        <label :for="`${id}-${item.key}`">{{ text[item.label] }}</label><MiniHelp :tip="hint(item.label)" />
        <input :id="`${id}-${item.key}`" v-model="app.settings[item.key]" type="checkbox" role="switch" class="mini-switch">
      </div>
    </template>

    <h2>{{ text.anim }}<MiniHelp :tip="text.animHint" /></h2>
    <select v-model="app.settings.anim" :aria-label="text.anim">
      <option v-for="item in anims" :key="item.value" :value="item.value">{{ text[item.label] }}</option>
    </select>

    <p class="mini-settings-note">{{ text.savedNote }}</p>
    <div class="mini-settings-foot">
      <button type="button" @click="app.resetSettings()">{{ text.reset }}</button>
      <button type="button" @click="emit('close')">{{ text.close }}</button>
    </div>
  </section>
</template>
