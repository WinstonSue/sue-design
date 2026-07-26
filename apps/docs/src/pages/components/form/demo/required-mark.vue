<docs lang="zh-CN">
必选样式展示。
</docs>

<docs lang="en-US">
Display required mark styles.
</docs>

<script setup lang="ts">
import type { FormProps } from '@sue/design-web-vue'
import { InfoCircleOutlined } from '@sue/design-web-vue'
import { h, reactive } from 'vue'

const model = reactive({
  requiredMarkValue: 'optional',
  fieldA: '',
  fieldB: '',
})

const requiredMarkOptions = [
  { label: 'Default', value: true },
  { label: 'Optional', value: 'optional' },
  { label: 'Hidden', value: false },
  { label: 'Customize', value: 'customize' },
]

const customizeRequiredMark: NonNullable<FormProps['requiredMark']> = (labelNode, { required }) => {
  return h(
    'span',
    {},
    [
      h(
        'span',
        {
          style: {
            display: 'inline-block',
            marginRight: '8px',
            padding: '0 6px',
            borderRadius: '4px',
            color: required ? '#cf1322' : '#faad14',
            border: `1px solid ${required ? '#cf1322' : '#faad14'}`,
          },
        },
        required ? 'Required' : 'Optional',
      ),
      labelNode,
    ],
  )
}

function formRequiredMark(value: string | boolean) {
  return value === 'customize' ? customizeRequiredMark : value
}
</script>

<template>
  <yc-form
    layout="vertical"
    :model="model"
    :required-mark="formRequiredMark(model.requiredMarkValue as any)"
    style="max-width: 600px"
  >
    <yc-form-item label="Required Mark" name="requiredMarkValue">
      <yc-radio-group v-model:value="model.requiredMarkValue">
        <yc-radio-button v-for="item in requiredMarkOptions" :key="String(item.value)" :value="item.value">
          {{ item.label }}
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Field A" required tooltip="This is a required field">
      <yc-input v-model:value="model.fieldA" placeholder="input placeholder" />
    </yc-form-item>
    <yc-form-item
      label="Field B"
      :tooltip="{ title: 'Tooltip with customize icon', icon: InfoCircleOutlined }"
    >
      <yc-input v-model:value="model.fieldB" placeholder="input placeholder" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
