<docs lang="zh-CN">
自定义 `prefix` 和 `suffixIcon`。
</docs>

<docs lang="en-US">
Custom `prefix` and `suffixIcon`.
</docs>

<script setup lang="ts">
import { MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
  { value: 'disabled', label: 'Disabled', disabled: true },
]

const value1 = shallowRef('lucy')
const value2 = shallowRef('lucy')
const value3 = shallowRef('lucy')
const value4 = shallowRef(['lucy'])
const value5 = shallowRef(['lucy'])
const value6 = shallowRef(['lucy'])

function handleChange(val: string | string[]) {
  console.log(`selected ${val}`)
}
</script>

<template>
  <yc-space wrap>
    <yc-select
      v-model:value="value1"
      prefix="User"
      placeholder="Select User"
      style="width: 200px"
      :options="options"
      allow-clear
      show-search
      @change="handleChange"
    />
    <yc-select
      v-model:value="value2"
      placeholder="Select"
      style="width: 120px"
      :options="options"
      @change="handleChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </yc-select>
    <yc-select
      v-model:value="value3"
      placeholder="Select"
      style="width: 120px"
      disabled
      :options="[{ value: 'lucy', label: 'Lucy' }]"
    >
      <template #suffixIcon>
        <MehOutlined />
      </template>
    </yc-select>
    <br>
    <yc-select
      v-model:value="value4"
      prefix="User"
      placeholder="Select"
      mode="multiple"
      style="width: 200px"
      :options="options"
      @change="handleChange"
    />
    <yc-select
      v-model:value="value5"
      placeholder="Select"
      mode="multiple"
      style="width: 120px"
      :options="options"
      @change="handleChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </yc-select>
    <yc-select
      v-model:value="value6"
      placeholder="Select"
      mode="multiple"
      style="width: 120px"
      disabled
      :options="[{ value: 'lucy', label: 'Lucy' }]"
    >
      <template #suffixIcon>
        <MehOutlined />
      </template>
    </yc-select>
  </yc-space>
</template>
