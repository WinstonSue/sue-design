<docs lang="zh-CN">
实色填底的单选按钮样式。
</docs>

<docs lang="en-US">
Solid radio button style.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef('a')
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-radio-group v-model:value="value" button-style="solid">
      <yc-radio-button value="a">
        Hangzhou
      </yc-radio-button>
      <yc-radio-button value="b">
        Shanghai
      </yc-radio-button>
      <yc-radio-button value="c">
        Beijing
      </yc-radio-button>
      <yc-radio-button value="d">
        Chengdu
      </yc-radio-button>
    </yc-radio-group>
    <yc-radio-group v-model:value="value" button-style="solid">
      <yc-radio-button value="a">
        Hangzhou
      </yc-radio-button>
      <yc-radio-button value="b" disabled>
        Shanghai
      </yc-radio-button>
      <yc-radio-button value="c">
        Beijing
      </yc-radio-button>
      <yc-radio-button value="d">
        Chengdu
      </yc-radio-button>
    </yc-radio-group>
  </yc-flex>
</template>
