<docs lang="zh-CN">
位置有 12 个方向。
</docs>

<docs lang="en-US">
There are 12 placement options available.
</docs>

<script setup lang="ts">
const text = 'prompt text'
const buttonWidth = 80
</script>

<template>
  <yc-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <yc-flex vertical justify="center" align="center" class="demo">
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-tooltip placement="topLeft" :title="text">
          <yc-button>TL</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="top" :title="text">
          <yc-button>Top</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="topRight" :title="text">
          <yc-button>TR</yc-button>
        </yc-tooltip>
      </yc-flex>
      <yc-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <yc-flex align="center" vertical>
          <yc-tooltip placement="leftTop" :title="text">
            <yc-button>LT</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="left" :title="text">
            <yc-button>Left</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="leftBottom" :title="text">
            <yc-button>LB</yc-button>
          </yc-tooltip>
        </yc-flex>
        <yc-flex align="center" vertical>
          <yc-tooltip placement="rightTop" :title="text">
            <yc-button>RT</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="right" :title="text">
            <yc-button>Right</yc-button>
          </yc-tooltip>
          <yc-tooltip placement="rightBottom" :title="text">
            <yc-button>RB</yc-button>
          </yc-tooltip>
        </yc-flex>
      </yc-flex>
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-tooltip placement="bottomLeft" :title="text">
          <yc-button>BL</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="bottom" :title="text">
          <yc-button>Bottom</yc-button>
        </yc-tooltip>
        <yc-tooltip placement="bottomRight" :title="text">
          <yc-button>BR</yc-button>
        </yc-tooltip>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
