# Dynamic Form Item

## Description (en-US)

Add and remove form items dynamically.

## Source

```vue
<script setup lang="ts">
import { MinusCircleOutlined, PlusOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  names: [''],
})

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 4 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 20 } },
}

const formItemLayoutWithoutLabel = {
  wrapperCol: { xs: { span: 24, offset: 0 }, sm: { span: 20, offset: 4 } },
}

function addField(value = '') {
  model.names.push(value)
}

function addFieldAtHead() {
  model.names.unshift('The head item')
}

function removeField(index: number) {
  model.names.splice(index, 1)
}

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}
</script>

<template>
  <yc-form
    name="dynamic_form_item"
    :model="model"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <template v-for="(item, index) in model.names" :key="`passenger-${index}`">
      <yc-form-item
        v-bind="index === 0 ? formItemLayout : formItemLayoutWithoutLabel"
        :label="index === 0 ? 'Passengers' : ''"
        :name="['names', index]"
        :rules="[{ required: true, message: 'Please input passenger\'s name or delete this field.' }]"
      >
        <yc-input v-model:value="model.names[index]" placeholder="passenger name" style="width: 60%" />
        <MinusCircleOutlined
          v-if="model.names.length > 1"
          class="dynamic-delete-button"
          style="margin-left: 8px"
          @click="removeField(index)"
        />
      </yc-form-item>
    </template>

    <yc-form-item v-bind="formItemLayoutWithoutLabel">
      <yc-space direction="vertical" style="width: 60%">
        <yc-button type="dashed" block @click="addField()">
          <template #icon>
            <PlusOutlined />
          </template>
          Add field
        </yc-button>
        <yc-button type="dashed" block @click="addFieldAtHead">
          <template #icon>
            <PlusOutlined />
          </template>
          Add field at head
        </yc-button>
      </yc-space>
    </yc-form-item>

    <yc-form-item v-bind="formItemLayoutWithoutLabel">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
