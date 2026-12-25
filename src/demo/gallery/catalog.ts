import type { Component } from 'vue'
import type { LocaleId } from 'vue-lay-menu'

type Names = Record<LocaleId, string>
const names = (hant: string, hans: string, en: string): Names => ({ 'zh-Hant': hant, 'zh-Hans': hans, 'en-US': en })

export const groups = [
  { id: 'general', title: names('通用', '通用', 'General') },
  { id: 'layout', title: names('佈局', '布局', 'Layout') },
  { id: 'nav', title: names('導航', '导航', 'Navigation') },
  { id: 'form', title: names('表單', '表单', 'Form') },
  { id: 'display', title: names('展示', '展示', 'Display') },
  { id: 'assist', title: names('輔助', '辅助', 'Feedback and helpers') },
]

/** 檔案位置(分類/元件)、正體名稱、簡體名稱;排列順序就是畫面順序 */
const list: [path: string, hant: string, hans: string][] = [
  ['general/Button', '按鈕', '按钮'],
  ['general/ButtonGroup', '按鈕群組', '按钮组'],
  ['general/Icon', '圖示', '图标'],
  ['general/Loading', '載入', '加载'],
  ['general/Transition', '過渡動畫', '过渡'],
  ['general/Fullscreen', '全螢幕', '全屏'],
  ['general/Ripple', '波紋', '波纹'],
  ['layout/Layout', '版面', '布局'],
  ['layout/Container', '容器', '容器'],
  ['layout/Grid', '柵格', '栅格'],
  ['layout/Panel', '面板', '面板'],
  ['layout/Card', '卡片', '卡片'],
  ['layout/Skeleton', '骨架', '骨架'],
  ['layout/Space', '間距', '间距'],
  ['layout/SplitPanel', '分割面板', '分割面板'],
  ['nav/Menu', '選單', '菜单'],
  ['nav/Breadcrumb', '麵包屑', '面包屑'],
  ['nav/PageHeader', '頁首', '页头'],
  ['nav/Tab', '頁籤', '选项卡'],
  ['nav/Dropdown', '下拉選單', '下拉菜单'],
  ['nav/Backtop', '回到頂部', '返回顶部'],
  ['form/Input', '輸入框', '输入框'],
  ['form/InputNumber', '數字輸入框', '数字输入框'],
  ['form/Textarea', '多行文字', '文本域'],
  ['form/Select', '下拉選擇', '下拉选择'],
  ['form/TreeSelect', '下拉樹', '下拉树'],
  ['form/Cascader', '級聯選擇', '级联选择器'],
  ['form/Autocomplete', '自動完成', '自动完成'],
  ['form/TagInput', '標籤輸入框', '标签输入框'],
  ['form/Checkbox', '核取方塊', '复选框'],
  ['form/Radio', '單選框', '单选框'],
  ['form/RadioButton', '單選按鈕', '单选按钮'],
  ['form/Segmented', '分段器', '分段器'],
  ['form/Checkcard', '多選卡片', '多选卡片'],
  ['form/Switch', '開關', '开关'],
  ['form/DatePicker', '日期選擇器', '日期选择器'],
  ['form/TimeSelect', '時間點選擇', '时间点选择'],
  ['form/ColorPicker', '顏色選擇器', '颜色选择器'],
  ['form/IconPicker', '圖示選擇器', '图标选择器'],
  ['form/Rate', '評分', '评分'],
  ['form/Slider', '滑桿', '滑块'],
  ['form/Upload', '檔案上傳', '文件上传'],
  ['form/Form', '表單', '表单'],
  ['display/Table', '表格', '表格'],
  ['display/Page', '分頁', '分页'],
  ['display/Tree', '樹', '树'],
  ['display/Transfer', '穿梭框', '穿梭框'],
  ['display/Descriptions', '描述列表', '描述列表'],
  ['display/Timeline', '時間軸', '时间线'],
  ['display/Collapse', '折疊面板', '折叠面板'],
  ['display/Carousel', '輪播', '轮播'],
  ['display/Progress', '進度條', '进度'],
  ['display/Avatar', '頭像', '头像'],
  ['display/CountUp', '數字捲動', '数字滚动'],
  ['display/Empty', '空狀態', '空状态'],
  ['display/Badge', '徽章', '徽章'],
  ['display/Tag', '標籤', '标签'],
  ['display/Qrcode', 'QR Code', '二维码'],
  ['display/Barcode', '條碼', '条形码'],
  ['assist/Layer', '彈層', '弹层'],
  ['assist/Drawer', '抽屜', '抽屉'],
  ['assist/Tooltip', '文字提示', '文字提示'],
  ['assist/Popconfirm', '確認提示', '确认提示'],
  ['assist/NoticeBar', '公告列', '通告栏'],
  ['assist/Step', '步驟條', '步骤条'],
  ['assist/Result', '結果', '结果'],
  ['assist/Exception', '異常', '异常'],
  ['assist/Quote', '引用', '引用'],
  ['assist/Line', '分隔線', '分割线'],
  ['assist/Field', '欄位集', '字段'],
  ['assist/Scroll', '虛擬捲軸', '虚拟滚动'],
  ['assist/Affix', '固釘', '固钉'],
  ['assist/Watermark', '浮水印', '水印'],
]

const views = import.meta.glob<Component>('./*/*.vue', { eager: true, import: 'default' })
// 畫面和程式碼讀同一個檔案,看到的一定是正在跑的那份
const codes = import.meta.glob<string>('./*/*.vue', { eager: true, query: '?raw', import: 'default' })

export const demos = list.map(([path, hant, hans]) => {
  const [group = '', name = ''] = path.split('/')
  const file = `./${path}.vue`
  return { group, name, title: names(hant, hans, name), view: views[file]!, code: codes[file]! }
})
