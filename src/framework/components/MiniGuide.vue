<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useText } from '../i18n'
import { localText } from '../i18n/locale'
import { useAppStore } from '../stores/app'
import { useGuideStore } from '../stores/guide'

/** 操作導覽的遮罩、亮框和說明;只在播放時存在 */
const guide = useGuideStore()
const app = useAppStore()
const text = useText()
const tip = ref<HTMLElement>()
const words = computed(() => localText(guide.step?.text, app.locale))
const isLast = computed(() => guide.index === guide.steps.length - 1)

const GAP = 12
const hole = reactive({ left: 0, top: 0, width: 0, height: 0 })
const place = reactive({ left: 0, top: 0 })

/** 亮框跟著目標走;說明依序試下、上、右、左,都放不下就疊在目標下緣 */
function locate() {
  const width = tip.value?.offsetWidth ?? 0
  const height = tip.value?.offsetHeight ?? 0
  const clamp = (value: number, max: number) => Math.max(GAP, Math.min(value, max - GAP))
  if (!guide.element) {
    Object.assign(place, { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2 })
    return
  }
  const box = guide.element.getBoundingClientRect()
  Object.assign(hole, { left: box.left - 4, top: box.top - 4, width: box.width + 8, height: box.height + 8 })
  const left = clamp(box.left, innerWidth - width)
  const top = clamp(box.top, innerHeight - height)
  if (box.bottom + GAP + height + GAP <= innerHeight) Object.assign(place, { left, top: box.bottom + GAP })
  else if (box.top - GAP - height >= GAP) Object.assign(place, { left, top: box.top - GAP - height })
  else if (box.right + GAP + width + GAP <= innerWidth) Object.assign(place, { left: box.right + GAP, top })
  else if (box.left - GAP - width >= GAP) Object.assign(place, { left: box.left - GAP - width, top })
  else Object.assign(place, { left, top: innerHeight - height - GAP * 2 })
}

watch(() => guide.index, async () => {
  guide.element?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
  await nextTick()
  locate()
  tip.value?.querySelector<HTMLElement>('[data-act=next]')?.focus()
}, { immediate: true })

let frame = 0
/** 播完把焦點還給原本的地方 */
const opener = document.activeElement as HTMLElement | null
onMounted(() => {
  // 聽整個頁面:點過說明文字後焦點會跑掉,鍵盤還是要有用
  document.addEventListener('keydown', onKey, true)
  // 換頁動畫、收合選單、捲動都會移動目標,每一格畫面都重新對準最簡單
  const follow = () => {
    locate()
    frame = requestAnimationFrame(follow)
  }
  follow()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  document.removeEventListener('keydown', onKey, true)
  opener?.focus?.()
})

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') guide.stop(true)
  else if (event.key === 'ArrowRight') guide.next()
  else if (event.key === 'ArrowLeft') guide.prev()
  else if (event.key === 'Tab') {
    // 播放時焦點只在說明的按鈕之間轉
    const buttons = [...tip.value!.querySelectorAll('button')]
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus()
  } else return
  event.preventDefault()
  event.stopPropagation()
}
</script>

<template>
  <div class="mini-guide" :class="{ 'is-center': !guide.element }">
    <div class="mini-guide-mask" @click="guide.next()" />
    <div
      v-if="guide.element" class="mini-guide-hole"
      :style="{ left: `${hole.left}px`, top: `${hole.top}px`, width: `${hole.width}px`, height: `${hole.height}px` }"
    />
    <section
      ref="tip" class="mini-guide-tip" role="dialog" aria-modal="true" :aria-label="text.guide"
      :style="{ left: `${place.left}px`, top: `${place.top}px` }"
    >
      <p aria-live="polite">{{ words }}</p>
      <footer>
        <span>{{ guide.index + 1 }} / {{ guide.steps.length }}</span>
        <button v-if="!isLast" type="button" data-act="close" @click="guide.stop(true)">{{ text.guideClose }}</button>
        <button v-if="guide.hasPrev" type="button" data-act="prev" @click="guide.prev()">{{ text.guidePrev }}</button>
        <button type="button" data-act="next" @click="guide.next()">{{ isLast ? text.guideDone : text.guideNext }}</button>
      </footer>
    </section>
  </div>
</template>
