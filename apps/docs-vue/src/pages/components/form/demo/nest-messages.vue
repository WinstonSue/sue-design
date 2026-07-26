<docs lang="zh-CN">
嵌套字段与自定义校验提示。
</docs>

<docs lang="en-US">
Nested fields with custom validation messages.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  user: {
    name: '',
    email: '',
    age: undefined as number | undefined,
    website: '',
    introduction: '',
  },
})

const validateMessages = {
  required: '${label} is required!',
  types: {
    email: '${label} is not a valid email!',
    number: '${label} is not a valid number!',
  },
  number: {
    range: '${label} must be between ${min} and ${max}',
  },
}

function handleFinish(values: any) {
  console.log(values)
}
</script>

<template>
  <yc-form
    name="nest-messages"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    :validate-messages="validateMessages"
    @finish="handleFinish"
  >
    <yc-form-item :name="['user', 'name']" label="Name" :rules="[{ required: true }]">
      <yc-input v-model:value="model.user.name" />
    </yc-form-item>
    <yc-form-item :name="['user', 'email']" label="Email" :rules="[{ type: 'email' }]">
      <yc-input v-model:value="model.user.email" />
    </yc-form-item>
    <yc-form-item :name="['user', 'age']" label="Age" :rules="[{ type: 'number', min: 0, max: 99 }]">
      <yc-input-number v-model:value="model.user.age" style="width: 100%" />
    </yc-form-item>
    <yc-form-item :name="['user', 'website']" label="Website">
      <yc-input v-model:value="model.user.website" />
    </yc-form-item>
    <yc-form-item :name="['user', 'introduction']" label="Introduction">
      <yc-textarea v-model:value="model.user.introduction" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
