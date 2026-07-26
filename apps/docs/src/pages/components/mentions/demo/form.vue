<docs lang="zh-CN">
受控模式，例如配合 Form 使用。
</docs>

<docs lang="en-US">
Controlled mode, for example, to work with `Form`.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { Mentions } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const model = reactive({
  coders: '',
  bio: '',
})

const formRef = shallowRef<FormInstance>()

const options = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]

function handleFinish(values: any) {
  console.log('Submit:', values)
}

function handleFinishFailed(errorInfo: any) {
  console.log('Error:', errorInfo)
}

function handleReset() {
  formRef.value?.resetFields?.()
}

async function checkMention(_rule: any, value: string) {
  const mentions = Mentions.getMentions(value || '')
  if (mentions.length < 2) {
    throw new Error('More than one must be selected!')
  }
}
</script>

<template>
  <yc-form
    ref="formRef"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 16 }"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <yc-form-item name="coders" label="Top coders" :rules="[{ validator: checkMention }]">
      <yc-mentions v-model:value="model.coders" :rows="1" :options="options" />
    </yc-form-item>
    <yc-form-item name="bio" label="Bio" :rules="[{ required: true, message: 'Please enter your bio!' }]">
      <yc-mentions
        v-model:value="model.bio"
        :rows="3"
        placeholder="You can use @ to ref user here"
        :options="options"
      />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space wrap>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="button" @click="handleReset">
          Reset
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>
