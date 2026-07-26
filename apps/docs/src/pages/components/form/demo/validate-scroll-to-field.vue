<docs lang="zh-CN">
校验失败时/手动滚动到错误字段。
</docs>

<docs lang="en-US">
When validation fails or manually scroll to the error field.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()

const model = reactive({
  username: '',
  occupation: '',
  motto: '',
  bio: '',
})
</script>

<template>
  <yc-form
    ref="formRef"
    :model="model"
    :scroll-to-first-error="{ behavior: 'instant', block: 'end', focus: true }"
    style="padding-block: 32px"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
  >
    <yc-form-item>
      <yc-button @click="() => formRef?.scrollToField?.('bio')">
        Scroll to Bio
      </yc-button>
    </yc-form-item>
    <yc-form-item name="username" label="Username" :rules="[{ required: true }]">
      <yc-input v-model:value="model.username" />
    </yc-form-item>
    <yc-form-item label="Occupation" name="occupation">
      <yc-select
        v-model:value="model.occupation"
        class="w-full" :options="[
          { label: 'Designer', value: 'designer' },
          { label: 'Developer', value: 'developer' },
          { label: 'Product Manager', value: 'product-manager' },
        ]"
      />
    </yc-form-item>
    <yc-form-item label="Motto" name="motto">
      <yc-textarea v-model:value="model.motto" :rows="4" />
    </yc-form-item>
    <yc-form-item label="Bio" name="bio" :rules="[{ required: true }]">
      <yc-textarea v-model:value="model.bio" :rows="6" />
    </yc-form-item>
    <yc-form-item>
      <yc-flex gap="small">
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button danger @click="() => formRef?.resetFields?.()">
          Reset
        </yc-button>
      </yc-flex>
    </yc-form-item>
  </yc-form>
</template>
