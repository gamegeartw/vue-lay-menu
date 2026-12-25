export type ParsedUrl =
  | { kind: 'internal' | 'external'; url: string }
  | { kind: 'none' }
  | { kind: 'blocked' }

const 假網域 = 'https://internal.invalid'

/** 檢查選單網址:只放行站內路徑與 http(s),其餘(例如 javascript:)一律擋掉 */
export function parseMenuUrl(raw: unknown): ParsedUrl {
  const text = typeof raw === 'string' ? raw.trim().replace(/^~\//, '/') : ''
  if (!text || text === '#') return { kind: 'none' }
  try {
    const url = new URL(text, 假網域)
    if (url.origin === 假網域) {
      // 保留中文原樣,網址列與分頁比較好讀
      return { kind: 'internal', url: safeDecode(url.pathname) + url.search + url.hash }
    }
    if (url.protocol === 'http:' || url.protocol === 'https:') return { kind: 'external', url: url.href }
  } catch {
    // 解析失敗就當成不安全
  }
  return { kind: 'blocked' }
}

/** 比較兩個路徑是否相同,不管中文有沒有編碼、結尾有沒有斜線 */
export function samePath(a: string, b: string): boolean {
  return tidy(a) === tidy(b)
}

function tidy(path: string): string {
  return safeDecode(path).replace(/(.)\/+$/, '$1')
}

function safeDecode(text: string): string {
  try {
    return decodeURI(text)
  } catch {
    return text
  }
}
