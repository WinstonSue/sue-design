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
  <sue-form style="max-width: 600px">
    <sue-form-item name="test" label="test">
      <sue-input ref="inputRef" />
    </sue-form-item>

    <sue-form-item v-for="(item, index) in list" :key="item" :name="['list', index]">
      <sue-input :ref="el => (listRefs[index] = el)" />
    </sue-form-item>

    <sue-space>
      <sue-button html-type="button" @click="focusMain">
        Focus Form.Item
      </sue-button>
      <sue-button html-type="button" @click="focusList">
        Focus List Item
      </sue-button>
    </sue-space>
  </sue-form>
</template>
