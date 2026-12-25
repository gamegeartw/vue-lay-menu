/** 整理好的選單項目,框架內部只認得這一種格式 */
export interface MenuNode {
  /** 一律是字串,因為 lay-menu 只收字串 */
  id: string
  title: string
  /** 圖示的 CSS class,例如 `layui-icon layui-icon-home` */
  icon: string
  /** 空字串代表只是資料夾,點了不換頁 */
  url: string
  target: '_self' | '_blank'
  /** 是否為外部網址(一律另開視窗) */
  external: boolean
  children: MenuNode[]
}

export interface HomeInfo {
  title: string
  url: string
  icon: string
}

export interface LogoInfo {
  title: string
  image: string
}

export interface MenuData {
  home: HomeInfo
  logo: LogoInfo
  /** 整棵選單樹 */
  nodes: MenuNode[]
  /** 使用者沒選過選單類型時用哪一種:layuimini 有多個模組就用混合,其他放左側 */
  menuType: 'left' | 'mixed'
}
