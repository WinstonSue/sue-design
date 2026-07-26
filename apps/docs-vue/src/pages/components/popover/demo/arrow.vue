<docs lang="zh-CN">
通过 `arrow` 属性隐藏箭头。
</docs>

<docs lang="en-US">
Hide arrow by `arrow`.
</docs>

<script setup lang="ts">
import type { PopoverProps } from '@sue/design-web-vue'
import { computed, h, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<PopoverProps['arrow']>(() => {
  if (arrow.value === 'Hide') {
    return false
  }
  if (arrow.value === 'Show') {
    return true
  }
  return { pointAtCenter: true }
})

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
</script>

<template>
  <yc-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <yc-segmented
      v-model:value="arrow"
      :options="['Show', 'Hide', 'Center']"
      style="margin-bottom: 24px"
    />
    <yc-flex vertical justify="center" align="center" class="demo">
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popover placement="topLeft" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>TL</yc-button>
        </yc-popover>
        <yc-popover placement="top" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>Top</yc-button>
        </yc-popover>
        <yc-popover placement="topRight" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>TR</yc-button>
        </yc-popover>
      </yc-flex>
      <yc-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <yc-flex align="center" vertical>
          <yc-popover placement="leftTop" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>LT</yc-button>
          </yc-popover>
          <yc-popover placement="left" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>Left</yc-button>
          </yc-popover>
          <yc-popover placement="leftBottom" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>LB</yc-button>
          </yc-popover>
        </yc-flex>
        <yc-flex align="center" vertical>
          <yc-popover placement="rightTop" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>RT</yc-button>
          </yc-popover>
          <yc-popover placement="right" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>Right</yc-button>
          </yc-popover>
          <yc-popover placement="rightBottom" :title="title" :content="content" :arrow="mergedArrow">
            <yc-button>RB</yc-button>
          </yc-popover>
        </yc-flex>
      </yc-flex>
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popover placement="bottomLeft" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>BL</yc-button>
        </yc-popover>
        <yc-popover placement="bottom" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>Bottom</yc-button>
        </yc-popover>
        <yc-popover placement="bottomRight" :title="title" :content="content" :arrow="mergedArrow">
          <yc-button>BR</yc-button>
        </yc-popover>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
