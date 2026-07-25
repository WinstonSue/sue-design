# complex form control

## Description (en-US)

Combine multiple controls in one line.

## Source

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  address: {
    province: undefined as string | undefined,
    street: '',
  },
  year: '',
  month: '',
})

const provinceOptions = [
  { label: 'Zhejiang', value: 'Zhejiang' },
  { label: 'Jiangsu', value: 'Jiangsu' },
]

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <yc-form
    name="complex-form"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <yc-form-item label="Username">
      <yc-space>
        <yc-form-item
          name="username"
          no-style
          :rules="[{ required: true, message: 'Username is required' }]"
        >
          <yc-input v-model:value="model.username" style="width: 160px" placeholder="Please input" />
        </yc-form-item>
        <yc-tooltip title="Useful information">
          <a href="#API">
            Need Help?
          </a>
        </yc-tooltip>
      </yc-space>
    </yc-form-item>

    <yc-form-item label="Address">
      <yc-space-compact block>
        <yc-form-item
          :name="['address', 'province']"
          no-style
          :rules="[{ required: true, message: 'Province is required' }]"
        >
          <yc-select v-model:value="model.address.province" placeholder="Select province" :options="provinceOptions" />
        </yc-form-item>
        <yc-form-item
          :name="['address', 'street']"
          no-style
          :rules="[{ required: true, message: 'Street is required' }]"
        >
          <yc-input v-model:value="model.address.street" style="width: 50%" placeholder="Input street" />
        </yc-form-item>
      </yc-space-compact>
    </yc-form-item>

    <yc-form-item label="BirthDate" style="margin-bottom: 0">
      <yc-form-item
        name="year"
        :rules="[{ required: true }]"
        style="display: inline-block; width: calc(50% - 8px)"
      >
        <yc-input v-model:value="model.year" placeholder="Input birth year" />
      </yc-form-item>
      <yc-form-item
        name="month"
        :rules="[{ required: true }]"
        style="display: inline-block; width: calc(50% - 8px); margin: 0 8px"
      >
        <yc-input v-model:value="model.month" placeholder="Input birth month" />
      </yc-form-item>
    </yc-form-item>

    <yc-form-item :label="null">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
