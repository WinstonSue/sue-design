<docs lang="zh-CN">
labelCol 与 wrapperCol 为 24 的布局调试。
</docs>

<docs lang="en-US">
Test col 24 usage.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const modelA = reactive({
  username: '',
  password: '',
  select: ['bamboo'],
})

const modelB = reactive({
  username: '',
  password: '',
})

const modelC = reactive({
  select: ['bamboo'],
  col12: '',
})

const selectOptions = [
  { label: 'Bamboo', value: 'bamboo' },
  { label: 'Little', value: 'little' },
  { label: 'Light', value: 'light' },
]

function handleFinish(values: any) {
  console.log('Success:', values)
}

function handleFinishFailed(errorInfo: any) {
  console.log('Failed:', errorInfo)
}
</script>

<template>
  <yc-form
    name="col-24-debug"
    :model="modelA"
    :label-col="{ span: 24 }"
    :wrapper-col="{ span: 24 }"
    style="max-width: 600px"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <yc-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <yc-input v-model:value="modelA.username" />
    </yc-form-item>

    <yc-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <yc-input-password v-model:value="modelA.password" />
    </yc-form-item>

    <yc-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <yc-select v-model:value="modelA.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </yc-form-item>

    <yc-form-item>
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>

  <yc-form
    name="responsive"
    :model="modelB"
    :label-col="{ sm: 24, xl: 24 }"
    :wrapper-col="{ sm: 24, xl: 24 }"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <yc-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <yc-input v-model:value="modelB.username" />
    </yc-form-item>

    <yc-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <yc-input-password v-model:value="modelB.password" />
    </yc-form-item>

    <yc-form-item>
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>

  <yc-divider />

  <yc-form layout="vertical" :model="modelC">
    <yc-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <yc-select v-model:value="modelC.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </yc-form-item>

    <yc-form-item label="col12" name="col12" :label-col="{ span: 12 }" :wrapper-col="{ span: 12 }">
      <yc-input v-model:value="modelC.col12" />
    </yc-form-item>
  </yc-form>
</template>
