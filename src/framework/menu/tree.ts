import type { MenuNode } from './types'
import { samePath } from './url'

/** 從根走到目標的整條路,找不到就回空陣列 */
function pathTo(nodes: MenuNode[], match: (node: MenuNode) => boolean): MenuNode[] {
  for (const node of nodes) {
    if (match(node)) return [node]
    const rest = pathTo(node.children, match)
    if (rest.length) return [node, ...rest]
  }
  return []
}

export function findById(nodes: MenuNode[], id: string): MenuNode | undefined {
  return pathTo(nodes, n => n.id === id).at(-1)
}

/** 用網址找選單項目:先找連查詢字串都一樣的,再找路徑一樣的 */
export function findByPath(nodes: MenuNode[], fullPath: string): MenuNode | undefined {
  const want = split(fullPath)
  const hit = (withQuery: boolean) =>
    pathTo(nodes, n => {
      if (!n.url || n.external) return false
      const own = split(n.url)
      return samePath(own.path, want.path) && (withQuery ? own.query === want.query : !own.query)
    }).at(-1)
  return hit(true) ?? hit(false)
}

/** 所有上層的 id,由外到內,不含自己 */
export function ancestorIds(nodes: MenuNode[], id: string): string[] {
  return pathTo(nodes, n => n.id === id).slice(0, -1).map(n => n.id)
}

/** 項目最上層的那個祖先 */
export function topOf(nodes: MenuNode[], id: string): MenuNode | undefined {
  return pathTo(nodes, n => n.id === id)[0]
}

/** 從最上層到自己的標題,給麵包屑與搜尋用 */
export function titlesTo(nodes: MenuNode[], id: string): string[] {
  return pathTo(nodes, n => n.id === id).map(n => n.title)
}

/** 所有點得進去的頁面 */
export function pagesOf(nodes: MenuNode[]): MenuNode[] {
  return nodes.flatMap(n => (n.children.length ? pagesOf(n.children) : n.url ? [n] : []))
}

function split(fullPath: string): { path: string; query: string } {
  const [path = '', query = ''] = fullPath.replace(/#.*$/, '').split('?')
  return { path, query }
}
