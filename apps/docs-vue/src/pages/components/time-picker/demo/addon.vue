<docs lang="zh-CN">
在 TimePicker 选择框底部显示自定义的内容。
</docs>

<docs lang="en-US">
Render addon contents to time picker panel's bottom.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

function handleOpenChange(val: boolean) {
  open.value = val
}

function handleClose() {
  open.value = false
}
</script>

<template>
  <sue-time-picker
    :open="open"
    @open-change="handleOpenChange"
  >
    <template #renderExtraFooter>
      <sue-button size="small" type="primary" @click="handleClose">
        OK
      </sue-button>
    </template>
  </sue-time-picker>
</template>
