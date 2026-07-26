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
  <sue-form
    name="col-24-debug"
    :model="modelA"
    :label-col="{ span: 24 }"
    :wrapper-col="{ span: 24 }"
    style="max-width: 600px"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <sue-input v-model:value="modelA.username" />
    </sue-form-item>

    <sue-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <sue-input-password v-model:value="modelA.password" />
    </sue-form-item>

    <sue-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <sue-select v-model:value="modelA.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </sue-form-item>

    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>

  <sue-form
    name="responsive"
    :model="modelB"
    :label-col="{ sm: 24, xl: 24 }"
    :wrapper-col="{ sm: 24, xl: 24 }"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <sue-input v-model:value="modelB.username" />
    </sue-form-item>

    <sue-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <sue-input-password v-model:value="modelB.password" />
    </sue-form-item>

    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>

  <sue-divider />

  <sue-form layout="vertical" :model="modelC">
    <sue-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <sue-select v-model:value="modelC.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </sue-form-item>

    <sue-form-item label="col12" name="col12" :label-col="{ span: 12 }" :wrapper-col="{ span: 12 }">
      <sue-input v-model:value="modelC.col12" />
    </sue-form-item>
  </sue-form>
</template>
