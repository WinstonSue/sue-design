<docs lang="zh-CN">
位置有十二个方向。
</docs>

<docs lang="en-US">
There are 12 `placement` options available.
</docs>

<script setup lang="ts">
import { h } from 'vue'

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
const buttonWidth = 80
</script>

<template>
  <yc-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <yc-flex vertical justify="center" align="center" class="demo">
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popover placement="topLeft" :title="title" :content="content">
          <yc-button>TL</yc-button>
        </yc-popover>
        <yc-popover placement="top" :title="title" :content="content">
          <yc-button>Top</yc-button>
        </yc-popover>
        <yc-popover placement="topRight" :title="title" :content="content">
          <yc-button>TR</yc-button>
        </yc-popover>
      </yc-flex>
      <yc-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <yc-flex align="center" vertical>
          <yc-popover placement="leftTop" :title="title" :content="content">
            <yc-button>LT</yc-button>
          </yc-popover>
          <yc-popover placement="left" :title="title" :content="content">
            <yc-button>Left</yc-button>
          </yc-popover>
          <yc-popover placement="leftBottom" :title="title" :content="content">
            <yc-button>LB</yc-button>
          </yc-popover>
        </yc-flex>
        <yc-flex align="center" vertical>
          <yc-popover placement="rightTop" :title="title" :content="content">
            <yc-button>RT</yc-button>
          </yc-popover>
          <yc-popover placement="right" :title="title" :content="content">
            <yc-button>Right</yc-button>
          </yc-popover>
          <yc-popover placement="rightBottom" :title="title" :content="content">
            <yc-button>RB</yc-button>
          </yc-popover>
        </yc-flex>
      </yc-flex>
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popover placement="bottomLeft" :title="title" :content="content">
          <yc-button>BL</yc-button>
        </yc-popover>
        <yc-popover placement="bottom" :title="title" :content="content">
          <yc-button>Bottom</yc-button>
        </yc-popover>
        <yc-popover placement="bottomRight" :title="title" :content="content">
          <yc-button>BR</yc-button>
        </yc-popover>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
