<docs lang="zh-CN">
一次性密码输入框。
</docs>

<docs lang="en-US">
One time password input.
</docs>

<script setup lang="ts">
function onChange(text: string) {
  console.log('onChange:', text)
}

function onInput(value: string) {
  console.log('onInput:', value)
}
</script>

<template>
  <yc-flex gap="middle" align="flex-start" vertical>
    <yc-editable-text :level="5">
      With formatter (Upcase)
    </yc-editable-text>
    <yc-input-otp :formatter="(str: string) => str.toUpperCase()" @change="onChange" @input="onInput" />

    <yc-editable-text :level="5">
      With Disabled
    </yc-editable-text>
    <yc-input-otp disabled @change="onChange" @input="onInput" />

    <yc-editable-text :level="5">
      With Length (8)
    </yc-editable-text>
    <yc-input-otp :length="8" @change="onChange" @input="onInput" />

    <yc-editable-text :level="5">
      With variant
    </yc-editable-text>
    <yc-input-otp variant="filled" @change="onChange" @input="onInput" />

    <yc-editable-text :level="5">
      With custom display character
    </yc-editable-text>
    <yc-input-otp mask="🔒" @change="onChange" @input="onInput" />

    <yc-editable-text :level="5">
      With custom ReactNode separator
    </yc-editable-text>
    <yc-input-otp @change="onChange" @input="onInput">
      <template #separator>
        <span>/</span>
      </template>
    </yc-input-otp>

    <yc-editable-text :level="5">
      With custom function separator
    </yc-editable-text>
    <yc-input-otp @change="onChange" @input="onInput">
      <template #separator="{ index }">
        <span :style="{ color: index & 1 ? 'red' : 'blue' }">—</span>
      </template>
    </yc-input-otp>
  </yc-flex>
</template>
