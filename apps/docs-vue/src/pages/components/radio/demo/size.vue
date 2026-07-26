<docs lang="zh-CN">
大中小三种组合，可以和表单输入框进行对应配合。
</docs>

<docs lang="en-US">
There are three sizes available: large, medium, and small. It can coordinate with input box.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef()
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-radio-group v-model:value="value" size="small" default-value="a">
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
    <yc-radio-group v-model:value="value" default-value="a">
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
    <yc-radio-group v-model:value="value" size="large" disabled default-value="a">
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
