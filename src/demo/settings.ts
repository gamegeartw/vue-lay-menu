import type { Settings } from 'vue-lay-menu'

/**
 * 外觀的預設值:要改整個網站一開始的樣子,就改這裡。
 * 使用者自己在面板改過的項目,以使用者的為準;按「恢復預設」會回到這裡的值。
 */
export const defaults: Settings = {
  colors: {
    logo: '#131519', // 左上角網站名稱的背景
    header: '#ffffff', // 最上面那一條的背景
    side: '#131519', // 左側選單的背景
    accent: '#13b980', // 選中的項目、按鈕、開關
  },
  menuType: '', // 'left' 左側、'top' 頭部、'mixed' 混合;'' 照選單資料自動決定
  tabs: true, // 標籤頁開啟
  tabIcon: false, // 標籤頁圖示
  tabRound: false, // 標籤頁圓角
  clickRefresh: false, // 點選單就重新整理已經開著的頁面(填到一半的內容會不見)
  menuRadius: false, // 選中的選單用圓角
  menuScrollbar: false, // 左側選單捲軸
  accordion: true, // 一次只展開一組子選單
  logoFixed: false, // 收合選單時 Logo 不縮小
  anim: 'down', // 換頁動畫:'none' 'fade' 'down' 'up' 'left' 'right'
}
