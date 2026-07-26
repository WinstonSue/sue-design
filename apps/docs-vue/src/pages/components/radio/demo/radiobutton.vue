<docs lang="zh-CN">
按钮样式的单选组合。
</docs>

<docs lang="en-US">
The combination of radio button style.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef('a')
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-radio-group v-model:value="value">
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
    <yc-radio-group v-model:value="value">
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
    <yc-radio-group v-model:value="value" disabled>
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
  </yc-flex>
</template>
