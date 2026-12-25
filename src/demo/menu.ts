/** 示範站的選單。IIS 會擋 .json 檔,所以寫成 .ts,打包時直接包進程式裡 */
export const menu = {
  homeInfo: {
    title: { 'zh-Hant': '首頁', 'zh-Hans': '首页', 'en-US': 'Home' },
    icon: 'layui-icon-home',
    href: '/',
  },
  logoInfo: { title: 'VUE LayMenu' },
  menuInfo: [
    {
      title: { 'zh-Hant': '常規管理', 'zh-Hans': '常规管理', 'en-US': 'General' },
      icon: 'layui-icon-app',
      child: [
        {
          title: { 'zh-Hant': '首頁', 'zh-Hans': '首页', 'en-US': 'Home' },
          icon: 'layui-icon-home',
          href: '/',
        },
        {
          title: { 'zh-Hant': '系統管理', 'zh-Hans': '系统管理', 'en-US': 'System' },
          icon: 'layui-icon-set',
          child: [
            {
              title: { 'zh-Hant': '使用者', 'zh-Hans': '用户', 'en-US': 'Users' },
              href: '/users',
            },
            {
              title: { 'zh-Hant': '進階設定', 'zh-Hans': '高级设置', 'en-US': 'Advanced' },
              child: [
                {
                  title: { 'zh-Hant': '第三層頁面', 'zh-Hans': '第三层页面', 'en-US': 'Third level page' },
                  href: '/deep',
                },
              ],
            },
          ],
        },
        {
          title: { 'zh-Hant': '工具', 'zh-Hans': '工具', 'en-US': 'Tools' },
          icon: 'layui-icon-util',
          child: [
            {
              title: { 'zh-Hant': '表單', 'zh-Hans': '表单', 'en-US': 'Form' },
              href: '/form',
            },
          ],
        },
        {
          title: { 'zh-Hant': '外觀設定說明', 'zh-Hans': '外观设置说明', 'en-US': 'Appearance settings' },
          icon: 'layui-icon-theme',
          href: '/settings',
        },
        {
          title: { 'zh-Hant': '操作導覽說明', 'zh-Hans': '操作导览说明', 'en-US': 'Page guides' },
          icon: 'layui-icon-help',
          href: '/guide',
        },
        {
          title: { 'zh-Hant': '不存在的頁面', 'zh-Hans': '不存在的页面', 'en-US': 'Missing page' },
          icon: 'layui-icon-face-cry',
          href: '/missing',
        },
        {
          title: { 'zh-Hant': 'layui-vue 官網', 'zh-Hans': 'layui-vue 官网', 'en-US': 'layui-vue website' },
          icon: 'layui-icon-link',
          href: 'https://www.layui-vue.com/',
          target: '_blank',
        },
      ],
    },
    {
      title: { 'zh-Hant': '紀錄查詢', 'zh-Hans': '记录查询', 'en-US': 'Records' },
      icon: 'layui-icon-log',
      child: [
        {
          title: { 'zh-Hant': '操作日誌', 'zh-Hans': '操作日志', 'en-US': 'Activity log' },
          icon: 'layui-icon-list',
          href: '/logs',
        },
      ],
    },
    {
      title: { 'zh-Hant': '元件總覽', 'zh-Hans': '组件总览', 'en-US': 'All components' },
      icon: 'layui-icon-component',
      href: '/components',
    },
  ],
}
