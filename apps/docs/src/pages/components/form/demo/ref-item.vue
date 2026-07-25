<docs lang="zh-CN">
使用 ref 控制表单项聚焦。
</docs>

<docs lang="en-US">
Focus form items with refs.
</docs>

<script setup lang="ts">
import { ref, shallowRef } from 'vue'

const list = ref(['light'])
const inputRef = shallowRef<any>()
const listRefs = ref<any[]>([])

function focusMain() {
  inputRef.value?.focus?.()
}

function focusList() {
  if (listRefs.value[0])
    listRefs.value[0].focus?.()
}
</script>

<template>
  <yc-form style="max-width: 600px">
    <yc-form-item name="test" label="test">
      <yc-input ref="inputRef" />
    </yc-form-item>

    <yc-form-item v-for="(item, index) in list" :key="item" :name="['list', index]">
      <yc-input :ref="el => (listRefs[index] = el)" />
    </yc-form-item>

    <yc-space>
      <yc-button html-type="button" @click="focusMain">
        Focus Form.Item
      </yc-button>
      <yc-button html-type="button" @click="focusList">
        Focus List Item
      </yc-button>
    </yc-space>
  </yc-form>
</template>
