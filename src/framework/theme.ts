/** 使用者能調的四個顏色,其他顏色(文字、滑過、選中)都由這四個推算 */
export interface ThemeColors {
  logo: string
  header: string
  side: string
  accent: string
}

/** 空字串代表照選單資料自動決定 */
export type MenuType = '' | 'left' | 'top' | 'mixed'
export type PageAnim = 'none' | 'fade' | 'down' | 'up' | 'left' | 'right'

export interface Settings {
  colors: ThemeColors
  menuType: MenuType
  /** 標籤頁開啟 */
  tabs: boolean
  /** 標籤頁圖示 */
  tabIcon: boolean
  /** 標籤頁圓角 */
  tabRound: boolean
  /** 點擊選單就重新整理 */
  clickRefresh: boolean
  /** 選中的選單用圓角 */
  menuRadius: boolean
  /** 左側選單捲軸 */
  menuScrollbar: boolean
  /** 展開一組時,關閉其他組 */
  accordion: boolean
  /** Logo 固定,不跟著選單縮小 */
  logoFixed: boolean
  anim: PageAnim
}

const c = (logo: string, header: string, side: string, accent: string): ThemeColors =>
  ({ logo: `#${logo}`, header: `#${header}`, side: `#${side}`, accent: `#${accent}` })

/** 沿用 laymenu 3.2 的 24 組配色,順序也一樣 */
export const presets: ThemeColors[] = [
  c('131519', 'ffffff', '131519', '13b980'),
  c('03152a', 'ffffff', '03152a', '3b91ff'),
  c('2a1103', 'ffffff', '2a1103', 'dd540a'),
  c('360314', 'ffffff', '360314', 'd71556'),
  c('131519', '131519', 'ffffff', '13b980'),
  c('03152a', '03152a', 'ffffff', '3b91ff'),
  c('2a1103', '2a1103', 'ffffff', 'dd540a'),
  c('360314', '360314', 'ffffff', 'd71556'),
  c('3b91ff', '3b91ff', 'ffffff', '3b91ff'),
  c('20a391', '20a391', 'ffffff', '20a391'),
  c('e16421', 'e16421', 'ffffff', 'e16421'),
  c('ff6d99', 'ff6d99', 'ffffff', 'ff6d99'),
  c('3b91ff', '3b91ff', '131519', '3b91ff'),
  c('20a391', '20a391', '131519', '20a391'),
  c('b53332', 'b53332', '131519', 'b53332'),
  c('ff6d99', 'ff6d99', '131519', 'ff6d99'),
  c('131519', '262c38', '131519', '13b980'),
  c('e16421', 'e16421', '131519', 'e16421'),
  c('131519', '3b91ff', '131519', '3b91ff'),
  c('131519', '20a391', '131519', '20a391'),
  c('131519', 'b53332', '131519', 'b53332'),
  c('131519', 'ff6d99', '131519', 'ff6d99'),
  c('131519', 'e16421', '131519', 'e16421'),
  c('ffffff', 'ffffff', 'ffffff', '13b980'),
]

export const defaultSettings = (): Settings => ({
  colors: { ...presets[0]! },
  menuType: '',
  tabs: true,
  tabIcon: false,
  tabRound: false,
  clickRefresh: false,
  menuRadius: false,
  menuScrollbar: false,
  accordion: true,
  logoFixed: false,
  anim: 'down',
})

/** 專案自己的預設值,只寫想改的項目就好 */
export type SettingsDefaults = Partial<Omit<Settings, 'colors'>> & { colors?: Partial<ThemeColors> }

/** 和預設值不同的項目,也就是使用者真的改過的 */
export function changedSettings(now: Settings, base: Settings): Record<string, unknown> {
  const diff = (a: object, b: object) => Object.fromEntries(Object.entries(a).filter(([k, v]) => v !== (b as Record<string, unknown>)[k]))
  const { colors: nowColors, ...nowRest } = now
  const colors = diff(nowColors, base.colors)
  return { ...diff(nowRest, base), ...(Object.keys(colors).length ? { colors } : {}) }
}

/** 逐項檢查設定,沒寫或不合格的用 base */
export function readSettings(raw: unknown, base = defaultSettings()): Settings {
  const saved = asDict(raw)
  const result: Settings = { ...base, colors: { ...base.colors } }
  const colors = asDict(saved.colors)
  for (const key of ['logo', 'header', 'side', 'accent'] as const) {
    const value = colors[key]
    if (typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)) result.colors[key] = value.toLowerCase()
  }
  for (const key of [
    'tabs', 'tabIcon', 'tabRound', 'clickRefresh', 'menuRadius', 'menuScrollbar', 'accordion', 'logoFixed',
  ] as const) {
    const value = saved[key]
    if (typeof value === 'boolean') result[key] = value
  }
  const menuType = (['left', 'top', 'mixed'] as const).find(x => x === saved.menuType)
  if (menuType) result.menuType = menuType
  const anim = (['none', 'fade', 'down', 'up', 'left', 'right'] as const).find(x => x === saved.anim)
  if (anim) result.anim = anim
  return result
}

/** 這個底色算不算淺色(淺色要配深色字) */
export function isLight(hex: string): boolean {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
  return (r * 299 + g * 587 + b * 114) / 1000 > 175
}

/** 由四個顏色推算出所有 CSS 變數 */
export function themeVars({ logo, header, side, accent }: ThemeColors): Record<string, string> {
  const textOn = (bg: string) => (isLight(bg) ? '#333333' : '#ffffff')
  const hoverOn = (bg: string) => (isLight(bg) ? '#0000000d' : '#ffffff26')
  const lightSide = isLight(side)
  return {
    '--global-primary-color': accent,
    '--global-checked-color': accent,
    '--mini-accent-text': textOn(accent),
    '--mini-logo-bg': logo,
    '--mini-logo-text': textOn(logo),
    '--mini-header-bg': header,
    '--mini-header-text': textOn(header),
    '--mini-header-hover': hoverOn(header),
    '--mini-header-border': isLight(header) ? '#eeeeee' : header,
    '--mini-side-bg': side,
    '--mini-side-text': lightSide ? '#333333' : '#ffffffcc',
    '--mini-side-hover': hoverOn(side),
    '--mini-side-child': lightSide ? '#bfbfbf1a' : '#0000004d',
    '--mini-active-bg': lightSide ? `${accent}1a` : accent,
    '--mini-active-text': lightSide ? accent : textOn(accent),
    '--mini-active-line': lightSide ? accent : 'transparent',
  }
}

function asDict(raw: unknown): Record<string, unknown> {
  return typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {}
}
