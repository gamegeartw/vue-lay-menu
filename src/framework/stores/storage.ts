/** 讀瀏覽器存檔;沒有、壞掉或被禁用都回傳 undefined */
export function readJson(storage: () => Storage, key: string): unknown {
  try {
    return JSON.parse(storage().getItem(key) ?? 'null') ?? undefined
  } catch {
    return undefined
  }
}

/** 寫瀏覽器存檔;存不進去就算了,不影響操作 */
export function writeJson(storage: () => Storage, key: string, value: unknown): void {
  try {
    storage().setItem(key, JSON.stringify(value))
  } catch {
    // 無痕模式或空間已滿
  }
}
