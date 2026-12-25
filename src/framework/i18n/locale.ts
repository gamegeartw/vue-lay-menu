/** 代號和後端 Lang.*.json 的檔名一致 */
export const locales = ['zh-Hant', 'zh-Hans', 'en-US'] as const
export type LocaleId = (typeof locales)[number]

/** 一般字串,或每種語言各一份 */
export type LocalText = string | Partial<Record<LocaleId, string>>

export const localeNames: Record<LocaleId, string> = {
  'zh-Hant': '正體中文',
  'zh-Hans': '简体中文',
  'en-US': 'English',
}

export function isLocale(raw: unknown): raw is LocaleId {
  return locales.some(id => id === raw)
}

/** 照瀏覽器偏好的順序挑第一個支援的語言,都不支援就用英文 */
export function detectLocale(languages: readonly string[] = navigator.languages ?? []): LocaleId {
  for (const language of languages) {
    if (/^zh\b/i.test(language)) {
      if (/hans/i.test(language)) return 'zh-Hans'
      return /hant|tw|hk|mo/i.test(language) ? 'zh-Hant' : 'zh-Hans'
    }
    if (/^en\b/i.test(language)) return 'en-US'
  }
  return 'en-US'
}

/** 取出目前語言的文字;沒有這個語言就依序找其他語言,都沒有就是空字串 */
export function localText(raw: unknown, locale: LocaleId): string {
  if (typeof raw === 'string') return raw.trim()
  if (typeof raw === 'number') return String(raw)
  if (typeof raw !== 'object' || raw === null) return ''
  const table = raw as Record<string, unknown>
  for (const id of [locale, ...locales]) {
    const text = table[id]
    if (typeof text === 'string' && text.trim()) return text.trim()
  }
  return ''
}
