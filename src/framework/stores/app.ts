import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { detectLocale, isLocale, type LocaleId } from '../i18n/locale'
import { changedSettings, defaultSettings, readSettings, type Settings, type SettingsDefaults } from '../theme'
import { readJson, writeJson } from './storage'

export const useAppStore = defineStore('vue-lay-menu/app', () => {
  /** 專案的預設值;「恢復預設」會回到這裡 */
  let base = defaultSettings()
  const settings = ref<Settings>(defaultSettings())
  /** 目前語言;沒選過就照瀏覽器 */
  const locale = ref<LocaleId>(detectLocale())
  const collapsed = ref(false)
  const isMobile = ref(false)
  const drawerOpen = ref(false)

  /** 同一顆按鈕:桌機收合選單,手機打開滑出選單 */
  function toggleMenu() {
    if (isMobile.value) drawerOpen.value = !drawerOpen.value
    else collapsed.value = !collapsed.value
  }

  function resetSettings() {
    settings.value = readSettings(undefined, base)
  }

  /** 還原上次的外觀並開始自動存檔 */
  function useStorage(prefix: string, defaults?: SettingsDefaults) {
    if (defaults) {
      base = readSettings(defaults)
      resetSettings()
    }
    const storageKey = `${prefix}:app`
    const saved = readJson(() => localStorage, storageKey) as
      { collapsed?: unknown; settings?: unknown; locale?: unknown } | undefined
    if (typeof saved?.collapsed === 'boolean') collapsed.value = saved.collapsed
    if (isLocale(saved?.locale)) locale.value = saved.locale
    if (saved?.settings) settings.value = readSettings(saved.settings, base)
    return watch([collapsed, settings, locale], () =>
      writeJson(() => localStorage, storageKey, {
        // 只存改過的,專案日後換預設值,沒改過的項目才會跟著變
        collapsed: collapsed.value, settings: changedSettings(settings.value, base), locale: locale.value,
      }),
    { deep: true })
  }

  return { settings, locale, collapsed, isMobile, drawerOpen, toggleMenu, resetSettings, useStorage }
})
