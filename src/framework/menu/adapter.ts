import { localText, type LocaleId } from '../i18n/locale'
import { messages } from '../i18n/messages'
import type { HomeInfo, MenuData, MenuNode } from './types'
import { parseMenuUrl } from './url'

type Dict = Record<string, unknown>

/**
 * 把後端給的選單整理成框架看得懂的樣子。
 * 支援 layuimini 的 homeInfo / logoInfo / menuInfo、平面的 `{ menu: [...] }`、
 * laymenu 的 mid / mname / urlType、直接給陣列,以及外面再包一層 `.data` 的情況。
 * 標題可以是字串,也可以是 `{ 'zh-Hant': '首頁', 'en-US': 'Home' }`。資料壞掉時回傳空選單,不會丟例外。
 */
export function normalizeMenu(raw: unknown, locale: LocaleId = 'zh-Hant'): MenuData {
  const source = unwrap(raw)
  const root = isDict(source) ? source : {}
  const list = Array.isArray(source) ? source : (root.menuInfo ?? root.menu)
  let nodes = toNodes(list, '', new Set(), locale)

  // layuimini 的第一層是「模組」;只有一個模組時拆掉那層外殼,少點一下
  const isModules = 'menuInfo' in root && nodes.some(n => n.children.length > 0)
  const only = isModules && nodes.length === 1 ? nodes[0] : undefined
  if (only) nodes = only.children

  const logo = isDict(root.logoInfo) ? root.logoInfo : {}
  return {
    home: toHome(root.homeInfo, nodes, locale),
    logo: { title: localText(logo.title, locale), image: safeImage(logo.image) },
    nodes,
    menuType: isModules && !only ? 'mixed' : 'left',
  }
}

function unwrap(raw: unknown): unknown {
  if (isDict(raw) && !('menu' in raw) && !('menuInfo' in raw) && 'data' in raw) return raw.data
  return raw
}

function toNodes(list: unknown, prefix: string, used: Set<string>, locale: LocaleId): MenuNode[] {
  if (!Array.isArray(list)) return []
  return list
    .filter(isDict)
    .map((item, position) => ({ item, position }))
    .sort((a, b) => order(a.item) - order(b.item) || a.position - b.position)
    .flatMap(({ item, position }) => {
      const title = localText(item.title ?? item.mname, locale)
      const url = parseMenuUrl(item.url ?? item.href)
      if (url.kind === 'blocked') {
        console.warn(`[vue-lay-menu] 選單「${title}」的網址不安全,已略過`)
        return []
      }
      const path = `${prefix}${position}`
      const external = url.kind === 'external'
      return [{
        id: uniqueId(item.id ?? item.mid, path, used),
        title,
        icon: toIcon(item.icon),
        url: url.kind === 'none' ? '' : url.url,
        target: external || item.target === '_blank' || Number(item.urlType) === 1 ? '_blank' : '_self',
        external,
        children: toNodes(item.children ?? item.child, `${path}-`, used, locale),
      } satisfies MenuNode]
    })
}

function uniqueId(raw: unknown, path: string, used: Set<string>): string {
  let id = text(raw) || `menu-${path}`
  if (used.has(id)) id = `menu-${path}`
  while (used.has(id)) id += '_'
  used.add(id)
  return id
}

function toHome(raw: unknown, nodes: MenuNode[], locale: LocaleId): HomeInfo {
  const fallback = messages[locale].home
  if (isDict(raw)) {
    const url = parseMenuUrl(raw.url ?? raw.href)
    if (url.kind === 'internal') {
      return { title: localText(raw.title, locale) || fallback, url: url.url, icon: toIcon(raw.icon) || HOME_ICON }
    }
  }
  const first = firstPage(nodes)
  return first
    ? { title: first.title, url: first.url, icon: first.icon || HOME_ICON }
    : { title: fallback, url: '/', icon: HOME_ICON }
}

const HOME_ICON = 'layui-icon layui-icon-home'

function firstPage(nodes: MenuNode[]): MenuNode | undefined {
  for (const node of nodes) {
    const hit = node.children.length
      ? firstPage(node.children)
      : node.url && node.target === '_self' ? node : undefined
    if (hit) return hit
  }
  return undefined
}

/** 只寫 layui-icon-xxx 時,自動補上 layui-icon */
function toIcon(raw: unknown): string {
  let icon = text(raw)
  // laymenu 後端給的是一段 HTML;只取 class,不把 HTML 放進畫面
  if (icon.includes('<')) {
    icon = (/class=["']([^"'<>]*)["']/.exec(icon)?.[1] ?? '').split(/\s+/).filter(x => x !== 'lay-icon').join(' ')
  }
  return /^layui-icon-\S+$/.test(icon) ? `layui-icon ${icon}` : icon
}

function safeImage(raw: unknown): string {
  const url = parseMenuUrl(raw)
  return url.kind === 'internal' || url.kind === 'external' ? url.url : ''
}

function order(item: Dict): number {
  return typeof item.index === 'number' ? item.index : 0
}

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : typeof raw === 'number' ? String(raw) : ''
}

function isDict(raw: unknown): raw is Dict {
  return typeof raw === 'object' && raw !== null && !Array.isArray(raw)
}
