<docs lang="zh-CN">
监听 `scroll` 事件，并通过实例 `scrollTo` 主动控制滚动位置。
</docs>

<docs lang="en-US">
Listen to `scroll` and control the container position with the exposed `scrollTo` method.
</docs>

<script setup lang="ts">
import type { ScrollbarRef } from '@/pro/scrollbar'
import { ref } from 'vue'

const scrollbarRef = ref<ScrollbarRef | null>(null)
const scrollLeft = ref(0)
const scrollTop = ref(0)

function handleScroll(event: Event) {
  const target = event.target as HTMLElement
  scrollLeft.value = Math.round(target.scrollLeft)
  scrollTop.value = Math.round(target.scrollTop)
}

function scrollToStart() {
  scrollbarRef.value?.scrollTo({ left: 0, top: 0, behavior: 'smooth' })
}

function scrollToMiddle() {
  scrollbarRef.value?.scrollTo({ left: 220, top: 140, behavior: 'smooth' })
}

function scrollToEnd() {
  scrollbarRef.value?.scrollTo({ left: 9999, top: 9999, behavior: 'smooth' })
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-flex wrap="wrap" gap="small" align="center">
      <yc-button size="small" @click="scrollToStart">
        Top Left
      </yc-button>
      <yc-button size="small" @click="scrollToMiddle">
        Center
      </yc-button>
      <yc-button size="small" type="primary" @click="scrollToEnd">
        Bottom Right
      </yc-button>
      <yc-tag color="blue">
        left: {{ scrollLeft }}
      </yc-tag>
      <yc-tag color="cyan">
        top: {{ scrollTop }}
      </yc-tag>
    </yc-flex>

    <yc-scrollbar
      ref="scrollbarRef"
      visibility-x="always"
      visibility-y="always"
      style="height: 240px; border: 1px solid var(--yc-color-border); border-radius: 14px;"
      @scroll="handleScroll"
    >
      <div style="min-width: 720px; padding: 16px;">
        <yc-flex vertical gap="small">
          <div
            v-for="index in 12"
            :key="index"
            style="display: grid; grid-template-columns: 120px 1fr 140px; gap: 12px; min-width: 680px; padding: 12px 14px; border-radius: 10px; background: color-mix(in srgb, var(--yc-color-fill-secondary), transparent 16%);"
          >
            <strong>Row {{ index }}</strong>
            <span>Programmatic scrolling keeps the native container and overlay thumbs in sync.</span>
            <yc-tag>{{ index }}</yc-tag>
          </div>
        </yc-flex>
      </div>
    </yc-scrollbar>
  </yc-flex>
</template>
