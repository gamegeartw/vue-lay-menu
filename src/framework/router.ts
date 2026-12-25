import type { LocalText } from './i18n/locale'
import type { RouteLocation, RouteLocationNormalizedLoaded, Router } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** 選單裡找不到這一頁時,用這個當分頁標題;可以每種語言各給一份 */
    title?: LocalText
    /** 設成 false 就不開分頁,例如 404 */
    tab?: boolean
  }
}

/** 路由對應的分頁 key:路徑加查詢字串,不含 # 後面 */
export function tabKeyOf(route: Pick<RouteLocation, 'fullPath'>): string {
  return route.fullPath.replace(/#.*$/, '')
}

/** 這個路由要不要開分頁 */
export function hasTab(route: Pick<RouteLocationNormalizedLoaded, 'matched' | 'meta'>): boolean {
  return route.matched.length > 0 && route.meta.tab !== false
}

/** 把選單網址換成分頁 key;遇到固定的轉址會跟過去,例如 `/` 轉到 `/Main` */
export function tabKeyOfUrl(router: Router, url: string): string {
  const route = router.resolve(url)
  const redirect = route.matched.at(-1)?.redirect
  return tabKeyOf(redirect && typeof redirect !== 'function' ? router.resolve(redirect) : route)
}
