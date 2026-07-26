<docs lang="zh-CN">
自定义校验反馈图标。
</docs>

<docs lang="en-US">
Custom validation feedback icons.
</docs>

<script setup lang="ts">
import type { FormProps } from '@sue/design-web-vue'
import { AlertFilled, CloseSquareFilled } from '@sue/design-web-vue'
import { Tooltip } from '@sue/design-web-vue'
import { h, reactive } from 'vue'

const model = reactive({
  test1: '',
  test2: '',
  test3: '@mention1',
})

function renderErrors(errors?: string[]) {
  return (errors || []).map((error, index) => h('div', { key: index }, error))
}

const feedbackIcons: FormProps['feedbackIcons'] = ({ errors }) => ({
  error: h(
    Tooltip,
    {
      color: 'red',
      title: renderErrors(errors),
    },
    {
      default: () => h(CloseSquareFilled),
    },
  ),
})

function customItemIcons({ errors }: { errors?: string[] }) {
  return {
    error: h(
      Tooltip,
      {
        color: 'magenta',
        title: renderErrors(errors),
      },
      {
        default: () => h(AlertFilled),
      },
    ),
    success: false,
  }
}
</script>

<template>
  <sue-form
    name="custom-feedback-icons"
    :model="model"
    style="max-width: 600px"
    :feedback-icons="feedbackIcons"
  >
    <sue-form-item
      name="test1"
      label="Test"
      :rules="[{ required: true, type: 'email' }, { min: 10 }]"
      help=""
      has-feedback
    >
      <sue-input v-model:value="model.test1" />
    </sue-form-item>
    <sue-form-item
      name="test2"
      label="Test"
      :rules="[{ required: true, type: 'email' }, { min: 10 }]"
      help=""
      :has-feedback="{ icons: customItemIcons }"
    >
      <sue-input v-model:value="model.test2" />
    </sue-form-item>
    <sue-form-item
      name="test3"
      label="Test"
      has-feedback
      validate-status="success"
    >
      <sue-mentions
        v-model:value="model.test3"
        allow-clear
        :options="[
          { value: 'mention1', label: 'mention1' },
          { value: 'mention2', label: 'mention2' },
        ]"
      />
    </sue-form-item>
    <sue-form-item>
      <sue-button html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
