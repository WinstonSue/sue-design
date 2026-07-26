<docs lang="zh-CN">
支持显示、隐藏以及将箭头保持居中定位。
</docs>

<docs lang="en-US">
Support show, hide or keep arrow in the center.
</docs>

<script setup lang="ts">
import type { TooltipProps } from '@sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<TooltipProps['arrow']>(() => {
  if (arrow.value === 'Show') {
    return true
  }
  else if (arrow.value === 'Hide') {
    return false
  }
  return { pointAtCenter: true }
})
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
        <yc-tooltip placement="topLeft" title="prompt text" :arrow="mergedArrow">
          <yc-button>TL</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="top" title="prompt text" :arrow="mergedArrow">
          <yc-button>Top</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="topRight" title="prompt text" :arrow="mergedArrow">
          <yc-button>TR</yc-button>
        </yc-tooltip>
      </yc-flex>
      <yc-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <yc-flex align="center" vertical>
          <yc-tooltip placement="leftTop" title="prompt text" :arrow="mergedArrow">
            <yc-button>LT</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="left" title="prompt text" :arrow="mergedArrow">
            <yc-button>Left</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="leftBottom" title="prompt text" :arrow="mergedArrow">
            <yc-button>LB</yc-button>
          </yc-tooltip>
        </yc-flex>
        <yc-flex align="center" vertical>
          <yc-tooltip placement="rightTop" title="prompt text" :arrow="mergedArrow">
            <yc-button>RT</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="right" title="prompt text" :arrow="mergedArrow">
            <yc-button>Right</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="rightBottom" title="prompt text" :arrow="mergedArrow">
            <yc-button>RB</yc-button>
          </yc-tooltip>
        </yc-flex>
      </yc-flex>
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-tooltip placement="bottomLeft" title="prompt text" :arrow="mergedArrow">
          <yc-button>BL</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="bottom" title="prompt text" :arrow="mergedArrow">
          <yc-button>Bottom</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="bottomRight" title="prompt text" :arrow="mergedArrow">
          <yc-button>BR</yc-button>
        </yc-tooltip>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
