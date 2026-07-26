# Dynamic Form nest Items

## Description (en-US)

Dynamic nested form items.

## Source

```vue
<script setup lang="ts">
import { MinusCircleOutlined, PlusOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  users: [
    { first: '', last: '' },
  ],
})

function addUser() {
  model.users.push({ first: '', last: '' })
}

function removeUser(index: number) {
  model.users.splice(index, 1)
}

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}
</script>

<template>
  <yc-form
    name="dynamic_form_nest_item"
    :model="model"
    style="max-width: 600px"
    auto-complete="off"
    @finish="handleFinish"
  >
    <yc-space v-for="(user, index) in model.users" :key="`user-${index}`" align="baseline" style="display: flex; margin-bottom: 8px">
      <yc-form-item
        :name="['users', index, 'first']"
        :rules="[{ required: true, message: 'Missing first name' }]"
      >
        <yc-input v-model:value="user.first" placeholder="First Name" />
      </yc-form-item>
      <yc-form-item
        :name="['users', index, 'last']"
        :rules="[{ required: true, message: 'Missing last name' }]"
      >
        <yc-input v-model:value="user.last" placeholder="Last Name" />
      </yc-form-item>
      <MinusCircleOutlined @click="removeUser(index)" />
    </yc-space>

    <yc-form-item>
      <yc-button type="dashed" block @click="addUser">
        <template #icon>
          <PlusOutlined />
        </template>
        Add field
      </yc-button>
    </yc-form-item>

    <yc-form-item>
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
