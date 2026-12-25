<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore, useMessages } from 'vue-lay-menu'
import { copyText } from '../copy'
import { demos, groups } from '../gallery/catalog'
import '../gallery/gallery.css'

const text = useMessages({
  'zh-Hant': { title: '元件總覽', all: '全部', search: '搜尋元件', show: '看程式碼', hide: '收起程式碼', copy: '複製', copied: '已複製', failed: '複製失敗,請自己選取', empty: '找不到符合的元件' },
  'zh-Hans': { title: '组件总览', all: '全部', search: '搜索组件', show: '查看代码', hide: '收起代码', copy: '复制', copied: '已复制', failed: '复制失败,请手动选取', empty: '没有匹配的组件' },
  'en-US': { title: 'All components', all: 'All', search: 'Search components', show: 'Show code', hide: 'Hide code', copy: 'Copy', copied: 'Copied', failed: 'Could not copy. Select the code instead.', empty: 'No matching components' },
})

const app = useAppStore()
const group = ref('')
const keyword = ref('')
const opened = ref<string[]>([])
const root = ref<HTMLElement>()

const sections = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  return groups
    .filter(g => !group.value || g.id === group.value)
    .map(g => ({
      ...g,
      items: demos.filter(d => d.group === g.id
        && (!word || [d.name, ...Object.values(d.title)].some(t => t.toLowerCase().includes(word)))),
    }))
    .filter(g => g.items.length)
})

function toggleCode(name: string) {
  opened.value = opened.value.includes(name) ? opened.value.filter(n => n !== name) : [...opened.value, name]
}

function jump(name: string) {
  root.value?.querySelector(`[data-name="${name}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div ref="root" class="gallery">
    <aside class="gallery-index">
      <input v-model="keyword" type="search" :placeholder="text.search" :aria-label="text.search">
      <nav :aria-label="text.title">
        <template v-for="g in sections" :key="g.id">
          <strong>{{ g.title[app.locale] }}</strong>
          <button v-for="d in g.items" :key="d.name" type="button" @click="jump(d.name)">
            {{ d.title[app.locale] }}<small v-if="d.title[app.locale] !== d.name">{{ d.name }}</small>
          </button>
        </template>
      </nav>
    </aside>

    <div class="gallery-main">
      <div class="gallery-groups">
        <button type="button" :aria-pressed="!group" @click="group = ''">{{ text.all }}</button>
        <button v-for="g in groups" :key="g.id" type="button" :aria-pressed="group === g.id" @click="group = g.id">
          {{ g.title[app.locale] }}
        </button>
      </div>
      <p v-if="!sections.length" class="gallery-empty">{{ text.empty }}</p>
      <template v-for="g in sections" :key="g.id">
        <h2>{{ g.title[app.locale] }}</h2>
        <section v-for="d in g.items" :key="d.name" class="gallery-item" :data-name="d.name">
          <header>
            <h3>{{ d.title[app.locale] }} <small v-if="d.title[app.locale] !== d.name">{{ d.name }}</small></h3>
            <button type="button" class="gallery-code" :aria-expanded="opened.includes(d.name)" @click="toggleCode(d.name)">
              {{ opened.includes(d.name) ? text.hide : text.show }}
            </button>
          </header>
          <div class="gallery-view"><component :is="d.view" /></div>
          <div v-if="opened.includes(d.name)" class="gallery-source">
            <button type="button" @click="copyText(d.code, text)">{{ text.copy }}</button>
            <pre><code>{{ d.code }}</code></pre>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>
