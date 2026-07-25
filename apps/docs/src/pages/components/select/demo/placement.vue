<docs lang="zh-CN">
可以通过 `placement` 手动指定弹出的位置。
</docs>

<docs lang="en-US">
You can manually specify the position of the popup via `placement`.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

type Placement = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'

const placement = shallowRef<Placement>('topLeft')
const value = shallowRef('HangZhou')

const options = [
  { value: 'HangZhou', label: 'HangZhou #310000' },
  { value: 'NingBo', label: 'NingBo #315000' },
  { value: 'WenZhou', label: 'WenZhou #325000' },
]
</script>

<template>
  <yc-radio-group v-model:value="placement">
    <yc-radio-button value="topLeft">
      topLeft
    </yc-radio-button>
    <yc-radio-button value="topRight">
      topRight
    </yc-radio-button>
    <yc-radio-button value="bottomLeft">
      bottomLeft
    </yc-radio-button>
    <yc-radio-button value="bottomRight">
      bottomRight
    </yc-radio-button>
  </yc-radio-group>
  <br>
  <br>
  <yc-select
    v-model:value="value"
    style="width: 120px"
    :popup-match-select-width="false"
    :placement="placement"
    :options="options"
  />
</template>
