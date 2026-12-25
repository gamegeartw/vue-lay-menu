import { computed, type ComputedRef } from 'vue'
import { useAppStore } from '../stores/app'
import type { LocaleId } from './locale'
import { messages, type Messages } from './messages'

/** 給每種語言一份文字,回傳目前語言的那一份;頁面也可以拿來用 */
export function useMessages<T extends object>(table: Record<LocaleId, T>): ComputedRef<T> {
  const app = useAppStore()
  return computed(() => table[app.locale])
}

/** 框架自己的介面文字 */
export const useText = (): ComputedRef<Messages> => useMessages(messages)
