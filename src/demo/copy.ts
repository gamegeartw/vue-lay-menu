import { layer } from '@layui/layui-vue'

/** 複製文字並告訴使用者結果 */
export async function copyText(content: string, text: { copied: string; failed: string }) {
  try {
    await navigator.clipboard.writeText(content)
    layer.msg(text.copied)
  } catch {
    // 沒有 HTTPS 的網站不能用剪貼簿
    layer.msg(text.failed)
  }
}
