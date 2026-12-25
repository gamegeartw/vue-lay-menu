import '@layui/layui-vue/lib/index.css'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './demo.css'

const router = createRouter({
  // 網址用 # 的寫法,IIS 不必裝 URL Rewrite,按 F5 也不會 404
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: () => import('./pages/Home.vue') },
    { path: '/components', component: () => import('./pages/Components.vue') },
    { path: '/settings', component: () => import('./pages/Settings.vue') },
    { path: '/guide', component: () => import('./pages/Guide.vue') },
    { path: '/users', component: () => import('./pages/Users.vue') },
    { path: '/users/:id', component: () => import('./pages/UserDetail.vue'), props: true, meta: { title: { 'zh-Hant': '使用者明細', 'zh-Hans': '用户详情', 'en-US': 'User detail' } } },
    { path: '/deep', component: () => import('./pages/Deep.vue') },
    { path: '/form', component: () => import('./pages/Form.vue') },
    { path: '/logs', component: () => import('./pages/Logs.vue') },
    { path: '/:all(.*)*', component: () => import('./pages/NotFound.vue'), meta: { tab: false } },
  ],
})

createApp(App).use(createPinia()).use(router).mount('#app')
